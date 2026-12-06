import type { Localized } from "../i18n/types";

// Proyectos de la sección "Proyectos": open source y privados.
// `toVerify`: notas para el autor sobre datos sin confirmar. Mientras exista,
// la tarjeta muestra [VERIFICAR].
export interface ProjectLink {
  label: Localized;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  kicker: Localized;
  summary: Localized;
  highlights?: Localized[];
  install?: string;
  meta?: string[];
  technologies: string[];
  links: ProjectLink[];
  featured?: boolean;
  isPrivate?: boolean;
  toVerify?: string[];
}

const GITHUB = { es: "GitHub", en: "GitHub" };

export const openSourceProjects: Project[] = [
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
      { label: GITHUB, url: "https://github.com/Smejia11/express-validator-regex-timeout-sm" },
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
        es: "Horas hábiles calculadas al minuto (salta almuerzo, noches y festivos), con 24 pruebas unitarias en Jest y pruebas e2e del endpoint con Supertest.",
        en: "Business hours computed to the minute (skipping lunch, nights and holidays), with 24 Jest unit tests and e2e tests of the endpoint with Supertest.",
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
        label: { es: "Demo (Swagger)", en: "Demo (Swagger)" },
        url: "https://business-date-api.vercel.app",
      },
      {
        label: GITHUB,
        url: "https://github.com/Smejia11/business-date-api",
      },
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
        label: GITHUB,
        url: "https://github.com/Smejia11/node-ads-facebook",
      },
    ],
  },
  {
    id: "queue-api",
    title: "QueueApi",
    kicker: { es: "API · Colas", en: "API · Queues" },
    summary: {
      es: "API para crear colas basadas en BullMQ y Express.",
      en: "API to create queues based on BullMQ and Express.",
    },
    technologies: ["TypeScript", "Node.js", "Express", "Redis", "BullMQ"],
    links: [{ label: GITHUB, url: "https://github.com/Smejia11/QueueApi" }],
  },
  {
    id: "fetch-custom",
    title: "FetchCustom",
    kicker: { es: "Utilidad · HTTP", en: "Utility · HTTP" },
    summary: {
      es: "Contenedor liviano para la API nativa fetch en Node.js, que añade funcionalidad para manejar solicitudes y respuestas HTTP mediante el patrón resolver.",
      en: "Lightweight wrapper for the native fetch API in Node.js that adds functionality to handle HTTP requests and responses using the resolver pattern.",
    },
    technologies: ["TypeScript", "Node.js"],
    links: [{ label: GITHUB, url: "https://github.com/Smejia11/FetchCustom" }],
  },
  {
    id: "paginate-custom",
    title: "paginate-custom",
    kicker: { es: "Librería · Paginación", en: "Library · Pagination" },
    summary: {
      es: "Biblioteca de paginación de datos. Usa TypeScript y Zod para validar y analizar los parámetros de paginación con seguridad de tipos.",
      en: "Data pagination library. Uses TypeScript and Zod to validate and parse pagination parameters with type safety.",
    },
    technologies: ["TypeScript", "Zod"],
    links: [
      { label: GITHUB, url: "https://github.com/Smejia11/paginate-custom" },
    ],
  },
  {
    id: "spring-boot-jwt-auth-example",
    title: "spring-boot-jwt-auth-example",
    kicker: { es: "Ejemplo · Autenticación", en: "Example · Authentication" },
    summary: {
      es: "Ejemplo de autenticación y autorización en una aplicación Spring Boot con JWT (JSON Web Tokens).",
      en: "Authentication and authorization example in a Spring Boot application using JWT (JSON Web Tokens).",
    },
    technologies: ["Spring Boot", "Java", "JWT", "MySQL"],
    links: [
      {
        label: GITHUB,
        url: "https://github.com/Smejia11/spring-boot-jwt-auth-example",
      },
    ],
  },
];

