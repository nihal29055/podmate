import { UserProfile } from "@/types";
import { currentUserMock } from "./mock-store";

declare global {
  // eslint-disable-next-line no-var
  var __PODMATE_CURRENT_USER__: UserProfile | undefined;
}

if (!globalThis.__PODMATE_CURRENT_USER__) {
  globalThis.__PODMATE_CURRENT_USER__ = { ...currentUserMock };
}

export class ProfileRepository {
  static async getProfile(): Promise<UserProfile> {
    return globalThis.__PODMATE_CURRENT_USER__ || currentUserMock;
  }

  static async updateProfile(data: Partial<UserProfile>): Promise<UserProfile> {
    const current = globalThis.__PODMATE_CURRENT_USER__ || currentUserMock;
    const updated: UserProfile = {
      ...current,
      ...data,
      id: current.id,
    };
    globalThis.__PODMATE_CURRENT_USER__ = updated;
    return updated;
  }
}
