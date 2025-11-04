import { NextAuthConfig  } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/",
  },
  providers: [
    // added later in auth.ts since it requires bcrypt which is only compatible with Node.js
    // while this file is also used in non-Node.js environments
  ],
  callbacks: {
    async authorized({ request: { nextUrl }, auth }) {
      // TODO: add auth logic
      return true;
    },
  },
} satisfies NextAuthConfig;

