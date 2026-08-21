import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { getUserByUsername, isExpired, verifyPassword } from "@/lib/users";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        username: { label: "Tài khoản", type: "text" },
        password: { label: "Mật khẩu", type: "password" },
      },
      async authorize(credentials) {
        const username = credentials?.username;
        const password = credentials?.password;
        if (typeof username !== "string" || typeof password !== "string") return null;

        const user = await getUserByUsername(username);
        if (!user) return null;

        const valid = await verifyPassword(password, user.password_hash);
        if (!valid) return null;

        // Tài khoản hết hạn: coi như đăng nhập thất bại (chung 1 thông báo với sai mật khẩu).
        if (isExpired(user)) return null;

        return {
          id: String(user.id),
          name: user.username,
          role: user.role,
          expiresAt: user.expires_at,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.expiresAt = user.expiresAt;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub as string;
        session.user.role = token.role as "admin" | "student";
        session.user.expiresAt = (token.expiresAt as string | null) ?? null;
      }
      return session;
    },
  },
});

/** True nếu session còn hợp lệ VÀ tài khoản chưa hết hạn (kiểm tra lại mỗi request, không chỉ lúc đăng nhập). */
export function isSessionActive(
  session: { user?: { expiresAt?: string | null } } | null
): boolean {
  if (!session?.user) return false;
  const expiresAt = session.user.expiresAt;
  if (!expiresAt) return true;
  return new Date(expiresAt).getTime() > Date.now();
}
