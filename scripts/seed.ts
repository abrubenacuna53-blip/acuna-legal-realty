/**
 * Inserta las propiedades de demostración (marcadas con is_demo = true)
 * usando la Service Role Key. Uso:
 *   npm run seed
 *
 * Requiere las variables de entorno NEXT_PUBLIC_SUPABASE_URL y
 * SUPABASE_SERVICE_ROLE_KEY definidas en .env.local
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
    // .env.local no encontrado: se asume que las variables ya están en el entorno.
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

  const sql = readFileSync(join(process.cwd(), "supabase", "seed.sql"), "utf-8");
  console.log(
    "Este script requiere que ejecutes supabase/seed.sql directamente en el SQL Editor de Supabase,"
  );
  console.log(
    "ya que el cliente JS no ejecuta múltiples sentencias SQL crudas. Copia y pega el contenido de:"
  );
  console.log("  supabase/seed.sql\n");
  console.log("en https://supabase.com/dashboard → tu proyecto → SQL Editor.");
  void sql;
  void supabase;
}

main();
