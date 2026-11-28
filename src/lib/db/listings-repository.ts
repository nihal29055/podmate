import { Listing } from "@/types";
import { initialMockListings } from "./mock-store";
import { createClient } from "@supabase/supabase-js";

// Global in-memory singleton cache to persist changes across server requests
declare global {
  // eslint-disable-next-line no-var
  var __PODMATE_DYNAMIC_LISTINGS__: Listing[] | undefined;
}

if (!globalThis.__PODMATE_DYNAMIC_LISTINGS__) {
  globalThis.__PODMATE_DYNAMIC_LISTINGS__ = [...initialMockListings];
}

function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key && !url.includes("placeholder")) {
    return createClient(url, key);
  }
  return null;
}

export class ListingsRepository {
  private static getStore(): Listing[] {
    return globalThis.__PODMATE_DYNAMIC_LISTINGS__ || initialMockListings;
  }

  private static setStore(listings: Listing[]) {
    globalThis.__PODMATE_DYNAMIC_LISTINGS__ = listings;
  }

  static async getAll(filters?: {
    q?: string;
    techPark?: string;
    maxRent?: number;
    femaleOnly?: boolean;
    citySlug?: string;
  }): Promise<Listing[]> {
    const supabase = getSupabaseClient();

    if (supabase) {
      try {
        let query = supabase.from("listings").select("*");

        if (filters?.citySlug) {
          query = query.eq("city_slug", filters.citySlug);
        }
        if (filters?.techPark && filters.techPark !== "all") {
          query = query.eq("tech_park_slug", filters.techPark);
        }
        if (filters?.maxRent) {
          query = query.lte("rent", filters.maxRent);
        }

        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          let mapped: Listing[] = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            rent: Number(item.rent),
            deposit: Number(item.deposit),
            location: item.location,
            society: item.society,
            citySlug: item.city_slug || "bengaluru",
            techParkSlug: item.tech_park_slug,
            roomType: item.room_type || "private",
            amenities: Array.isArray(item.amenities) ? item.amenities : ["Wi-Fi", "AC"],
            preferences: Array.isArray(item.preferences) ? item.preferences : ["Non-smoker"],
            roomImage: item.room_image || "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
            images: Array.isArray(item.images) ? item.images : [item.room_image || "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"],
            flatmateId: item.flatmate_id || "user-1",
            flatmateName: item.flatmate_name || "Verified Flatmate",
            flatmateAvatar: item.flatmate_avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
            flatmateRole: item.flatmate_role || "Tech Professional",
            company: item.company || "Capgemini",
            verified: item.verified ?? true,
            matchScore: item.match_score || 95,
            isBoosted: item.is_boosted ?? true,
            description: item.description || "",
            commute: item.commute || "5 mins to Tech Park",
            createdAt: item.created_at || new Date().toISOString(),
          }));

          if (filters?.q) {
            const q = filters.q.toLowerCase();
            mapped = mapped.filter(
              (l) =>
                l.title.toLowerCase().includes(q) ||
                l.location.toLowerCase().includes(q) ||
                l.company.toLowerCase().includes(q) ||
                l.society.toLowerCase().includes(q)
            );
          }

          if (filters?.femaleOnly) {
            mapped = mapped.filter((l) =>
              l.preferences.some((p) => p.toLowerCase().includes("female"))
            );
          }

