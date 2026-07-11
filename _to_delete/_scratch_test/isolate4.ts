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
type GenericView = { Row: Record<string, unknown>; Relationships: GenericRelationship[] } | { Row: Record<string, unknown>; Insert: Record<string, unknown>; Update: Record<string, unknown>; Relationships: GenericRelationship[] }
type GenericFunction = { Args: Record<string, unknown> | never; Returns: unknown }
type GenericSchema = {
  Tables: Record<string, GenericTable>
  Views: Record<string, GenericView>
  Functions: Record<string, GenericFunction>
}

type PublicSchema = Database["public"];
type Check = PublicSchema extends GenericSchema ? "YES_EXTENDS" : "NO_DOES_NOT_EXTEND";
const check: Check = "YES_EXTENDS";
