// Datos de las secciones "Certificaciones" y "Proyectos open source".
// Bilingüe (es/en). Solo datos aportados por el autor o comprobados en el
// código/README de cada repo y en el registro de npm.
//
// `toVerify`: notas para el autor sobre datos que no se pudieron comprobar.
// Mientras exista, la tarjeta muestra la marca [VERIFICAR]. Borra la entrada
// cuando hayas confirmado el dato.

export type Lang = "es" | "en";
export type Localized = Record<Lang, string>;

export interface Certification {
  id: string;
  title: string;
  code?: string;
  issuer: string;
  platform: string;
  verifyUrl: string;
  date?: Localized;
  appliedIn?: { label: string; url: string };
  toVerify?: string[];
}

export interface ProjectLink {
  label: Localized;
  url: string;
}

export interface OpenSourceProject {
  id: string;
  title: string;
  kicker: Localized;
  summary: Localized;
  highlights: Localized[];
  install?: string;
  meta?: string[];
  technologies: string[];
  links: ProjectLink[];
  featured?: boolean;
  toVerify?: string[];
}

export const achievementsCopy = {
  certificationsTitle: { es: "Certificaciones", en: "Certifications" },
  certificationsIntro: {
    es: "Credenciales con enlace de verificación pública.",
    en: "Credentials with a public verification link.",
  },
  openSourceTitle: { es: "Proyectos open source", en: "Open-source projects" },
  openSourceIntro: {
    es: "Código público, con README y pruebas en cada repositorio.",
    en: "Public code, with a README and tests in each repository.",
  },
  issuedBy: { es: "Emitido por", en: "Issued by" },
  verify: { es: "Verificar en", en: "Verify on" },
  appliedIn: { es: "Aplicado en", en: "Applied in" },
  install: { es: "Instalación", en: "Install" },
  bannerAlt: {
    es: "Banner de Santiago Mejía, Software Engineer y Electronic Engineer (Backend, Full Stack, Security, Cloud, DevOps), con los certificados de The Linux Foundation LFD121 Developing Secure Software y LFD122 Understanding the OWASP Top 10 Security Threats.",
    en: "Banner of Santiago Mejía, Software Engineer and Electronic Engineer (Backend, Full Stack, Security, Cloud, DevOps), showing The Linux Foundation certificates LFD121 Developing Secure Software and LFD122 Understanding the OWASP Top 10 Security Threats.",
  },
  langLabel: { es: "Idioma", en: "Language" },
  toVerify: "[VERIFICAR]",
} satisfies Record<string, Localized | string>;

const LIBRARY_REPO = "https://github.com/Smejia11/express-validator-regex-timeout-sm";

export const certifications: Certification[] = [
  {
    id: "lfd121",
    title: "Developing Secure Software",
    code: "LFD121",
    issuer: "The Linux Foundation",
    platform: "Credly",
    verifyUrl:
      "https://www.credly.com/badges/c30b0619-1505-4058-855f-9bcacf6e04e6/linked_in_profile",
    // El README de la librería declara que sigue las prácticas de este curso.
    appliedIn: {
      label: "express-validator-regex-timeout-sm",
      url: `${LIBRARY_REPO}#security-practices-of-this-project`,
    },
    toVerify: [
      "Confirmar que este enlace de Credly corresponde a LFD121 (no se pudo abrir credly.com desde el entorno de revisión).",
      "Añadir la fecha de emisión que muestra Credly.",
    ],
  },
  {
    id: "lfd122",
    title: "Understanding the OWASP Top 10 Security Threats",
    code: "LFD122",
    issuer: "The Linux Foundation",
    platform: "Credly",
    verifyUrl:
      "https://www.credly.com/badges/16304419-2905-4ae0-9e90-41a13f04fdae/linked_in_profile",
    toVerify: [
      "Confirmar que este enlace de Credly corresponde a LFD122 (no se pudo abrir credly.com desde el entorno de revisión).",
      "Añadir la fecha de emisión que muestra Credly.",
    ],
  },
  {
    id: "ai-fluency",
    title: "AI Fluency",
    issuer: "Anthropic",
    platform: "Anthropic Academy",
    verifyUrl:
      "https://academy.claude.com/verify/31beda3a9e91e370228f774cced4849d",
    date: { es: "Dic. 2026", en: "Dec 2026" },
    toVerify: [
      "Confirmar el nombre exacto del certificado y la fecha en la página de verificación (no se pudo abrir academy.claude.com desde el entorno de revisión).",
    ],
  },
];

