import type { Localized } from "../i18n/types";

export const aboundMe: {
  description: Localized;
  name: string;
  title: Localized;
  srcImage: string;
} = {
  description: {
    es: `Ingeniero Full Stack con más de 4 años de experiencia participando activamente en equipos de desarrollo
e investigación en empresas como Noatec S.A.S. y Sistran Andina. A lo largo de este tiempo, he asumido
distintos roles en el ciclo de vida de los proyectos, aportando en el diseño, desarrollo e implementación
de soluciones tanto en el frontend como en el backend.`,
    en: `Full Stack Engineer with more than 4 years of experience actively participating in development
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

export interface Experience {
  id: string;
  date: Localized;
  position: Localized;
  items: Localized[];
  image: string;
  company: string;
  description: Localized;
  links: { label: string; url: string }[];
}

export const experience: Experience[] = [
  {
    id: "noatec",
    date: { es: "Julio 2021 – Enero 2023", en: "July 2021 – January 2023" },
    position: { es: "INGENIERO I+D", en: "R&D ENGINEER" },
    items: [
      {
        es: `-Desarrollé lógica de negocio para resolver problemas de sincronización de registros en
la nube, garantizando la consistencia de datos en entornos distribuidos.`,
        en: `-Developed business logic to solve cloud record synchronization problems, ensuring
data consistency in distributed environments.`,
      },
      {
        es: `-Optimicé aplicaciones web mediante técnicas avanzadas como render-as-you-fetch y estrategias de memoization
en React.`,
        en: `-Optimized web applications using advanced techniques such as render-as-you-fetch and memoization
strategies in React.`,
      },
    ],
    image: "/noatec.svg",
    company: "Noatec S.A.S.",
    description: {
      es: `Noatec es una empresa que desarrolla soluciones tecnológicas para la industria del vending con productos en SmartVending, SmartLogistics, SmartDevices y PCBA.`,
      en: `Noatec is a company that develops technology solutions for the vending industry, with products in SmartVending, SmartLogistics, SmartDevices and PCBA.`,
    },
    links: [
      {
        label: "Noacloud",
        url: "https://noatec.co/unidades-de-negocio/noacloud/",
      },
    ],
  },
  {
    id: "sistran",
    date: { es: "Enero 2023 - Actualidad", en: "January 2023 – Present" },
    position: { es: "INGENIERO DESARROLLO", en: "DEVELOPMENT ENGINEER" },
    items: [
      {
        es: `-Contribuí a la mejora de la estabilidad y el rendimiento de la aplicación, soportando un incremento de más de
4,000 usuarios en seis meses sin comprometer la calidad`,
        en: `-Contributed to improving the application's stability and performance, supporting growth of more than
4,000 users in six months without compromising quality.`,
      },
      {
        es: `-Implementé soluciones de caché y procesamiento asíncrono utilizando Redis, mejorando el rendimiento de
la aplicación en un 40%.`,
        en: `-Implemented caching and asynchronous processing solutions using Redis, improving application
performance by 40%.`,
      },
      {
        es: `-Desarrollé microservicios escalables con Node.js e integré un API Gateway para la gestión
centralizada, segura y eficiente de los endpoints. Además, construí interfaces de usuario dinámicas y reutilizables
con React.js.`,
        en: `-Developed scalable microservices with Node.js and integrated an API Gateway for centralized, secure
and efficient endpoint management. I also built dynamic, reusable user interfaces with React.js.`,
      },
    ],
    image: "/noatec.svg",
    company: "Sistran Andina",
    description: {
      es: `SISTRAN es una empresa que ofrece soluciones de software y consultoría para compañías de seguros de todo el mundo.`,
      en: `SISTRAN is a company that provides software solutions and consulting for insurance companies worldwide.`,
    },
    links: [
      {
        label: "iConnectance",
        url: "https://www.sistran.com/latam/es/iconnectance/",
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
