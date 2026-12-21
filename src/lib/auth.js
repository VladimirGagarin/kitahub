import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { isAdminEmail } from "@/lib/admin";
import { authConfig } from "./auth.config";

function parseStoredArray(value) {
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 30 },
  jwt: { maxAge: 60 * 60 * 24 * 30 },
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user, trigger }) {
      if (user?.id) {
        token.id = user.id;
      }
      if (token.id && (user || trigger === "update" || !token.purchased)) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id },
          select: { plan: true, purchased: true, prefTheme: true, prefLanguage: true, name: true, email: true, image: true },
        });
        if (dbUser) {
          token.plan = dbUser.plan;
          token.purchased = dbUser.purchased;
          token.prefTheme = dbUser.prefTheme;
          token.prefLanguage = dbUser.prefLanguage;
          token.name = dbUser.name ?? token.name;
          token.email = dbUser.email ?? token.email;
          token.picture = dbUser.image ?? token.picture;
        }
      }
      token.isAdmin = isAdminEmail(token.email);
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.plan = token.plan || "Free";
        session.user.purchased = parseStoredArray(token.purchased);
        session.user.prefTheme = token.prefTheme || "system";
        session.user.prefLanguage = token.prefLanguage || "pseudocode";
        session.user.isAdmin = Boolean(token.isAdmin);
      }
      return session;
    },
  },
});
