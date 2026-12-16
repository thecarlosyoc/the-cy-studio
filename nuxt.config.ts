// https://nuxt.com/docs/api/configuration/nuxt-config
// A branch preview on Workers Builds is a production build too, but a file that is new in the branch is
// not on www yet, so the transformation URL below would 404 for it. Previews serve images as they are.
// WORKERS_CI_BRANCH is set by Workers Builds; without it (local build, main) nothing changes.
const previewBuild = !!process.env.WORKERS_CI_BRANCH && process.env.WORKERS_CI_BRANCH !== 'main'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Cloudflare Workers. nodejs_compat lives in wrangler.toml; it fills process.env from the Worker vars.
  // resend importa @react-email/render solo para plantillas React (no se usan); Workers no admite externals.
  nitro: { preset: 'cloudflare_module', alias: { '@react-email/render': 'unenv/mock/empty' } },
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/image', '@nuxt/fonts', '@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      // No locale routing exists, so 'es' is the site's effective default language.
      htmlAttrs: { lang: 'es' },
      // Fallback only: every public page sets its own full title via useSeoMeta.
      // Deliberately no titleTemplate — page titles already carry the studio name.
      title: 'the CY studio',
      // viewport-fit=cover: el contenido llega bajo las barras de Safari iOS (env(safe-area-inset-*) ya se respeta en Navbar y Dock).
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
  image: {
    // Allow the ipx provider to optimize remote images. work-images vive en
    // Cloudflare R2 desde 2026-09-22 (egress $0).
    domains: ['pub-3d0f1818e475433b912be4f25d1c87dc.r2.dev'],
    // Los defaults de @nuxt/image llegan a 1536 px. Se amplían xxl/2xl para que las fotos
    // a pantalla completa (about) no se estiren en desktop ni en pantallas retina.
    screens: { xs: 320, sm: 640, md: 768, lg: 1024, xl: 1280, xxl: 1920, '2xl': 2560 },
    // Sin esto el provider sirve q=100 (peso máximo, sin ganancia visual).
    // 82 es el punto donde JPEG/WebP siguen siendo indistinguibles a simple vista
    // pero pesan 30-50% menos — no es "comprimir hasta que se note", es cortar
    // bytes que el ojo no puede ver.
    quality: 82,
  },
  fonts: {
    // Without this, @nuxt/fonts' default weight ("400 700", a variable-font
    // range) silently collapses to just 400 for families with no variable
    // instance — every font-bold/font-semibold/font-medium in the app was
    // rendering unstyled because the 600/700 files were never fetched.
    families: [
      { name: 'Space Grotesk', weights: [400, 600, 700] },
      { name: 'Inter', weights: [400, 500] },
      { name: 'Space Mono', weights: [400, 700] },
    ],
    // No local() anywhere in the generated @font-face rules. Every local() name is
    // resolved synchronously against the OS font list inside the first style/layout
    // pass, and that lookup is only cached per browser process — so a cold browser
    // pays it before first paint (worse on machines with many installed fonts).
    // disableLocalFallbacks drops local("Space Grotesk Bold") & co. from the real
    // faces; fallbacks: [] drops the local()-only metric faces ("Space Grotesk
    // Fallback: BlinkMacSystemFont", "… Segoe UI", …), which were the costlier half:
    // most of those names miss on any given OS, and a miss is the slow path.
    // Measured font-swap CLS stays at 0.001 without them. See PR for the traces.
    experimental: { disableLocalFallbacks: true },
    defaults: { fallbacks: [] },
  },
  // ipx (sharp) no corre en Workers: en producción las imágenes pasan por Cloudflare Image Transformations
  // (requiere activarlo en Images > Transformations, con 'Resize Image from Any Origin' para R2).
  $production: {
    image: previewBuild ? { provider: 'none' } : { provider: 'cloudflare', cloudflare: { baseURL: 'https://www.thecystudio.com' } },
    // La galería de componentes solo existe en local (nuxt dev) y en los tests visuales; en producción no hay ruta.
    hooks: {
      'pages:extend'(pages) {
        const i = pages.findIndex(p => p.path === '/dev-components')
        if (i !== -1) pages.splice(i, 1)
      },
    },
  },
  // Link corto en español para banners y redes: thecystudio.com/cotiza.
  runtimeConfig: {
    sessionSecret: '',
    public: {
      // NUXT_PUBLIC_POSTHOG_KEY (llave pública phc_…) en Cloudflare Workers.
      posthogKey: '',
      posthogHost: 'https://us.i.posthog.com',
    },
  }
})