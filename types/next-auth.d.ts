import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      plan: string;
      purchased: string[];
      prefTheme: string;
      prefLanguage: string;
    } & DefaultSession["user"];
  }

  interface User {
    plan?: string;
    purchased?: string[];
    prefTheme?: string;
    prefLanguage?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    plan?: string;
    purchased?: string[];
    prefTheme?: string;
    prefLanguage?: string;
  }
}
