export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          email: string;
          avatar_url: string | null;
          company: string | null;
          role: string | null;
          is_verified: boolean;
        };
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          email: string;
          avatar_url?: string | null;
          company?: string | null;
          role?: string | null;
          is_verified?: boolean;
        };
        Update: {
          id?: string;
          created_at?: string;
          name?: string;
          email?: string;
          avatar_url?: string | null;
          company?: string | null;
          role?: string | null;
          is_verified?: boolean;
        };
      };
      listings: {
        Row: {
          id: string;
          created_at: string;
          title: string;
          rent: number;
          deposit: number;
          location: string;
          society: string;
          city_slug: string;
          tech_park_slug: string;
          room_type: string;
          flatmate_id: string;
          description: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          title: string;
          rent: number;
          deposit: number;
          location: string;
          society: string;
          city_slug?: string;
          tech_park_slug: string;
          room_type?: string;
          flatmate_id: string;
          description: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          title?: string;
          rent?: number;
          deposit?: number;
          location?: string;
          society?: string;
          city_slug?: string;
          tech_park_slug?: string;
          room_type?: string;
          flatmate_id?: string;
          description?: string;
        };
      };
    };
  };
}

