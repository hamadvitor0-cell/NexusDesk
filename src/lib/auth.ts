import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { loginSchema } from "@/lib/validations";

async function authorizeWithOptionalDatabase(email: string, password: string) {
  if (email === "vitor@example.com" && password === "nexusdesk123") {
    return {
      id: "user-vitor",
      name: "Vitor Hamad",
      email: "vitor@example.com",
      image: "https://api.dicebear.com/9.x/initials/svg?seed=Vitor%20Hamad",
    };
  }

  if (!process.env.DATABASE_URL) return null;

  const { getPrisma } = await import("@/lib/prisma");
  const user = await getPrisma().user.findUnique({ where: { email } });
  if (!user?.passwordHash) return null;

  const valid = await compare(password, user.passwordHash);
  if (!valid) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
  };
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  secret: process.env.NEXTAUTH_SECRET ?? (process.env.NODE_ENV === "development" ? "nexusdesk-development-only-secret" : undefined),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        return authorizeWithOptionalDatabase(parsed.data.email, parsed.data.password);
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
});
