import type { Localized } from "../i18n/types";

export const aboundMe: {
  description: Localized;
  name: string;
  title: Localized;
  srcImage: string;
} = {
  description: {
    es: `Ingeniero Full Stack con más de 5 años de experiencia participando activamente en equipos de desarrollo
e investigación en empresas como Noatec S.A.S. y Sistran Andina. A lo largo de este tiempo, he asumido
distintos roles en el ciclo de vida de los proyectos, aportando en el diseño, desarrollo e implementación
de soluciones tanto en el frontend como en el backend.`,
    en: `Full Stack Engineer with more than 5 years of experience actively participating in development
and research teams at companies such as Noatec S.A.S. and Sistran Andina. Over this time, I have taken on
different roles across the project lifecycle, contributing to the design, development and implementation
of solutions on both the frontend and the backend.`,
  },
  name: "Santiago Mejia Oquendo",
  title: {
    es: "Ingeniero de Desarrollo Full Stack",
    en: "Full Stack Development Engineer",
  },
  srcImage:
    "https://avatars.githubusercontent.com/u/146378532?s=400&u=b663b545c885854967531c4fe51cf522abdfa085&v=4",
};

export interface ExperienceRole {
  title: Localized;
  employer: Localized;
  period: Localized;
  certificateUrl?: string;
}

// Una tarjeta por empresa. Los logros (`highlights`) son de la empresa,
// no de un rol concreto.
export interface Experience {
  id: string;
  company: string;
  period: Localized;
  roles: ExperienceRole[];
  description: Localized;
  highlights: Localized[];
  technologies: string[];
  links: { label: string; url: string }[];
  toVerify?: string[];
}