export const openSourceProjects: OpenSourceProject[] = [
  {
    id: "express-validator-regex-timeout-sm",
    featured: true,
    title: "express-validator-regex-timeout-sm",
    kicker: {
      es: "Librería open source · npm",
      en: "Open-source library · npm",
    },
    summary: {
      es: "Validación con expresiones regulares para express-validator protegida contra ReDoS: ejecuta cada patrón con límite de tiempo (síncrono con node:vm o asíncrono en un pool de worker threads) para que una entrada maliciosa no bloquee el servidor Node.js.",
      en: "ReDoS-safe regex validation for express-validator: runs each pattern with a time limit (synchronously with node:vm or asynchronously in a worker thread pool) so a malicious input can't freeze a Node.js server.",
    },
    highlights: [
      {
        es: "Problema: un patrón vulnerable bloquea el event loop de Node.js con una sola petición (CWE-1333).",
        en: "Problem: a vulnerable pattern blocks the Node.js event loop with a single request (CWE-1333).",
      },
      {
        es: "Defensa en capas: solo acepta strings, límite de longitud antes de evaluar, coincidencia completa por defecto y timeout.",
        en: "Defense in depth: strings only, length limit before evaluation, full match by default and a timeout.",
      },
      {
        es: "Prácticas OpenSSF en el repositorio: CodeQL, OpenSSF Scorecard, Dependabot y GitHub Actions fijadas por SHA.",
        en: "OpenSSF practices in the repository: CodeQL, OpenSSF Scorecard, Dependabot and GitHub Actions pinned by SHA.",
      },
      {
        es: "Cero dependencias en runtime · CommonJS y ESM · tipos de TypeScript · Node.js ≥ 20.",
        en: "Zero runtime dependencies · CommonJS and ESM · TypeScript types · Node.js ≥ 20.",
      },
    ],
    install: "npm i express-validator-regex-timeout-sm",
    meta: ["v1.0.0", "MIT"],
    technologies: [
      "Node.js",
      "Express",
      "express-validator",
      "worker_threads",
      "node:vm",
      "CodeQL",
    ],
    links: [
      {
        label: { es: "Página del proyecto", en: "Project page" },
        url: "https://smejia11.github.io/express-validator-regex-timeout-sm-page/",
      },
      { label: { es: "GitHub", en: "GitHub" }, url: LIBRARY_REPO },
      {
        label: { es: "npm", en: "npm" },
        url: "https://www.npmjs.com/package/express-validator-regex-timeout-sm",
      },
    ],
  },
  {
    id: "business-date-api",
    title: "business-date-api",
    kicker: { es: "API REST · NestJS", en: "REST API · NestJS" },
    summary: {
      es: "API en NestJS que calcula fechas hábiles en Colombia: suma días u horas laborales a una fecha UTC teniendo en cuenta fines de semana, festivos colombianos y la zona horaria America/Bogota.",
      en: "NestJS API that calculates business dates in Colombia: adds working days or hours to a UTC date, accounting for weekends, Colombian public holidays and the America/Bogota time zone.",
    },
    highlights: [
      {
        es: "Capas de dominio, aplicación e infraestructura; el controlador depende de un servicio abstracto que inyecta Nest.",
        en: "Domain, application and infrastructure layers; the controller depends on an abstract service injected by Nest.",
      },
      {
        es: "Validación con class-validator y ValidationPipe (whitelist, límites de días y horas) y errores 400 con formato uniforme.",
        en: "Validation with class-validator and ValidationPipe (whitelist, limits on days and hours) and uniform 400 errors.",
      },
      {
        es: "Helmet con CSP, rate limiting con @nestjs/throttler, logs con pino y documentación OpenAPI con Swagger.",
        en: "Helmet with CSP, rate limiting with @nestjs/throttler, logging with pino and OpenAPI docs with Swagger.",
      },
      {
        es: "Pruebas unitarias y e2e con Jest y Supertest.",
        en: "Unit and e2e tests with Jest and Supertest.",
      },
    ],
    technologies: [
      "NestJS 11",
      "TypeScript",
      "Luxon",
      "date-holidays",
      "Swagger",
      "Jest",
    ],
    links: [
      {
        label: { es: "GitHub", en: "GitHub" },
        url: "https://github.com/Smejia11/business-date-api",
      },
    ],
    toVerify: [
      "El repo tiene vercel.json: si está desplegada, añadir la URL de la demo o de /api/docs.",
    ],
  },
  {
    id: "node-ads-facebook",
    title: "node-ads-facebook",
    kicker: {
      es: "Integración · Meta Marketing API",
      en: "Integration · Meta Marketing API",
    },
    summary: {
      es: "Crea un flujo completo de Facebook/Instagram Ads con la Meta Marketing API: cuenta → imagen → campaña → conjunto de anuncios → creativo → anuncio. Todo queda en PAUSED, así que no se gasta nada hasta que lo actives.",
      en: "Builds a complete Facebook/Instagram Ads flow with the Meta Marketing API: account → image → campaign → ad set → creative → ad. Everything is created PAUSED, so nothing is spent until you activate it.",
    },
    highlights: [
      {
        es: "Modos dry-run, sandbox y producción con confirmación explícita; rollback de lo creado si un paso falla.",
        en: "Dry-run, sandbox and production modes with explicit confirmation; rollback of created objects if a step fails.",
      },
      {
        es: "appsecret_proof en cada llamada, token en header y secretos redactados en toda salida.",
        en: "appsecret_proof on every call, token in a header and secrets redacted from all output.",
      },
      {
        es: "Corre con el Permission Model de Node (solo lectura del proyecto) y sin dependencias en runtime.",
        en: "Runs under the Node Permission Model (read-only project access) with no runtime dependencies.",
      },
    ],
    technologies: ["Node.js 22", "TypeScript", "Meta Marketing API", "pnpm"],
    links: [
      {
        label: { es: "GitHub", en: "GitHub" },
        url: "https://github.com/Smejia11/node-ads-facebook",
      },
    ],
  },
];
