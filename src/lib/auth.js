import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user, account, trigger }) {
      if (user) {
        token.id = user.id;
      }
      if ((account && user) || trigger === "update") {
        const dbUser = await prisma.user.findUnique({
          where: { id: user?.id || token.id },
          select: { plan: true, purchased: true, prefTheme: true, prefLanguage: true },
        });
        if (dbUser) {
          token.plan = dbUser.plan;
          token.purchased = dbUser.purchased;
          token.prefTheme = dbUser.prefTheme;
          token.prefLanguage = dbUser.prefLanguage;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.plan = token.plan || "Free";
        session.user.purchased = token.purchased || [];
        session.user.prefTheme = token.prefTheme || "system";
        session.user.prefLanguage = token.prefLanguage || "pseudocode";
      }
      return session;
    },
  },
});
