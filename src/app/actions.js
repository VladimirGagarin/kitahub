"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function resolvePurchase(slug) {
  const session = await auth();
  if (!session?.user?.id) return { ok: false, error: "NOT_AUTHED" };

  const userId = session.user.id;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return { ok: false, error: "NOT_FOUND" };

  let purchased = [];
  try {
    purchased = JSON.parse(user.purchased || "[]");
  } catch {
    purchased = [];
  }

  if (!purchased.includes(slug)) {
    purchased.push(slug);
    purchased = [...new Set(purchased)];
    await prisma.user.update({
      where: { id: userId },
      data: { purchased: JSON.stringify(purchased) },
    });
  }

  return { ok: true, purchased };
}
