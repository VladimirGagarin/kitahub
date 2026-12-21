"use server";

import { randomUUID } from "node:crypto";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { generatedAlgorithms } from "@/data/algorithms/generated";
import { knownAlgorithms } from "@/data/algorithms/known";
import { isAdminEmail, normalizeCustomizationStatus } from "@/lib/admin";

const CATALOG = [...generatedAlgorithms, ...knownAlgorithms];

function parseJsonArray(value) {
  try {
    const parsed = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function requireUser() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const sessionUser = session.user;
  const dbUser = await prisma.user.findUnique({ where: { id: sessionUser.id } });
  if (dbUser) return { ...sessionUser, id: dbUser.id, email: dbUser.email ?? sessionUser.email };

  const email = String(sessionUser.email || "").trim();
  if (!email) return sessionUser;

  const reconciled = await prisma.user.upsert({
    where: { email },
    create: {
      id: sessionUser.id,
      email,
      name: sessionUser.name ?? null,
      image: sessionUser.image ?? sessionUser.picture ?? null,
    },
    update: {},
  });

  return { ...sessionUser, id: reconciled.id, email: reconciled.email };
}

async function requireAdmin() {
  const user = await requireUser();
  if (!user || !isAdminEmail(user.email)) return null;
  return user;
}

export async function resolvePurchase(meta) {
  const user = await requireUser();
  if (!user) return { ok: false, error: "NOT_AUTHED" };

  const slug = typeof meta === "string" ? meta : meta?.slug;
  if (typeof slug !== "string" || !slug) return { ok: false, error: "INVALID" };

  const algo = CATALOG.find((item) => item.slug === slug);
  if (!algo) return { ok: false, error: "INVALID" };

  const name = algo.name;
  const price = Number(algo.price || 0);
  const source = algo.source || "known";

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  if (!dbUser) return { ok: false, error: "NOT_FOUND" };

  const purchased = [...new Set([...parseJsonArray(dbUser.purchased), slug])];
  const existing = await prisma.purchase.findFirst({ where: { userId: user.id, slug } });
  if (!existing) {
    await prisma.$transaction([
      prisma.user.update({
        where: { id: user.id },
        data: { purchased: JSON.stringify(purchased) },
      }),
      prisma.purchase.create({
        data: { userId: user.id, slug, name, price, source },
      }),
      prisma.algorithmStat.upsert({
        where: { slug },
        update: { purchaseCount: { increment: 1 } },
        create: { slug, purchaseCount: 1, visibility: "public", madeFor: "fyp" },
      }),
    ]);
  } else {
    await prisma.user.update({
      where: { id: user.id },
      data: { purchased: JSON.stringify(purchased) },
    });
  }

  revalidatePath("/buy");
  return { ok: true, purchased };
}

export async function getMyDashboard() {
  const user = await requireUser();
  if (!user) return { ok: false, error: "NOT_AUTHED" };

  const [purchases, requests, topStats] = await Promise.all([
    prisma.purchase.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      select: { id: true, slug: true, name: true, price: true, source: true, createdAt: true },
    }),
    prisma.algorithmRequest.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        details: true,
        status: true,
        visibility: true,
        madeFor: true,
        deliveredSlug: true,
        createdAt: true,
        updatedAt: true,
      },
    }),
    prisma.algorithmStat.findMany({
      orderBy: { purchaseCount: "desc" },
      take: 10,
      select: { slug: true, purchaseCount: true, visibility: true, madeFor: true, updatedAt: true },
    }),
  ]);

  return { ok: true, purchases, requests, topStats };
}

export async function createAlgorithmRequest(formData) {
  const user = await requireUser();
  if (!user) return { ok: false, error: "NOT_AUTHED" };

  const title = String(formData.get("title") || "").trim().slice(0, 120);
  const details = String(formData.get("details") || "").trim().slice(0, 4000);
  const requestedVisibility = String(formData.get("visibility") || "private");
  const visibility = requestedVisibility === "public" ? "public" : "private";
  if (!title || !details) return { ok: false, error: "INVALID" };

  const request = await prisma.algorithmRequest.create({
    data: {
      userId: user.id,
      title,
      details,
      visibility: visibility === "public" ? "public" : "private",
      madeFor: "user",
      status: "pending",
    },
  });
  revalidatePath("/buy");
  return { ok: true, request };
}

