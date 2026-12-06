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
        es: "Contribuí a la mejora de la estabilidad y el rendimiento de la aplicación, soportando un incremento de más de 4,000 usuarios en seis meses sin comprometer la calidad.",
        en: "Contributed to improving the application's stability and performance, supporting growth of more than 4,000 users in six months without compromising quality.",
      },
      {
        es: "Implementé soluciones de caché y procesamiento asíncrono utilizando Redis, mejorando el rendimiento de la aplicación en un 40%.",
        en: "Implemented caching and asynchronous processing solutions using Redis, improving application performance by 40%.",
      },
      {
        es: "Desarrollé microservicios escalables con Node.js e integré un API Gateway para la gestión centralizada, segura y eficiente de los endpoints. Además, construí interfaces de usuario dinámicas y reutilizables con React.js.",
        en: "Developed scalable microservices with Node.js and integrated an API Gateway for centralized, secure and efficient endpoint management. I also built dynamic, reusable user interfaces with React.js.",
      },
      {
        es: "Migré de Express a NestJS los servicios de logs, eventos y autenticación; este último con JWT mediante Passport y rutas protegidas con guards de NestJS.",
        en: "Migrated the logging, events and authentication services from Express to NestJS; the latter uses JWT via Passport, with routes protected by NestJS guards.",
      },
    ],
    // Tecnologías nombradas en los logros.
    technologies: ["Node.js", "NestJS", "Microservices", "API Gateway", "Redis", "React"],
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
        es: "Desarrollé lógica de negocio para sincronizar registros desde las máquinas de vending hacia la nube (API en Spring Boot y Amazon S3), garantizando la consistencia de datos en un entorno distribuido.",
        en: "Developed business logic to sync records from vending machines to the cloud (Spring Boot API and Amazon S3), ensuring data consistency in a distributed environment.",
      },
      {
        es: "Optimicé aplicaciones web mediante técnicas avanzadas como render-as-you-fetch y estrategias de memoization en React.",
        en: "Optimized web applications using advanced techniques such as render-as-you-fetch and memoization strategies in React.",
      },
    ],
    // Stack indicado por el autor.
    technologies: ["React", "Java", "Spring Boot", "MySQL", "AWS S3"],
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