export const experience: Experience[] = [
  {
    id: "sistran",
    company: "Sistran",
    period: { es: "Enero 2023 – octubre 2026", en: "January 2023 – October 2026" },
    roles: [
      {
        title: { es: "Ingeniero de Desarrollo SR", en: "Senior Development Engineer" },
        employer: { es: "Sistran Colombia S.A.", en: "Sistran Colombia S.A." },
        period: { es: "Enero 2024 – octubre 2026", en: "January 2024 – October 2026" },
        certificateUrl:
          "https://drive.google.com/file/d/1tFTAq_V5b73AMbv03wW3sBNo-Masllgd",
      },
      {
        title: {
          es: "Ingeniero de Desarrollo Full Stack",
          en: "Full Stack Development Engineer",
        },
        employer: {
          es: "Sumitemp, en misión en Sistran",
          en: "Sumitemp, on assignment at Sistran",
        },
        period: { es: "Enero 2023 – enero 2024", en: "January 2023 – January 2024" },
        certificateUrl:
          "https://drive.google.com/file/d/1cPU_8uxlMo-a9p1kipRYSwUE-gAcOche",
      },
    ],
    description: {
      es: "SISTRAN es una empresa que ofrece soluciones de software y consultoría para compañías de seguros de todo el mundo.",
      en: "SISTRAN is a company that provides software solutions and consulting for insurance companies worldwide.",
    },
    highlights: [
      {
        es: "Construí la API integradora que sincroniza con el core asegurador SISE las cotizaciones, emisiones y pólizas guardadas en MongoDB, con políticas de manejo de errores y reintentos con backoff exponencial.",
        en: "Built the integration API that syncs the quotes, policy issuances and policies stored in MongoDB with the SISE insurance core, with error-handling policies and retries with exponential backoff.",
      },
      {
        es: "Desarrollé microservicios en Node.js, con imágenes Docker optimizadas, en una plataforma de 14 microservicios sobre Azure Kubernetes Service (AKS), e integré un API Gateway con circuit breaker para gestionar los endpoints de forma centralizada y segura. También construí interfaces reutilizables con React.",
        en: "Developed Node.js microservices, with optimized Docker images, in a 14-microservice platform on Azure Kubernetes Service (AKS), and integrated an API Gateway with a circuit breaker for centralized, secure endpoint management. I also built reusable React interfaces.",
      },
      {
        es: "Migré de Express a NestJS los servicios de logs, eventos y autenticación; este último con JWT mediante Passport y rutas protegidas con guards de NestJS.",
        en: "Migrated the logging, events and authentication services from Express to NestJS; the latter uses JWT via Passport, with routes protected by NestJS guards.",
      },
      {
        es: "Corregí los hallazgos de una prueba de penetración (pentesting): cabeceras de seguridad HTTP y vulnerabilidades del OWASP Top 10.",
        en: "Fixed the findings of a penetration test: HTTP security headers and OWASP Top 10 vulnerabilities.",
      },
      {
        es: "Implementé soluciones de caché y procesamiento asíncrono utilizando Redis, mejorando el rendimiento de la aplicación en un 40%.",
        en: "Implemented caching and asynchronous processing solutions using Redis, improving application performance by 40%.",
      },
      {
        es: "Contribuí a la mejora de la estabilidad y el rendimiento de la aplicación, soportando un incremento de más de 4,000 usuarios en seis meses sin comprometer la calidad.",
        en: "Contributed to improving the application's stability and performance, supporting growth of more than 4,000 users in six months without compromising quality.",
      },
    ],
    // Tecnologías nombradas en los logros.
    technologies: [
      "Node.js",
      "NestJS",
      "MongoDB",
      "Redis",
      "Docker",
      "Kubernetes (AKS)",
      "Azure",
      "API Gateway",
      "React",
    ],
    links: [
      {
        label: "iConnectance",
        url: "https://www.sistran.com/latam/es/iconnectance/",
      },
    ],
  },
  {
    id: "noatec",
    company: "Noatec S.A.S.",
    period: { es: "Julio 2021 – enero 2023", en: "July 2021 – January 2023" },
    roles: [
      {
        title: { es: "Ingeniero Senior I+D", en: "Senior R&D Engineer" },
        employer: { es: "Noatec S.A.S.", en: "Noatec S.A.S." },
        period: { es: "Julio 2021 – enero 2023", en: "July 2021 – January 2023" },
        certificateUrl:
          "https://drive.google.com/file/d/1GtxLUl9yi5j6hvWv87xIFa_jwrLyUIyV",
      },
    ],
    description: {
      es: "Noatec es una empresa que desarrolla soluciones tecnológicas para la industria del vending con productos en SmartVending, SmartLogistics, SmartDevices y PCBA.",
      en: "Noatec is a company that develops technology solutions for the vending industry, with products in SmartVending, SmartLogistics, SmartDevices and PCBA.",
    },
    highlights: [
      {
        es: "Desarrollé lógica de negocio para sincronizar registros desde las máquinas de vending hacia la nube (API en Spring Boot y Amazon S3), con manejo de errores y reintentos con backoff exponencial, garantizando la consistencia de datos en un entorno distribuido.",
        en: "Developed business logic to sync records from vending machines to the cloud (Spring Boot API and Amazon S3), with error handling and retries with exponential backoff, ensuring data consistency in a distributed environment.",
      },
      {
        es: "Construí el reprocesamiento de la tabla de ventas de MySQL a MongoDB, con lecturas por bloques a ritmo controlado, y una función AWS Lambda en Node.js que totaliza las ventas periódicamente.",
        en: "Built the reprocessing of the MySQL sales table into MongoDB, with batched reads at a controlled pace, and an AWS Lambda function in Node.js that periodically totals sales.",
      },
      {
        es: "Optimicé aplicaciones web mediante técnicas avanzadas como render-as-you-fetch y estrategias de memoization en React.",
        en: "Optimized web applications using advanced techniques such as render-as-you-fetch and memoization strategies in React.",
      },
    ],
    // Stack indicado por el autor.
    technologies: [
      "Java",
      "Spring Boot",
      "MySQL",
      "MongoDB",
      "AWS S3",
      "AWS Lambda",
      "Node.js",
      "React",
    ],
    links: [
      {
        label: "Noacloud",
        url: "https://noatec.co/unidades-de-negocio/noacloud/",
      },
    ],
  },
];

export const infoData = {
  email: "santiago.mejia.oquendo1@gmail.com",
  phone: "+57 305 439 6914",
  gitHub: "https://github.com/Smejia11",
  linkedIn: "https://www.linkedin.com/in/santiago-mejia-oquendo-285bba21a/",
  cv: "https://drive.google.com/file/d/1TsopFdwdGGHU9Pj93x00jeXOYVSX_eNp/view?usp=drive_link",
};