          return mapped;
        }
      } catch (err) {
        console.warn("Supabase query fallback to dynamic store:", err);
      }
    }

    // Dynamic Store
    let results = [...this.getStore()];

    if (filters?.q) {
      const q = filters.q.toLowerCase();
      results = results.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q) ||
          l.company.toLowerCase().includes(q) ||
          l.society.toLowerCase().includes(q)
      );
    }

    if (filters?.techPark && filters.techPark !== "all") {
      const park = filters.techPark.toLowerCase();
      results = results.filter(
        (l) =>
          l.techParkSlug === filters.techPark ||
          l.location.toLowerCase().includes(park)
      );
    }

    if (filters?.citySlug) {
      results = results.filter((l) => l.citySlug === filters.citySlug);
    }

    if (filters?.maxRent) {
      results = results.filter((l) => {
        const val = typeof l.rent === "number" ? l.rent : parseInt(String(l.rent).replace(/[^0-9]/g, ""), 10);
        return val <= filters.maxRent!;
      });
    }

    if (filters?.femaleOnly) {
      results = results.filter((l) =>
        l.preferences.some((p) => p.toLowerCase().includes("female"))
      );
    }

    return results;
  }

  static async getById(id: string): Promise<Listing | null> {
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from("listings")
          .select("*")
          .eq("id", id)
          .single();

        if (!error && data) {
          return {
            id: data.id,
            title: data.title,
            rent: Number(data.rent),
            deposit: Number(data.deposit),
            location: data.location,
            society: data.society,
            citySlug: data.city_slug || "bengaluru",
            techParkSlug: data.tech_park_slug,
            roomType: data.room_type || "private",
            amenities: Array.isArray(data.amenities) ? data.amenities : ["Wi-Fi", "AC"],
            preferences: Array.isArray(data.preferences) ? data.preferences : ["Non-smoker"],
            roomImage: data.room_image || "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
            images: Array.isArray(data.images) ? data.images : [data.room_image || "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"],
            flatmateId: data.flatmate_id || "user-1",
            flatmateName: data.flatmate_name || "Verified Flatmate",
            flatmateAvatar: data.flatmate_avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
            flatmateRole: data.flatmate_role || "Tech Professional",
            company: data.company || "Capgemini",
            verified: data.verified ?? true,
            matchScore: data.match_score || 95,
            isBoosted: data.is_boosted ?? true,
            description: data.description || "",
            commute: data.commute || "5 mins to Tech Park",
            createdAt: data.created_at || new Date().toISOString(),
          };
        }
      } catch (err) {
        console.warn("Supabase single lookup fallback:", err);
      }
    }

    const store = this.getStore();
    return store.find((l) => l.id === id) || null;
  }

  static async create(data: Partial<Listing>): Promise<Listing> {
    const newListing: Listing = {
      id: data.id || `listing-${Date.now()}`,
      title: data.title || "Spacious Room in Gated Society",
      rent: Number(data.rent) || 12000,
      deposit: Number(data.deposit) || 25000,
      location: data.location || "Whitefield, Bengaluru",
      society: data.society || "Prestige Shantiniketan",
      citySlug: data.citySlug || "bengaluru",
      techParkSlug: data.techParkSlug || "itpl-whitefield",
      roomType: data.roomType || "private",
      amenities: data.amenities || ["Wi-Fi", "AC", "Modular Kitchen"],
      preferences: data.preferences || ["Non-smoker"],
      roomImage:
        data.roomImage ||
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      images: data.images || [
        data.roomImage ||
          "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      ],
      flatmateId: data.flatmateId || "user-current",
      flatmateName: data.flatmateName || "Rahul Verma",
      flatmateAvatar:
        data.flatmateAvatar ||
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      flatmateRole: data.flatmateRole || "Senior Lead Consultant",
      company: data.company || "Capgemini",
      verified: true,
      matchScore: data.matchScore || 96,
      isBoosted: true,
      description: data.description || "Clean, quiet flat in a premier high-rise society.",
      commute: data.commute || "5 mins to ITPL Tech Park",
      createdAt: data.createdAt || new Date().toISOString(),
    };

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from("listings").insert({
          id: newListing.id,
          title: newListing.title,
          rent: newListing.rent,
          deposit: newListing.deposit,
          location: newListing.location,
          society: newListing.society,
          city_slug: newListing.citySlug,
          tech_park_slug: newListing.techParkSlug,
          room_type: newListing.roomType,
          description: newListing.description,
          flatmate_id: newListing.flatmateId,
        });
      } catch (err) {
        console.warn("Supabase insert error (stored dynamically):", err);
      }
    }

    const current = this.getStore();
    this.setStore([newListing, ...current]);
    return newListing;
  }

  static async update(id: string, data: Partial<Listing>): Promise<Listing | null> {
    const store = this.getStore();
    const index = store.findIndex((l) => l.id === id);

    if (index === -1) {
      return null;
    }

    const updated = {
      ...store[index],
      ...data,
      id, // Preserve id
    };

    store[index] = updated;
    this.setStore([...store]);

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from("listings").update({
          title: updated.title,
          rent: updated.rent,
          deposit: updated.deposit,
          location: updated.location,
          society: updated.society,
          description: updated.description,
        }).eq("id", id);
      } catch (err) {
        console.warn("Supabase update error:", err);
      }
    }

    return updated;
  }

  static async delete(id: string): Promise<boolean> {
    const store = this.getStore();
    const filtered = store.filter((l) => l.id !== id);
    const existed = filtered.length !== store.length;
    this.setStore(filtered);

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from("listings").delete().eq("id", id);
      } catch (err) {
        console.warn("Supabase delete error:", err);
      }
    }

    return existed;
  }

  static async expireStale(daysThreshold = 30): Promise<{ expiredCount: number; cutoffDate: string }> {
    const cutoffDate = new Date(Date.now() - daysThreshold * 24 * 60 * 60 * 1000).toISOString();
    const store = this.getStore();

    const activeListings: Listing[] = [];
    let expiredCount = 0;

    for (const listing of store) {
      if (listing.createdAt && listing.createdAt < cutoffDate) {
        expiredCount++;
      } else {
        activeListings.push(listing);
      }
    }

    this.setStore(activeListings);

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { data } = await supabase
          .from("listings")
          .delete()
          .lt("created_at", cutoffDate)
          .select("id");
        if (data) {
          expiredCount = Math.max(expiredCount, data.length);
        }
      } catch (err) {
        console.warn("Supabase expire query notice:", err);
      }
    }

    return { expiredCount, cutoffDate };
  }
}
