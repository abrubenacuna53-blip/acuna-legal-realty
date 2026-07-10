import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { contactFormSchema } from "@/lib/validations/contact";

/**
 * Recibe el formulario de contacto, lo valida en el servidor (nunca confiar
 * solo en la validación del cliente) y lo guarda en Supabase. No se expone
 * ninguna credencial: este Route Handler corre en el servidor y usa la
 * clave anónima con RLS (política "insert" abierta, "select" solo admins).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo de la solicitud inválido." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Campo trampa anti-spam (honeypot): si viene lleno, se descarta en silencio.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email,
    service_of_interest: parsed.data.serviceOfInterest,
    message: parsed.data.message,
    accepted_privacy_policy: parsed.data.acceptedPrivacyPolicy,
  });

  if (error) {
    console.error("Error al guardar mensaje de contacto:", error.message);
    return NextResponse.json(
      { error: "No se pudo enviar el mensaje. Intenta nuevamente." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
