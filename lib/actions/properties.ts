"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { propertyFormSchema } from "@/lib/validations/property";
import { slugify } from "@/lib/utils/format";
import type { PropertyStatus } from "@/types/property";

export interface PropertyFormState {
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) redirect("/admin/login");

  return supabase;
}

function parsePropertyForm(formData: FormData) {
  const featuresRaw = (formData.get("features") as string) ?? "";
  const features = featuresRaw
    .split("\n")
    .map((f) => f.trim())
    .filter(Boolean);

  return propertyFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || slugify(String(formData.get("title") ?? "")),
    internal_code: formData.get("internal_code"),
    property_type: formData.get("property_type"),
    price: formData.get("price"),
    negotiable: formData.get("negotiable") === "on",
    city: formData.get("city"),
    sector: formData.get("sector"),
    reference_address: formData.get("reference_address"),
    land_area: formData.get("land_area") || null,
    construction_area: formData.get("construction_area") || null,
    bedrooms: formData.get("bedrooms") || null,
    bathrooms: formData.get("bathrooms") || null,
    parking_spaces: formData.get("parking_spaces") || null,
    description: formData.get("description"),
    features,
    status: formData.get("status") || "disponible",
    featured: formData.get("featured") === "on",
    youtube_url: formData.get("youtube_url"),
    tiktok_url: formData.get("tiktok_url"),
    maps_url: formData.get("maps_url"),
    contact_phone: formData.get("contact_phone"),
    published: formData.get("published") === "on",
  });
}

export async function createPropertyAction(
  _prevState: PropertyFormState,
  formData: FormData
): Promise<PropertyFormState> {
  const supabase = await requireAdmin();
  const parsed = parsePropertyForm(formData);

  if (!parsed.success) {
    return { error: "Revisa los campos marcados.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase.from("properties").insert({
    ...parsed.data,
    reference_address: parsed.data.reference_address || null,
    land_area: parsed.data.land_area ?? null,
    construction_area: parsed.data.construction_area ?? null,
    bedrooms: parsed.data.bedrooms ?? null,
    bathrooms: parsed.data.bathrooms ?? null,
    parking_spaces: parsed.data.parking_spaces ?? null,
    youtube_url: parsed.data.youtube_url || null,
    tiktok_url: parsed.data.tiktok_url || null,
    maps_url: parsed.data.maps_url || null,
    main_image_url: null,
    is_demo: false,
  });

  if (error) {
    if (error.message.includes("duplicate key")) {
      return { error: "Ya existe una propiedad con ese código interno o slug." };
    }
    return { error: `No se pudo crear la propiedad: ${error.message}` };
  }

  revalidatePath("/admin/propiedades");
  revalidatePath("/propiedades");
  revalidatePath("/");
  redirect("/admin/propiedades");
}

