/**
 * Elimina todas las propiedades marcadas como demo (is_demo = true).
 * Uso: npm run seed:remove
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";

function loadEnvLocal() {
  try {
    const content = readFileSync(join(process.cwd(), ".env.local"), "utf-8");
    for (const line of content.split("\n")) {
      const match = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
      const key = match?.[1];
      const value = match?.[2];
      if (key !== undefined && value !== undefined) {
        process.env[key] = process.env[key] ?? value;
      }
    }
  } catch {
    // .env.local no encontrado
  }
}

async function main() {
  loadEnvLocal();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error(
      "Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en .env.local"
    );
    process.exit(1);
  }

  const supabase = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { error, count } = await supabase
    .from("properties")
    .delete({ count: "exact" })
    .eq("is_demo", true);

  if (error) {
    console.error("Error al eliminar propiedades demo:", error.message);
    process.exit(1);
  }

  console.log(`Se eliminaron ${count ?? 0} propiedades de demostración.`);
}

main();
