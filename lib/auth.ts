import NextAuth, { NextAuthOptions, getServerSession } from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "./db";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import WorkOSProvider from "./workos-provider";
import SlashdoorProvider from "./slashdoor-provider";

// Build providers array conditionally
const providers: any[] = [];

// Add Google provider if configured
if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    })
  );
}

// Add GitHub provider if configured
if (process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET) {
  providers.push(
    GitHubProvider({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    })
  );
}

// Add Slashdoor provider if configured
if (process.env.SLASHDOOR_CLIENT_ID && process.env.SLASHDOOR_CLIENT_SECRET) {
  providers.push(
    SlashdoorProvider({
      clientId: process.env.SLASHDOOR_CLIENT_ID,
      clientSecret: process.env.SLASHDOOR_CLIENT_SECRET,
    })
  );
}

// Add WorkOS provider only if properly configured
if (process.env.WORKOS_API_KEY && process.env.WORKOS_CLIENT_ID) {
  providers.push(
    WorkOSProvider({
      clientId: process.env.WORKOS_CLIENT_ID,
      clientSecret: process.env.WORKOS_CLIENT_SECRET || "placeholder", // WorkOS SDK requires this
    })
  );
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      // Allow all sign-ins for now
      return true;
    },
    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    },
    session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
      }
      return session;
    },
    jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
      }
      return token;
    },
  },
};

// Export auth function for use in Server Components and API routes
export const auth = () => getServerSession(authOptions);

export default NextAuth(authOptions);
