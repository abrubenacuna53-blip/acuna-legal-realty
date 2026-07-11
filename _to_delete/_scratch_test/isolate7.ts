import type { Property, PropertyImage } from "../types/property";

type CheckRow = Property extends Record<string, unknown> ? "ROW_OK" : "ROW_BAD";
const c1: CheckRow = "ROW_OK";

type InsertT = Omit<Property, "id" | "created_at" | "updated_at" | "property_images">;
type CheckInsert = InsertT extends Record<string, unknown> ? "INSERT_OK" : "INSERT_BAD";
const c2: CheckInsert = "INSERT_OK";

type UpdateT = Partial<Omit<Property, "id" | "created_at" | "updated_at" | "property_images">>;
type CheckUpdate = UpdateT extends Record<string, unknown> ? "UPDATE_OK" : "UPDATE_BAD";
const c3: CheckUpdate = "UPDATE_OK";

type RelT = [];
type CheckRel = RelT extends { foreignKeyName: string }[] ? "REL_OK" : "REL_BAD";
const c4: CheckRel = "REL_OK";
