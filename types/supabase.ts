/**
 * Tipos generados manualmente para el cliente de Supabase.
 * Si prefieres tipos auto-generados a partir del esquema real, ejecuta:
 *   npx supabase gen types typescript --project-id <TU_PROJECT_ID> > types/supabase.ts
 * después de crear las tablas con /supabase/schema.sql
 */
import type { Property, PropertyImage } from "./property";

export interface Database {
  public: {
    Tables: {
      properties: {
        Row: Property;
        Insert: Omit<Property, "id" | "created_at" | "updated_at" | "property_images">;
        Update: Partial<
          Omit<Property, "id" | "created_at" | "updated_at" | "property_images">
        >;
      };
      property_images: {
        Row: PropertyImage;
        Insert: Omit<PropertyImage, "id" | "created_at">;
        Update: Partial<Omit<PropertyImage, "id" | "created_at">>;
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string;
          service_of_interest: string | null;
          message: string;
          accepted_privacy_policy: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone: string;
          email: string;
          service_of_interest?: string | null;
          message: string;
          accepted_privacy_policy: boolean;
          created_at?: string;
        };
        Update: Partial<{
          name: string;
          phone: string;
          email: string;
          service_of_interest: string | null;
          message: string;
          accepted_privacy_policy: boolean;
        }>;
      };
      admin_users: {
        Row: {
          id: string;
          user_id: string;
          full_name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          full_name: string;
          created_at?: string;
        };
        Update: Partial<{ full_name: string }>;
      };
    };
  };
}