export async function updateRequestVisibility(id, visibility) {
  const user = await requireUser();
  if (!user) return { ok: false, error: "NOT_AUTHED" };
  if (typeof id !== "string" || !id) return { ok: false, error: "INVALID" };
  const value = visibility === "public" ? "public" : "private";
  const existing = await prisma.algorithmRequest.findFirst({ where: { id, userId: user.id } });
  if (!existing) return { ok: false, error: "NOT_FOUND" };
  await prisma.algorithmRequest.update({ where: { id }, data: { visibility: value } });
  revalidatePath("/buy");
  return { ok: true };
}

export async function createCustomizationRequest(formData) {
  const user = await requireUser();
  if (!user) return { ok: false, error: "NOT_AUTHED" };

  const slug = String(formData.get("algorithmSlug") || "").trim().slice(0, 160);
  const message = String(formData.get("message") || "").trim().slice(0, 4000);
  const budgetRaw = Number(String(formData.get("budget") || "").replace(/[^0-9.]/g, ""));
  const budget = Number.isFinite(budgetRaw) && budgetRaw > 0 ? Math.round(budgetRaw) : null;

  if (!slug || !message) return { ok: false, error: "INVALID" };

  const algo = CATALOG.find((item) => item.slug === slug);
  if (!algo) return { ok: false, error: "INVALID" };

  const request = await prisma.customizationRequest.create({
    data: {
      requestId: `req_${randomUUID()}`,
      userId: user.id,
      algorithmSlug: algo.slug,
      algorithmName: algo.name,
      source: algo.source || "known",
      message,
      budget,
      status: "pending",
    },
  });

  revalidatePath("/buy");
  revalidatePath("/buy/admin");
  return { ok: true, request };
}

export async function getMyCustomizationRequests() {
  const user = await requireUser();
  if (!user) return { ok: false, error: "NOT_AUTHED" };

  const requests = await prisma.customizationRequest.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 100,
    select: {
      id: true,
      requestId: true,
      algorithmSlug: true,
      algorithmName: true,
      source: true,
      message: true,
      budget: true,
      status: true,
      adminNote: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return { ok: true, requests };
}

export async function getAdminCustomizationRequests() {
  const admin = await requireAdmin();
  if (!admin) return { ok: false, error: "NOT_AUTHORIZED" };

  const requests = await prisma.customizationRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: {
      user: {
        select: { name: true, email: true, plan: true },
      },
    },
  });

  return { ok: true, requests };
}

export async function updateCustomizationRequestStatus(requestId, status) {
  const admin = await requireAdmin();
  if (!admin) return { ok: false, error: "NOT_AUTHORIZED" };
  if (typeof requestId !== "string" || !requestId) return { ok: false, error: "INVALID" };

  const nextStatus = normalizeCustomizationStatus(status);
  if (!nextStatus) return { ok: false, error: "INVALID" };

  const existing = await prisma.customizationRequest.findUnique({ where: { requestId } });
  if (!existing) return { ok: false, error: "NOT_FOUND" };

  const request = await prisma.customizationRequest.update({
    where: { requestId },
    data: { status: nextStatus },
  });

  revalidatePath("/buy");
  revalidatePath("/buy/admin");
  return { ok: true, request };
}

export async function recordView(slug) {
  const user = await requireUser();
  if (!user || !slug) return { ok: false };
  const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { statsViewed: true } });
  if (!dbUser) return { ok: false };
  const viewed = [...new Set([...parseJsonArray(dbUser.statsViewed), slug])].slice(-200);
  await prisma.user.update({ where: { id: user.id }, data: { statsViewed: JSON.stringify(viewed) } });
  return { ok: true };
}
