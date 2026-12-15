import type { Localized } from "../i18n/types";

// Proyectos de la sección "Proyectos": open source y privados.
// `toVerify`: notas para el autor sobre datos sin confirmar. Mientras exista,
// la tarjeta muestra [VERIFICAR].
export interface ProjectLink {
  label: Localized;
  url: string;
}

// Insignia verificable (p. ej. OpenSSF Best Practices). `src` es una imagen local;
// `href` lleva a la verificación pública.
export interface ProjectBadge {
  src: string;
  href: string;
  alt: string;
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
  badges?: ProjectBadge[];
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
        es: "Insignia OpenSSF Best Practices (nivel passing, 100 % de criterios) y OSPS Baseline nivel 2, con prácticas OpenSSF en el repositorio: CodeQL que bloquea alertas graves, OpenSSF Scorecard, Dependabot, GitHub Actions fijadas por SHA, firma DCO obligatoria y SBOM en cada release.",
        en: "OpenSSF Best Practices badge (passing level, 100% of criteria) and OSPS Baseline level 2, with OpenSSF practices in the repository: CodeQL blocking serious alerts, OpenSSF Scorecard, Dependabot, GitHub Actions pinned by SHA, required DCO sign-off and an SBOM with every release.",
      },
      {
        es: "Modelo de amenazas documentado, fuzzing en CI y política de divulgación coordinada (SECURITY.md) que exige entrada reproducible y revisión humana de reportes hechos con IA, como enseña LFD126.",
        en: "Documented threat model, fuzzing in CI and a coordinated disclosure policy (SECURITY.md) that requires a reproducible input and human review of AI-assisted reports, as taught in LFD126.",
      },
      {
        es: "Cero dependencias en runtime · CommonJS y ESM · tipos de TypeScript · Node.js ≥ 20.",
        en: "Zero runtime dependencies · CommonJS and ESM · TypeScript types · Node.js ≥ 20.",
      },
    ],
    install: "npm i express-validator-regex-timeout-sm",
    badges: [
      {
        // Copia local: no se carga nada de terceros hasta que el visitante hace clic.
        src: "/badges/openssf-best-practices-passing.svg",
        href: "https://www.bestpractices.dev/projects/17459",
        alt: "OpenSSF Best Practices",
      },
      {
        // Imagen remota: muestra siempre el nivel actual del OSPS Baseline.
        src: "https://www.bestpractices.dev/projects/17459/baseline",
        // Página del nivel alcanzado; /projects/17459 abre la de Best Practices (passing).
        href: "https://www.bestpractices.dev/projects/17459/baseline-2",
        alt: "OpenSSF Baseline",
      },
      {
        // Imagen remota: análisis de cadena de suministro de Socket para la versión publicada.
        // Actualizar la versión junto con `meta` en cada release.
        src: "https://badge.socket.dev/npm/package/express-validator-regex-timeout-sm/1.0.12",
        href: "https://badge.socket.dev/npm/package/express-validator-regex-timeout-sm/1.0.12",
        alt: "Socket",
      },
    ],
    meta: ["v1.0.12", "MIT"],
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
    id: "ai-code-runner-sm",
    title: "ai-code-runner-sm",
    kicker: {
      es: "Librería open source · npm · Sandbox para código de IA",
      en: "Open-source library · npm · Sandbox for AI code",
    },
    summary: {
      es: "Ejecuta código JavaScript/TypeScript y tests de node:test generados por IA dentro de sandboxes en capas (nono con Landlock, o una microVM con E2B), con límites de tiempo, memoria y salida y un log de ejecuciones a prueba de manipulación.",
      en: "Runs AI-generated JavaScript/TypeScript code and node:test files inside layered sandboxes (nono with Landlock, or an E2B microVM), with time, memory and output limits and a tamper-evident execution log.",
    },
    highlights: [
      {
        es: "Problema: el código que escribe una IA no es de confianza; ejecutarlo en el host expone archivos como ~/.ssh o .env, variables de entorno y la red.",
        en: "Problem: code written by an AI is untrusted; running it on the host exposes files like ~/.ssh or .env, environment variables and the network.",
      },
      {
        es: "Defensa en profundidad: node --permission dentro de nono (Landlock, sin red, /tmp privado, sin heredar el entorno). Un test comprueba que nono bloquea por sí solo con node --permission desactivado.",
        en: "Defense in depth: node --permission inside nono (Landlock, no network, private /tmp, no inherited environment). A test checks that nono blocks on its own with node --permission disabled.",
      },
      {
        es: "Falla cerrado: un timeout, un límite o un fallo del sandbox nunca se reporta como ok. Log con cadena de hashes y verifyLog() para detectar entradas editadas, borradas o reordenadas.",
        en: "Fails closed: a timeout, a limit or a sandbox failure is never reported as ok. Hash-chained log with verifyLog() to detect edited, deleted or reordered entries.",
      },
      {
        es: "Cada protección tiene un test de ataque, más fuzzing con fast-check en cada PR y semanal. Aplica el curso LFD126: aislamiento según la capacidad del código y validación empírica.",
        en: "Every protection has an attack test, plus fast-check fuzzing on every PR and weekly. Applies the LFD126 course: isolation matched to capability and empirical validation.",
      },
      {
        es: "Publicada con trusted publishing y provenance, SBOM CycloneDX en cada release, CodeQL, OpenSSF Scorecard y lista blanca de dependencias. Cero dependencias en runtime · API y CLI (ai-runner) · Node.js ≥ 22.18 · probada en Linux.",
        en: "Published with trusted publishing and provenance, a CycloneDX SBOM with every release, CodeQL, OpenSSF Scorecard and a dependency allowlist. Zero runtime dependencies · API and CLI (ai-runner) · Node.js ≥ 22.18 · tested on Linux.",
      },
    ],
    install: "npm i ai-code-runner-sm",
    meta: ["v0.2.0", "MIT"],
    technologies: [
      "Node.js 22",
      "TypeScript",
      "nono (Landlock)",
      "node --permission",
      "E2B",
      "fast-check",
      "CodeQL",
    ],
    links: [
      { label: GITHUB, url: "https://github.com/Smejia11/ai-code-runner-sm" },
      {
        label: { es: "npm", en: "npm" },
        url: "https://www.npmjs.com/package/ai-code-runner-sm",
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
    id: "franchise-api",
    title: "franchise-api",
    kicker: { es: "API REST · Spring Boot", en: "REST API · Spring Boot" },
    summary: {
      es: "API REST versionada (/v1) para gestionar franquicias, sucursales y productos con su stock, y consultar el producto con más stock de cada sucursal.",
      en: "Versioned REST API (/v1) to manage franchises, branches and products with their stock, and to query the product with the most stock in each branch.",
    },
    highlights: [
      {
        es: "Actualizaciones atómicas sobre documentos anidados en MongoDB con MongoTemplate y arrayFilters (sucursal → producto).",
        en: "Atomic updates on nested MongoDB documents with MongoTemplate and arrayFilters (branch → product).",
      },
      {
        es: "Nombres únicos por nivel (409), Bean Validation (400) y 404 que indican qué falta, con un formato de error uniforme.",
        en: "Unique names per level (409), Bean Validation (400) and 404s that say what is missing, with a uniform error format.",
      },
      {
        es: "Pruebas de integración contra MongoDB real con Testcontainers y pruebas del controlador con @WebMvcTest, en GitHub Actions.",
        en: "Integration tests against a real MongoDB with Testcontainers and controller tests with @WebMvcTest, on GitHub Actions.",
      },
      {
        es: "Docker Compose levanta la API y MongoDB sin configuración adicional.",
        en: "Docker Compose starts the API and MongoDB with no extra configuration.",
      },
    ],
    technologies: ["Java 21", "Spring Boot 4", "MongoDB", "Docker", "Testcontainers"],
    links: [
      {
        label: GITHUB,
        url: "https://github.com/Smejia11/franchise-api",
      },
    ],
  },
  {
    id: "api-gateway",
    title: "ApiGateway",
    kicker: { es: "API Gateway · Express", en: "API Gateway · Express" },
    summary: {
      es: "Puerta de entrada HTTP que autentica con JWT y reenvía cada ruta a su microservicio, sin exponer los servicios internos.",
      en: "HTTP entry point that authenticates with JWT and forwards each route to its microservice, keeping internal services hidden.",
    },
    highlights: [
      {
        es: "Passport con dos estrategias JWT (interna y de servicios externos) y algoritmo fijado; rate limiting, Helmet y CORS con lista blanca.",
        en: "Passport with two JWT strategies (internal and external services) and a pinned algorithm; rate limiting, Helmet and a CORS allowlist.",
      },
      {
        es: "Proxy en streaming que propaga X-Request-Id; 502 si el servicio está caído y 504 al vencer el timeout, nunca peticiones colgadas.",
        en: "Streaming proxy that propagates X-Request-Id; 502 when the service is down and 504 on timeout, never a hanging request.",
      },
      {
        es: "Logs JSON con Authorization redactado, apagado ordenado con SIGTERM y 23 pruebas con Supertest contra un upstream real en GitHub Actions.",
        en: "JSON logs with Authorization redacted, graceful SIGTERM shutdown and 23 Supertest tests against a real upstream on GitHub Actions.",
      },
    ],
    technologies: ["Node.js", "TypeScript", "Express", "Passport", "JWT"],
    links: [{ label: GITHUB, url: "https://github.com/Smejia11/ApiGateway" }],
  },
  {
    id: "queue-api",
    title: "QueueApi",
    kicker: { es: "API · Colas en segundo plano", en: "API · Background jobs" },
    summary: {
      es: "Saca el trabajo lento de la petición HTTP: el cliente encola una tarea, un worker de BullMQ la procesa y el cliente consulta su estado o descarga el resultado en Excel.",
      en: "Moves slow work out of the HTTP request: the client enqueues a task, a BullMQ worker processes it and the client checks its status or downloads the result as Excel.",
    },
    highlights: [
      {
        es: "Reintentos con backoff exponencial, expiración automática de trabajos y estado real de BullMQ (en cola, procesando, reintentando, completado, error).",
        en: "Retries with exponential backoff, automatic job expiry and real BullMQ state (queued, processing, retrying, completed, error).",
      },
      {
        es: "Solo acepta colas con worker registrado; el token del cliente nunca se guarda en Redis; apagado ordenado que espera los trabajos en curso.",
        en: "Only accepts queues with a registered worker; the client's token is never stored in Redis; graceful shutdown waits for running jobs.",
      },
      {
        es: "Dashboard de operación (bull-board) y endpoint de estado de workers que responde 503 si una cola queda sin consumidores; protegido con credenciales propias, bloqueo tras intentos fallidos y solo lectura por defecto.",
        en: "Operations dashboard (bull-board) and a worker-status endpoint that answers 503 when a queue has no consumers; protected by its own credentials, lockout after failed attempts and read-only by default.",
      },
      {
        es: "37 pruebas contra Redis real con workers reales; CI con contenedor de Redis y construcción de la imagen Docker.",
        en: "37 tests against a real Redis with real workers; CI with a Redis container and a Docker image build.",
      },
    ],
    technologies: ["Node.js", "TypeScript", "Express", "BullMQ", "Redis", "Docker"],
    links: [{ label: GITHUB, url: "https://github.com/Smejia11/QueueApi" }],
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
        es: "Las máquinas de vending sincronizan periódicamente fotos de usuarios y productos con Amazon S3 a través de una API en Spring Boot.",
        en: "Vending machines periodically sync user and product photos to Amazon S3 through a Spring Boot API.",
      },
      {
        es: "Las ventas se reprocesan de MySQL a MongoDB, y una función AWS Lambda calcula los totales.",
        en: "Sales are reprocessed from MySQL into MongoDB, and an AWS Lambda function computes the totals.",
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
      "TypeScript",
      "React",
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
        es: "14 microservicios en Node.js y NestJS, desplegados con Docker en Azure Kubernetes Service (AKS) detrás de un API Gateway con circuit breaker.",
        en: "14 Node.js and NestJS microservices, deployed with Docker on Azure Kubernetes Service (AKS) behind an API Gateway with a circuit breaker.",
      },
      {
        es: "Cotizaciones, emisiones y pólizas en MongoDB, sincronizadas con el core asegurador SISE mediante una API integradora.",
        en: "Quotes, policy issuances and policies in MongoDB, synced with the SISE insurance core through an integration API.",
      },
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Express",
      "MongoDB",
      "Redis",
      "Docker",
      "Kubernetes (AKS)",
      "Azure",
      "Microservices",
      "React",
    ],
    links: [
      {
        label: PRODUCT_SITE,
        url: "https://www.sistran.com/latam/es/iconnectance/",
      },
    ],
  },
];
