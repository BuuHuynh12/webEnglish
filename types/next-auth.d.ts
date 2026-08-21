import type { DefaultSession } from "next-auth";
import type { UserRole } from "@/lib/users";

declare module "next-auth" {
  interface User {
    role: UserRole;
    expiresAt: string | null;
  }

  interface Session {
    user: {
      id: string;
      role: UserRole;
      expiresAt: string | null;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole;
    expiresAt?: string | null;
  }
}
