import type { Localized } from "./types";

// Textos fijos de la interfaz. El contenido (perfil, experiencia, proyectos,
// certificaciones) vive en data/.
export const ui = {
  langLabel: { es: "Idioma", en: "Language" },
  theme: {
    toDark: { es: "Activar modo oscuro", en: "Switch to dark mode" },
    toLight: { es: "Activar modo claro", en: "Switch to light mode" },
  },
  backToTop: { es: "Volver arriba", en: "Back to top" },
  nav: {
    home: { es: "Sobre mí", en: "About" },
    experian: { es: "Experiencia", en: "Experience" },
    projects: { es: "Proyectos", en: "Projects" },
    certifications: { es: "Certificaciones", en: "Certifications" },
    contactUs: { es: "Contacto", en: "Contact" },
  },
  experience: {
    title: { es: "Experiencia laboral", en: "Work experience" },
    downloadCv: { es: "Descargar CV", en: "Download CV" },
    intro: {
      es: "Cada rol enlaza a su certificado laboral.",
      en: "Each role links to its employment certificate.",
    },
    certificate: { es: "Certificado laboral", en: "Employment certificate" },
    highlights: { es: "Logros", en: "Highlights" },
    verifyLinkedIn: {
      es: "Verificar experiencia en LinkedIn",
      en: "Verify experience on LinkedIn",
    },
  },
  projects: {
    title: { es: "Proyectos", en: "Projects" },
    intro: {
      es: "Código abierto que se puede revisar, y plataformas en las que trabajé en empresa.",
      en: "Open-source code you can review, and platforms I worked on at companies.",
    },
    openSourceTitle: { es: "Open source", en: "Open source" },
    openSourceIntro: {
      es: "Código público, con README en cada repositorio.",
      en: "Public code, with a README in each repository.",
    },
    privateTitle: { es: "Proyectos privados", en: "Private projects" },
    privateIntro: {
      es: "Desarrollados en empresa; el código no es público.",
      en: "Built at companies; the code is not public.",
    },
    privateChip: { es: "Privado", en: "Private" },
    install: { es: "Instalación", en: "Install" },
  },
  certifications: {
    title: { es: "Certificaciones", en: "Certifications" },
    intro: {
      es: "Credenciales con enlace de verificación pública o ID de credencial.",
      en: "Credentials with a public verification link or credential ID.",
    },
    issuedBy: { es: "Emitido por", en: "Issued by" },
    verify: { es: "Verificar en", en: "Verify on" },
    appliedIn: { es: "Aplicado en", en: "Applied in" },
    credentialId: { es: "ID de credencial", en: "Credential ID" },
    notes: { es: "Apuntes de estudio", en: "Study notes" },
    bannerAlt: {
      es: "Banner de Santiago Mejía, Software Engineer y Electronic Engineer (Backend, Full Stack, Security, Cloud, DevOps), con los certificados de The Linux Foundation LFEL1004 Authentication and Authorization for Web/API, LFD125 Security for Software Development Managers, LFD126 Finding and Fixing Vulnerabilities Using AI, LFD121 Developing Secure Software y SKF100 Understanding the OWASP Top 10 Security Threats.",
      en: "Banner of Santiago Mejía, Software Engineer and Electronic Engineer (Backend, Full Stack, Security, Cloud, DevOps), showing The Linux Foundation certificates LFEL1004 Authentication and Authorization for Web/API, LFD125 Security for Software Development Managers, LFD126 Finding and Fixing Vulnerabilities Using AI, LFD121 Developing Secure Software and SKF100 Understanding the OWASP Top 10 Security Threats.",
    },
  },
  contact: {
    title: { es: "Contacto", en: "Contact" },
    name: { es: "Tu nombre", en: "Your name" },
    namePlaceholder: { es: "Nombre", en: "Name" },
    email: { es: "Email", en: "Email" },
    emailPlaceholder: { es: "email", en: "email" },
    reason: { es: "Motivo del contacto", en: "Reason for contact" },
    send: { es: "Enviar", en: "Send" },
    emptyFields: {
      es: "Los campos no pueden estar vacíos.",
      en: "Fields cannot be empty.",
    },
    invalidChars: {
      es: "El texto contiene caracteres no permitidos. Por favor, corrígelos.",
      en: "The text contains characters that are not allowed. Please correct them.",
    },
    invalidEmail: {
      es: "El correo electrónico no es válido.",
      en: "The email address is not valid.",
    },
    success: {
      es: "Se ha enviado el correo exitosamente!",
      en: "Your message has been sent!",
    },
    unexpected: {
      es: "Lo sentimos, se ha producido un error inesperado.",
      en: "Sorry, an unexpected error occurred.",
    },
    sendError: {
      es: "Error inesperado, intente de nuevo más tarde.",
      en: "Unexpected error, please try again later.",
    },
  },
  footer: {
    about: { es: "Sobre mí", en: "About me" },
    contribute: { es: "Contribuir", en: "Contribute" },
  },
  toVerify: "[VERIFICAR]",
} satisfies Record<string, unknown>;

export type UiText = Localized;
