import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
// or GoogleProvider, GitHubProvider, etc.

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // 🔐 your login logic here
        if (
          credentials?.email === "admin@ahengineeringservices.com" &&
          credentials?.password === "dashboard@ahengservices"
        ) {
          return { id: "1", name: "Admin User", email: "admin@test.com" };
        }
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 60,   // 30 minutes
    updateAge: 5 * 60, // refresh every 5 min if active
  },
  pages: {
    signIn: "/auth/signin", // your login page
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
