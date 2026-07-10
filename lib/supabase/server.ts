import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import type { Database } from "@/types/supabase";

/**
 * Cliente de Supabase para usar en Componentes de Servidor, Route Handlers
 * y Server Actions. Lee/escribe la sesión desde las cookies de Next.js.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Se llama desde un Server Component: el middleware ya refresca
            // la sesión, por lo que este error se puede ignorar de forma segura.
          }
        },
      },
    }
  );
}

/**
 * Cliente administrativo con la Service Role Key.
 * SOLO debe usarse dentro de Route Handlers / Server Actions protegidas
 * (nunca se expone al navegador). Se usa para operaciones que requieren
 * saltarse RLS de forma controlada, como subir imágenes desde el panel.
 */
export function createAdminClient() {
  return createSupabaseJsClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
