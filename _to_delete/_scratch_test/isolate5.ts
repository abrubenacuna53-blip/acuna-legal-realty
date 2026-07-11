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

type ContactTable = Database["public"]["Tables"]["contact_messages"];
type CheckTable = ContactTable extends GenericTable ? "TABLE_OK" : "TABLE_BAD";
const c1: CheckTable = "TABLE_OK";

type Tables = Database["public"]["Tables"];
type CheckTables = Tables extends Record<string, GenericTable> ? "TABLES_OK" : "TABLES_BAD";
const c2: CheckTables = "TABLES_OK";

type Views = Database["public"]["Views"];
type CheckViews = Views extends Record<string, any> ? "VIEWS_OK" : "VIEWS_BAD";
const c3: CheckViews = "VIEWS_OK";
