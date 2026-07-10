"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { contactFormSchema, SERVICE_OPTIONS, type ContactFormValues } from "@/lib/validations/contact";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      serviceOfInterest: "",
      message: "",
      acceptedPrivacyPolicy: undefined,
      website: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("request_failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-describedby="form-status">
      {/* Honeypot anti-spam, oculto visualmente pero accesible a bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">No llenar este campo</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-offwhite">
            Nombre completo
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            {...register("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="w-full rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite placeholder:text-text-gray/60 focus:border-gold focus:outline-none"
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-offwhite">
            Teléfono
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            {...register("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className="w-full rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite placeholder:text-text-gray/60 focus:border-gold focus:outline-none"
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="mt-1.5 text-xs text-red-400">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-offwhite">
          Correo electrónico
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="w-full rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite placeholder:text-text-gray/60 focus:border-gold focus:outline-none"
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="serviceOfInterest" className="mb-1.5 block text-sm font-medium text-offwhite">
          Servicio de interés
        </label>
        <select
          id="serviceOfInterest"
          {...register("serviceOfInterest")}
          aria-invalid={!!errors.serviceOfInterest}
          defaultValue=""
          className="w-full rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite focus:border-gold focus:outline-none"
        >
          <option value="" disabled>
            Selecciona un servicio
          </option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.serviceOfInterest && (
          <p role="alert" className="mt-1.5 text-xs text-red-400">
            {errors.serviceOfInterest.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-offwhite">
          Mensaje
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="w-full resize-none rounded-sm border border-gold/25 bg-black-soft px-4 py-3 text-sm text-offwhite placeholder:text-text-gray/60 focus:border-gold focus:outline-none"
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1.5 text-xs text-red-400">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="acceptedPrivacyPolicy"
          type="checkbox"
          {...register("acceptedPrivacyPolicy")}
          aria-invalid={!!errors.acceptedPrivacyPolicy}
          className="mt-1 h-4 w-4 rounded-sm border-gold/40 bg-black-soft text-gold focus:ring-gold"
        />
        <label htmlFor="acceptedPrivacyPolicy" className="text-sm text-text-gray">
          He leído y acepto la{" "}
          <Link href="/politica-de-privacidad" className="text-gold underline underline-offset-4">
            política de privacidad
          </Link>
          .
        </label>
      </div>
      {errors.acceptedPrivacyPolicy && (
        <p role="alert" className="text-xs text-red-400">
          {errors.acceptedPrivacyPolicy.message}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        {isSubmitting ? "Enviando..." : "Enviar mensaje"}
      </button>

      <div id="form-status" aria-live="polite">
        {status === "success" && (
          <p className="flex items-center gap-2 text-sm text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Mensaje enviado correctamente. Nos pondremos en contacto pronto.
          </p>
        )}
        {status === "error" && (
          <p className="flex items-center gap-2 text-sm text-red-400">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            Ocurrió un error al enviar el mensaje. Intenta nuevamente o
            escríbenos por WhatsApp.
          </p>
        )}
      </div>
    </form>
  );
}
