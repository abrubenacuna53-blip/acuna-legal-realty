import type { Database } from "../types/supabase";

type GenericRelationship = {
  foreignKeyName: string
  columns: string[]
  isOneToOne?: boolean
  referencedRelation: string
  referencedColumns: string[]
}
type GenericTable = {
  Row: Record<string, unknown>
  Insert: Record<string, unknown>
  Update: Record<string, unknown>
  Relationships: GenericRelationship[]
}

type T1 = Database["public"]["Tables"]["properties"];
type Check1 = T1 extends GenericTable ? "OK_properties" : "BAD_properties";
const c1: Check1 = "OK_properties";

type T2 = Database["public"]["Tables"]["property_images"];
type Check2 = T2 extends GenericTable ? "OK_property_images" : "BAD_property_images";
const c2: Check2 = "OK_property_images";

type T3 = Database["public"]["Tables"]["admin_users"];
type Check3 = T3 extends GenericTable ? "OK_admin_users" : "BAD_admin_users";
const c3: Check3 = "OK_admin_users";
