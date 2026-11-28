import { ProfileRepository } from "@/lib/db/profile-repository";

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
      const user = await ProfileRepository.getProfile();
      return {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.avatar,
          company: user.company,
          verified: user.workEmailVerified,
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