export async function updatePropertyAction(
  id: string,
  _prevState: PropertyFormState,
  formData: FormData
): Promise<PropertyFormState> {
  const supabase = await requireAdmin();
  const parsed = parsePropertyForm(formData);

  if (!parsed.success) {
    return { error: "Revisa los campos marcados.", fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { error } = await supabase
    .from("properties")
    .update({
      ...parsed.data,
      reference_address: parsed.data.reference_address || null,
      land_area: parsed.data.land_area ?? null,
      construction_area: parsed.data.construction_area ?? null,
      bedrooms: parsed.data.bedrooms ?? null,
      bathrooms: parsed.data.bathrooms ?? null,
      parking_spaces: parsed.data.parking_spaces ?? null,
      youtube_url: parsed.data.youtube_url || null,
      tiktok_url: parsed.data.tiktok_url || null,
      maps_url: parsed.data.maps_url || null,
    })
    .eq("id", id);

  if (error) {
    return { error: `No se pudo actualizar la propiedad: ${error.message}` };
  }

  revalidatePath("/admin/propiedades");
  revalidatePath(`/propiedades/${parsed.data.slug}`);
  revalidatePath("/propiedades");
  revalidatePath("/");
  redirect("/admin/propiedades");
}

export async function deletePropertyAction(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("properties").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/propiedades");
  revalidatePath("/propiedades");
  revalidatePath("/");
}

export async function setFeaturedAction(id: string, featured: boolean) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("properties").update({ featured }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/propiedades");
  revalidatePath("/");
}

export async function setStatusAction(id: string, status: PropertyStatus) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("properties").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/propiedades");
  revalidatePath("/propiedades");
}

export async function setPublishedAction(id: string, published: boolean) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("properties").update({ published }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/propiedades");
  revalidatePath("/propiedades");
  revalidatePath("/");
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB
const MAX_IMAGES_PER_UPLOAD = 15;

export async function uploadPropertyImagesAction(propertyId: string, formData: FormData) {
  const supabase = await requireAdmin();
  const files = formData.getAll("images") as File[];

  if (files.length === 0) return { error: "No se seleccionaron imágenes." };
  if (files.length > MAX_IMAGES_PER_UPLOAD) {
    return { error: `Puedes subir un máximo de ${MAX_IMAGES_PER_UPLOAD} imágenes a la vez.` };
  }

  const { data: existing } = await supabase
    .from("property_images")
    .select("display_order")
    .eq("property_id", propertyId)
    .order("display_order", { ascending: false })
    .limit(1);

  let nextOrder = (existing?.[0]?.display_order ?? -1) + 1;

  for (const file of files) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return { error: `Formato no permitido: ${file.name}. Usa JPG, PNG o WEBP.` };
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return { error: `La imagen ${file.name} supera el límite de 8 MB.` };
    }

    const extension = file.name.split(".").pop() ?? "jpg";
    const path = `${propertyId}/${randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("property-images")
      .upload(path, file, { contentType: file.type, upsert: false });

    if (uploadError) {
      return { error: `Error al subir ${file.name}: ${uploadError.message}` };
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("property-images").getPublicUrl(path);

    await supabase.from("property_images").insert({
      property_id: propertyId,
      image_url: publicUrl,
      alt_text: null,
      display_order: nextOrder,
    });

    // La primera imagen subida se asigna como imagen principal si no existe una.
    const { data: property } = await supabase
      .from("properties")
      .select("main_image_url")
      .eq("id", propertyId)
      .single();

    if (property && !property.main_image_url) {
      await supabase.from("properties").update({ main_image_url: publicUrl }).eq("id", propertyId);
    }

    nextOrder += 1;
  }

  revalidatePath(`/admin/propiedades/${propertyId}/editar`);
  revalidatePath("/propiedades");
  return { success: true };
}

export async function deletePropertyImageAction(imageId: string, propertyId: string) {
  const supabase = await requireAdmin();

  const { data: image } = await supabase
    .from("property_images")
    .select("image_url")
    .eq("id", imageId)
    .single();

  await supabase.from("property_images").delete().eq("id", imageId);

  if (image) {
    const path = image.image_url.split("/property-images/")[1];
    if (path) {
      await supabase.storage.from("property-images").remove([path]);
    }
  }

  revalidatePath(`/admin/propiedades/${propertyId}/editar`);
  revalidatePath("/propiedades");
}

export async function reorderPropertyImagesAction(
  propertyId: string,
  orderedImageIds: string[]
) {
  const supabase = await requireAdmin();
  await Promise.all(
    orderedImageIds.map((id, index) =>
      supabase.from("property_images").update({ display_order: index }).eq("id", id)
    )
  );
  revalidatePath(`/admin/propiedades/${propertyId}/editar`);
}

export async function setMainImageAction(propertyId: string, imageUrl: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("properties")
    .update({ main_image_url: imageUrl })
    .eq("id", propertyId);
  if (error) throw new Error(error.message);
  revalidatePath(`/admin/propiedades/${propertyId}/editar`);
  revalidatePath("/propiedades");
}