const PRODUCT_SITE = { es: "Sitio del producto", en: "Product site" };

export const privateProjects: Project[] = [
  {
    id: "noacloud",
    title: "Noacloud",
    isPrivate: true,
    kicker: {
      es: "Plataforma web · Noatec S.A.S.",
      en: "Web platform · Noatec S.A.S.",
    },
    summary: {
      es: "Plataforma en la nube para almacenar, gestionar y monitorear en tiempo real la información del negocio de vending de Noatec.",
      en: "Cloud platform for storing, managing and monitoring Noatec's vending business data in real time.",
    },
    highlights: [
      {
        es: "Construí la sincronización de imágenes con Amazon S3: una tarea periódica en cada máquina de vending sube las fotos del usuario que dispensa y del producto dispensado a una API en Spring Boot, que las sincroniza con S3, con reintentos con backoff exponencial ante fallos.",
        en: "Built the image sync to Amazon S3: a periodic task on each vending machine uploads photos of the dispensing user and the dispensed product to a Spring Boot API, which syncs them to S3, retrying with exponential backoff on failure.",
      },
      {
        es: "Construí una API que reprocesa la tabla de ventas de MySQL a MongoDB: lee en bloques, a un ritmo controlado, e inserta cada bloque en MongoDB.",
        en: "Built an API that reprocesses the MySQL sales table into MongoDB: it reads in batches, at a controlled pace, and inserts each batch into MongoDB.",
      },
      {
        es: "Construí una función AWS Lambda en Node.js que calcula periódicamente el total de ventas.",
        en: "Built an AWS Lambda function in Node.js that periodically calculates total sales.",
      },
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "MySQL",
      "MongoDB",
      "AWS S3",
      "AWS Lambda",
      "Node.js",
      "React",
      "TypeScript",
    ],
    links: [
      {
        label: PRODUCT_SITE,
        url: "https://noatec.co/unidades-de-negocio/noacloud/",
      },
    ],
  },
  {
    id: "iconnectance",
    title: "iConnectance",
    isPrivate: true,
    kicker: {
      es: "Plataforma web · Sistran Andina Colombia",
      en: "Web platform · Sistran Andina Colombia",
    },
    summary: {
      es: "Plataforma omnicanal y configurable de portales de autogestión. Acelera y potencia las transacciones entre compañías de seguros, productores, asegurados y otras entidades del sector asegurador.",
      en: "Omnichannel, configurable self-service portal platform. It speeds up and strengthens transactions between insurance companies, brokers, policyholders and other entities in the insurance sector.",
    },
    highlights: [
      {
        es: "Desarrollé APIs y sus imágenes Docker optimizadas en una plataforma de 14 microservicios desplegada en Azure Kubernetes Service (AKS).",
        en: "Developed APIs and their optimized Docker images in a 14-microservice platform deployed on Azure Kubernetes Service (AKS).",
      },
      {
        es: "Construí la API integradora que sincroniza con el core asegurador SISE las cotizaciones, emisiones y pólizas guardadas en MongoDB, con manejo de errores y reintentos con backoff exponencial.",
        en: "Built the integration API that syncs the quotes, policy issuances and policies stored in MongoDB with the SISE insurance core, with error handling and retries with exponential backoff.",
      },
      {
        es: "Migré de Express a NestJS los servicios de logs, eventos y autenticación (JWT con Passport y guards).",
        en: "Migrated the logging, events and authentication services from Express to NestJS (JWT with Passport and guards).",
      },
    ],
    technologies: [
      "Node.js",
      "NestJS",
      "Express",
      "MongoDB",
      "Redis",
      "Docker",
      "Kubernetes (AKS)",
      "Azure",
      "Microservices",
      "React",
      "TypeScript",
    ],
    links: [
      {
        label: PRODUCT_SITE,
        url: "https://www.sistran.com/latam/es/iconnectance/",
      },
    ],
  },
];
