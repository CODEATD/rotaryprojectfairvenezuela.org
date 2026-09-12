# 1st Venezuela Project Fair — Landing Page

## 1. Visión y Objetivo del Proyecto
Desarrollar la landing page oficial de la **1st Venezuela Project Fair (Distritos 4370 y 4380 de Rotary International)**. El objetivo principal es captar el interés de la comunidad rotaria internacional (especialmente clubes y distritos de EE. UU., Canadá, Latinoamérica y el mundo), presentar los atractivos del evento y centralizar la captura de correos (Newsletter) antes del lanzamiento oficial de registros y catálogo de proyectos el 15 de noviembre de 2026.

El sitio debe reemplazar la versión provisional actual en cPanel por una arquitectura moderna, estática (SSG), ultrarrápida, responsive y accesible, con animaciones fluidas mediante GSAP y un diseño UI/UX institucional que combine la sobriedad de Rotary con la calidez del Caribe venezolano.

Es importante resaltar que te he dejado el img, video, index, script, todo eso para migrarlo a Astro. Si falta algo, puedes actualizar este archivo, etc.

---

## 2. Stack Tecnológico & Arquitectura

* **Framework:** Astro 5+ (Modo SSG: `output: 'static'`)
* **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`)
* **Lenguaje:** TypeScript
* **Optimización de Medios:** `<Image />` y `<Picture />` nativos de `astro:assets` (formatos WebP/AVIF con lazy loading)
* **Animaciones:** GSAP npm install gsap con plugin `ScrollTrigger`, `SplitText`, `Blurrr` y anmiaciones to, transform moviento en las imagenes. 
* **Integración Newsletter:** Mailchimp (vía endpoint/form action asíncrono con feedback visual)
* **Hosting / Despliegue:** Exportación estática (`dist/`) lista para despliegue directo en `public_html` de cPanel
* **Versionado:** Git bajo la convención de Conventional Commits (guía Midudev) https://midu.dev/buenas-practicas-escribir-commits-git/

---

## 3. Configuración Base & Path Aliases

El archivo `tsconfig.json` debe implementar los siguientes alias de ruta para mantener importaciones limpias:

```json
{
  "extends": "astro/tsconfigs/",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@layouts/*": ["src/layouts/*"],
      "@assets/*": ["src/assets/*"],
      "@data/*": ["src/data/*"],
      "@styles/*": ["src/styles/*"]
    }
  }
}