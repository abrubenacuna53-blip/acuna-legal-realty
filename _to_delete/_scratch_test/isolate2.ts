import type { Database } from "../types/supabase";
import type { GenericSchema } from "@supabase/postgrest-js/dist/module/types/common/common";

type PublicSchema = Database["public"];
type CheckExtendsGeneric = PublicSchema extends GenericSchema ? "YES" : "NO";
const check: CheckExtendsGeneric = "YES";

type ContactTable = Database["public"]["Tables"]["contact_messages"];
type InsertType = ContactTable["Insert"];
const x: InsertType = {} as any;
