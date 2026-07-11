import type { Database } from "../types/supabase";

type ContactTable = Database["public"]["Tables"]["contact_messages"];
type InsertType = ContactTable["Insert"];
// force TS to print InsertType via an intentional mismatch
const x: InsertType = 5;
