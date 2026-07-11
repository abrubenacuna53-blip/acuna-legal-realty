import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/supabase";

async function test() {
  const supabase = createClient<Database>("https://x.supabase.co", "key");
  const { error } = await supabase.from("contact_messages").insert({
    name: "a",
    phone: "b",
    email: "c",
    message: "d",
    accepted_privacy_policy: true,
  });
}
