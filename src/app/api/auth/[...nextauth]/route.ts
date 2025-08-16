import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Define your AuthOptions
export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Simple admin authentication example
        if (
          credentials?.email === "admin@ahengineeringservices.com" &&
          credentials?.password === "dashboard@ahengservices"
        ) {
          return { id: "1", name: "Admin", email: credentials.email };
        }
        return null; // authentication failed
      },
    }),
  ],
  session: {
    strategy: "jwt", // App Router expects JWT for API routes
  },
  pages: {
    signIn: "/auth/signin", // Custom sign-in page
  },
  secret: process.env.NEXTAUTH_SECRET, // Required for JWT encryption
};

// Create NextAuth handler
const handler = NextAuth(authOptions);

// Export for App Router
export { handler as GET, handler as POST };
