import { currentUserMock } from "@/lib/db/mock-store";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  image?: string;
  company?: string;
  verified: boolean;
}

export const authOptions = {
  providers: [
    {
      id: "credentials",
      name: "Corporate Email OTP",
      type: "credentials" as const,
    },
  ],
  callbacks: {
    async session() {
      return {
        user: {
          id: currentUserMock.id,
          name: currentUserMock.name,
          email: currentUserMock.email,
          image: currentUserMock.avatar,
          company: currentUserMock.company,
          verified: currentUserMock.workEmailVerified,
        },
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      };
    },
  },
  pages: {
    signIn: "/login",
    verifyRequest: "/verify-work",
  },
};

