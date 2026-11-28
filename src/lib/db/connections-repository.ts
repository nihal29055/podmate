import { ConnectionRequest } from "@/types";
import { initialMockRequests } from "./mock-store";

declare global {
  // eslint-disable-next-line no-var
  var __PODMATE_CONNECTIONS__: ConnectionRequest[] | undefined;
}

if (!globalThis.__PODMATE_CONNECTIONS__) {
  globalThis.__PODMATE_CONNECTIONS__ = [...initialMockRequests];
}

export class ConnectionsRepository {
  static async getAll(): Promise<ConnectionRequest[]> {
    return globalThis.__PODMATE_CONNECTIONS__ || initialMockRequests;
  }

  static async create(data: Partial<ConnectionRequest>): Promise<ConnectionRequest> {
    const newReq: ConnectionRequest = {
      id: `req-${Date.now()}`,
      listingId: data.listingId || "1",
      listingTitle: data.listingTitle || "Room in Whitefield",
      society: data.society || "Prestige Shantiniketan",
      senderId: data.senderId || "user-sender",
      senderName: data.senderName || "Ananya Iyer",
      senderCompany: data.senderCompany || "Google",
      senderAvatar:
        data.senderAvatar ||
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      senderRole: data.senderRole || "Product Designer",
      message: data.message || "Hi, I am interested in this room! Can we connect?",
      status: "pending",
      whatsappNumber: data.whatsappNumber || "+91 98765 43210",
      createdAt: new Date().toISOString(),
    };

    const current = globalThis.__PODMATE_CONNECTIONS__ || [];
    globalThis.__PODMATE_CONNECTIONS__ = [newReq, ...current];
    return newReq;
  }

  static async respond(
    requestId: string,
    action: "accepted" | "declined"
  ): Promise<ConnectionRequest | null> {
    const list = globalThis.__PODMATE_CONNECTIONS__ || [];
    const item = list.find((r) => r.id === requestId);

    if (!item) return null;

    item.status = action;
    return item;
  }
}
