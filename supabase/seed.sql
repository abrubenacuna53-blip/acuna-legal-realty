-- ============================================================================
-- Datos de demostración — Acuña Legal & Realty
-- ============================================================================
-- Estas propiedades están CLARAMENTE marcadas como datos de prueba
-- (is_demo = true) para poder identificarlas y eliminarlas fácilmente
-- antes de publicar el sitio en producción. Usa `npm run seed:remove`
-- o ejecuta el DELETE al final de este archivo.
-- ============================================================================

insert into public.properties (
  title, slug, internal_code, property_type, price, negotiable,
  city, sector, reference_address, land_area, construction_area,
  bedrooms, bathrooms, parking_spaces, description, features,
  status, featured, main_image_url, contact_phone, published, is_demo
) values
(
  '[DEMO] Casa en urbanización privada',
  'demo-casa-urbanizacion-privada',
  'DEMO-001',
  'casa',
  185000,
  true,
  'Quito',
  'Cumbayá',
  'Referencia disponible al contactar',
  350,
  280,
  4,
  3,
  2,
  '[Propiedad de demostración — reemplazar o eliminar antes de publicar]. Casa moderna en urbanización privada con áreas verdes, seguridad 24/7 y acabados de primera.',
  array['Seguridad 24/7', 'Áreas verdes', 'Acabados de primera', 'Cocina equipada'],
  'disponible',
  true,
  null,
  '593995176953',
  true,
  true
),
(
  '[DEMO] Departamento vista al mar',
  'demo-departamento-vista-al-mar',
  'DEMO-002',
  'departamento',
  120000,
  false,
  'Guayaquil',
  'Puerto Santa Ana',
  'Referencia disponible al contactar',
  null,
  95,
  2,
  2,
  1,
  '[Propiedad de demostración — reemplazar o eliminar antes de publicar]. Departamento con vista al río, amenidades de lujo y ubicación privilegiada.',
  array['Vista al río', 'Piscina', 'Gimnasio', 'Terraza'],
  'disponible',
  true,
  null,
  '593985454801',
  true,
  true
),
(
  '[DEMO] Terreno comercial',
  'demo-terreno-comercial',
  'DEMO-003',
  'terreno',
  95000,
  true,
  'Samborondón',
  'Vía Samborondón',
  'Referencia disponible al contactar',
  600,
  null,
  null,
  null,
  null,
  '[Propiedad de demostración — reemplazar o eliminar antes de publicar]. Terreno plano con excelente ubicación para uso comercial.',
  array['Uso comercial', 'Frente a vía principal', 'Servicios básicos'],
  'reservada',
  false,
  null,
  '593985454801',
  true,
  true
);

-- ============================================================================
-- Para ELIMINAR únicamente los datos de demostración, ejecuta:
--   delete from public.properties where is_demo = true;
-- ============================================================================
