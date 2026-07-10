# Acuña Legal & Realty — Sitio web corporativo

Sitio web para **Acuña Legal & Realty**, firma jurídica e inmobiliaria en
Ecuador. Construido con Next.js 15 (App Router), TypeScript, Tailwind CSS y
Supabase (base de datos, autenticación y almacenamiento de imágenes).

---

## 1. Instalar dependencias

Requisitos: Node.js 18.18+ (recomendado 20 o 22) y npm.

```bash
npm install
```

## 2. Configurar variables de entorno

```bash
cp .env.example .env.local
```

Completa `.env.local` con los datos de tu proyecto de Supabase (ver paso 3):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 3. Crear la base de datos en Supabase

1. Crea un proyecto gratuito en [supabase.com](https://supabase.com).
2. Ve a **Project Settings → API** y copia:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (¡mantenla secreta!)
3. Ve a **SQL Editor → New query**, pega el contenido completo de
   [`supabase/schema.sql`](./supabase/schema.sql) y ejecútalo. Esto crea las
   tablas `properties`, `property_images`, `contact_messages`, `admin_users`,
   las políticas de seguridad (RLS) y el bucket de almacenamiento.

## 4. Configurar Supabase Storage

El script `schema.sql` ya crea el bucket público `property-images` con sus
políticas de acceso (lectura pública, escritura solo para administradores).
No necesitas configurar nada adicional manualmente, solo confirmar en
**Storage** que el bucket `property-images` aparece creado.

## 5. Crear el primer administrador

1. Ve a **Authentication → Users → Add user** en el panel de Supabase y crea
   tu usuario con correo y contraseña.
2. Copia el **UUID** del usuario recién creado.
3. En **SQL Editor**, ejecuta:

```sql
insert into public.admin_users (user_id, full_name)
values ('PEGA-AQUI-EL-UUID', 'Tu nombre completo');
```

Con esto tu cuenta queda habilitada para entrar al panel en `/admin`.

## 6. Ejecutar el proyecto localmente

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## 7. Construir para producción

```bash
npm run build
npm run start
```

## 8. Publicar en Vercel

1. Sube este proyecto a un repositorio de GitHub/GitLab/Bitbucket.
2. En [vercel.com](https://vercel.com), haz clic en **Add New → Project** e
   importa el repositorio.
3. En **Environment Variables**, agrega las mismas variables de
   `.env.local` (incluida `NEXT_PUBLIC_SITE_URL` con tu dominio final de
   Vercel o tu dominio propio).
4. Haz clic en **Deploy**.
5. Cuando tengas un dominio propio, actualiza `NEXT_PUBLIC_SITE_URL` y
   vuelve a desplegar para que el SEO (metadatos, sitemap) use la URL
   correcta.

## 9. Ingresar al panel de administración

- URL: `/admin` (redirige a `/admin/login` si no has iniciado sesión).
- Usa el correo y contraseña del usuario que creaste en el paso 5.
- Desde el panel puedes: crear, editar, eliminar y publicar propiedades;
  subir y ordenar fotografías; marcar propiedades como destacadas; cambiar
  su estado (disponible / reservada / vendida); y previsualizar una
  propiedad antes de publicarla.

## 10. Agregar propiedades

**Opción A — Panel de administración (recomendado):**
`/admin/propiedades/nueva` → completa el formulario → guarda → sube fotos
desde la pantalla de edición.

**Opción B — Datos de demostración (solo para pruebas):**
Ejecuta el contenido de [`supabase/seed.sql`](./supabase/seed.sql) en el SQL
Editor de Supabase para insertar 3 propiedades de ejemplo, **claramente
marcadas como demo** (`is_demo = true` y título con el prefijo `[DEMO]`).
Elimínalas antes de publicar el sitio en producción con:

```bash
npm run seed:remove
```

(requiere `SUPABASE_SERVICE_ROLE_KEY` configurada en `.env.local`).

## 11. Modificar textos, teléfonos e información institucional

La mayoría del contenido editable de la firma (números de WhatsApp, correo,
dirección, horario, redes sociales, textos del equipo, servicios,
diferenciales, etc.) está centralizado en un solo archivo:

```
lib/constants.ts
```

Edítalo y los cambios se reflejan en todo el sitio (encabezado, pie de
página, botón flotante de WhatsApp, secciones de la portada, etc.).

Los textos legales (política de privacidad, términos y condiciones) están en:

```
app/politica-de-privacidad/page.tsx
app/terminos-y-condiciones/page.tsx
```

---

## Resumen de lo desarrollado

- Página principal completamente responsive con las 15 secciones definidas
  en el prompt original: encabezado, hero, indicadores de confianza,
  quiénes somos, equipo, servicios, diferenciales, proceso de trabajo,
  propiedades destacadas, catálogo, testimonios, llamado a la acción,
  contacto, pie de página y panel de administración.
- Sistema de propiedades completo: catálogo con filtros y buscador, página
  de detalle individual por propiedad (galería, video, mapa, WhatsApp,
  propiedades relacionadas), y panel privado para crear, editar, eliminar,
  publicar/despublicar, destacar y cambiar el estado de cada propiedad.
- Carga múltiple de fotografías con reordenamiento y selección de imagen
  principal, integración de enlaces de YouTube (video embebido) y TikTok
  (botón de enlace), y campo para mapa de Google Maps por propiedad.
- Autenticación de administrador con Supabase Auth, rutas protegidas por
  middleware (doble verificación: sesión válida + pertenencia a la tabla
  `admin_users`), validación de formularios en cliente y servidor con Zod,
  sanitización y límites de tamaño/formato en la subida de imágenes.
- Botón flotante de WhatsApp con selector "Asesoría legal" / "Gestión
  inmobiliaria" y mensajes precargados, presentes también en cada tarjeta
  de servicio y de propiedad.
- SEO: metadatos por página, Open Graph, Twitter Cards, datos estructurados
  (Organization, LegalService, RealEstateAgent, Product/Offer por
  propiedad), sitemap.xml y robots.txt dinámicos, URLs amigables y
  canonical.
- Accesibilidad: navegación por teclado, foco visible, etiquetas ARIA,
  textos alternativos, formularios con `label` asociados y mensajes de
  error anunciados, menú móvil accesible, y respeto por
  `prefers-reduced-motion`.
- Identidad visual negro/dorado/blanco aplicada de forma consistente,
  tipografía Playfair Display + Inter, animaciones suaves de aparición al
  scroll y transiciones discretas en tarjetas y botones.

## Estructura de archivos

```
app/
  admin/
    login/                    Login del panel (fuera de la protección)
    (protected)/               Grupo de rutas protegido por middleware
      layout.tsx                Shell del panel (sidebar + logout)
      propiedades/               Listado de propiedades
        nueva/                    Crear propiedad
        [id]/editar/               Editar propiedad + gestor de imágenes
        [id]/vista-previa/         Vista previa antes de publicar
  api/contact/route.ts        Endpoint del formulario de contacto
  propiedades/
    page.tsx                  Catálogo con filtros
    [slug]/page.tsx            Página de detalle
  layout.tsx / page.tsx        Layout raíz y página de inicio
  sitemap.ts / robots.ts       SEO técnico
components/
  layout/                     Header, Footer, botón de WhatsApp
  sections/                   Secciones de la página principal
  properties/                 Tarjeta, galería, video, filtros, badge
  admin/                      Formularios y controles del panel
  ui/                         Utilidades de UI (animación al scroll)
lib/
  supabase/                   Clientes de Supabase (browser/server/middleware)
  actions/                    Server Actions (auth y CRUD de propiedades)
  validations/                Esquemas Zod (contacto y propiedades)
  constants.ts                 Información institucional editable
  properties.ts                 Capa de acceso a datos (lectura pública)
public/images/                Fotos reales (Rubén, Pinilla, logo) + placeholders de propiedades
assets/source-images/         Archivos originales sin modificar (no se publican)
supabase/
  schema.sql                   Esquema completo + RLS + Storage
  seed.sql                      Datos de demostración (opcionales)
types/                        Tipos de TypeScript (Property, Supabase)
```

## Tecnologías utilizadas

Next.js 15 (App Router, Server Actions, Server Components) · TypeScript ·
Tailwind CSS · Supabase (Postgres, Auth, Storage, Row Level Security) ·
React Hook Form · Zod · Lucide React (iconografía lineal, sin emojis).

---

## Lista de información que todavía debes proporcionar

1. **RUBEN, PINILLA y LOGO ya están integrados** con los archivos reales que
   proporcionaste (conectando tu carpeta de escritorio). Las versiones
   optimizadas para la web están en `public/images/` (`ruben-acuna.jpg`,
   `hero-ruben.jpg`, `jose-pinilla.jpg`, `logo.png` y sus variantes de
   favicon). Los archivos originales sin modificar se conservaron en
   `assets/source-images/` (no se publican, solo quedan como respaldo).
   Solo se aplicaron ajustes técnicos (redimensión y compresión para web),
   sin alterar rasgos faciales ni composición, tal como exige el prompt.
2. **Imagen MUESTRA**: se usó únicamente como referencia visual de diseño
   durante la construcción; no se publica en el sitio (también se conservó
   en `assets/source-images/MUESTRA.png` por si la necesitas de referencia
   más adelante).
3. **Archivo `3.png`**: tu carpeta incluía una quinta imagen (un hombre
   hablando por teléfono) que no estaba mencionada en el prompt original ni
   tenía un nombre que indicara su propósito (RUBEN/PINILLA/LOGO/MUESTRA).
   No se usó en ninguna sección para evitar adivinar mal su función; quedó
   guardada en `assets/source-images/3.png`. Dime si quieres que la use en
   algún lugar específico del sitio.
4. **Testimonios reales** de clientes (actualmente el sitio muestra
   "Testimonio pendiente de aprobación" tal como exige el prompt original).
5. **Credenciales de Supabase** (URL, anon key, service role key) para
   conectar la base de datos real.
6. **Dirección física, horario y enlaces de redes sociales** definitivos
   (hay valores editables de ejemplo en `lib/constants.ts`).
7. **URL de Google Maps embebido** para la sección de contacto y para cada
   propiedad (campo `maps_url`).
8. Revisión legal de los textos de **Política de Privacidad** y **Términos
   y Condiciones** (actualmente son modelos generales marcados como
   editables).

## Limitaciones técnicas encontradas

- El entorno en la nube donde se generó este proyecto **no tuvo acceso a
  internet hacia el registro de npm**, por lo que no fue posible ejecutar
  `npm install` ni `npm run build` para compilar y verificar el proyecto en
  vivo antes de la entrega. El código se escribió con cuidado siguiendo las
  convenciones estándar de Next.js 15 / TypeScript, pero **debes ejecutar
  `npm install` seguido de `npm run build` como primer paso** al recibir el
  proyecto para detectar cualquier error de compilación y poder
  corregirlo (puedes pedir ayuda para corregir cualquier error que
  aparezca).
- Los archivos de imagen reales (RUBEN, PINILLA, LOGO, MUESTRA) no estaban
  disponibles durante la construcción; se usaron marcadores de posición
  claramente identificados (ver sección anterior).
- El envío de WhatsApp usa enlaces `wa.me` (no requiere API de pago ni
  aprobación de Meta Business).
- El formulario de contacto guarda los mensajes en la tabla
  `contact_messages` de Supabase; no se configuró el envío de correos
  electrónicos automáticos (requeriría un proveedor SMTP o servicio como
  Resend, que puede agregarse más adelante).
- El botón "Ver video en TikTok" abre el enlace en una pestaña nueva en
  lugar de un embed nativo, ya que TikTok restringe la incrustación directa
  en muchos dominios sin una integración oficial previa.
