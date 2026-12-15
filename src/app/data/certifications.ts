import type { Localized } from "../i18n/types";

// `toVerify`: notas para el autor sobre datos sin confirmar. Mientras exista,
// la tarjeta muestra [VERIFICAR].
export interface Certification {
  id: string;
  title: string;
  code?: string;
  issuer: string;
  platform: string;
  // Enlace público de verificación (p. ej. Credly). Si no existe, se muestra `credentialId`.
  verifyUrl?: string;
  credentialId?: string;
  date?: Localized;
  appliedIn?: { label: string; url: string };
  // Repositorio público con los apuntes de estudio del curso.
  notesUrl?: string;
  toVerify?: string[];
}

export const certifications: Certification[] = [
  {
    id: "lfs184",
    title: "Introduction to JavaScript Security",
    code: "LFS184",
    issuer: "The Linux Foundation",
    platform: "Credly",
    verifyUrl:
      "https://www.credly.com/badges/b4466096-44a5-4ea3-bf05-1e1b977ec696",
    // ID del certificado de finalización (11 dic. 2026).
    credentialId: "LF-llt093l0gv",
    date: { es: "Dic. 2026", en: "Dec 2026" },
  },
  {
    id: "lfel1004",
    title: "Authentication and Authorization for Web/API",
    code: "LFEL1004",
    issuer: "The Linux Foundation",
    platform: "Credly",
    verifyUrl:
      "https://www.credly.com/badges/92dc362b-59e0-42cd-9cda-e56f1efcdc05/public_url",
    // ID del certificado de finalización (11 dic. 2026).
    credentialId: "LF1p6dtyakwv",
    date: { es: "Dic. 2026", en: "Dec 2026" },
  },
  {
    id: "lfd125",
    title: "Security for Software Development Managers",
    code: "LFD125",
    issuer: "The Linux Foundation",
    platform: "Credly",
    verifyUrl:
      "https://www.credly.com/badges/9549bdaa-c692-4bfd-9716-fe992a4323f4/public_url",
    date: { es: "Dic. 2026", en: "Dec 2026" },
  },
  {
    id: "lfd126",
    title: "Finding and Fixing Vulnerabilities Using AI",
    code: "LFD126",
    issuer: "The Linux Foundation",
    platform: "Credly",
    verifyUrl:
      "https://www.credly.com/badges/72387539-ea6d-498e-be93-b2eca3ae5659/public_url",
    // ID del certificado de finalización (examen final 100 %).
    credentialId: "LF-4zsis38owr",
    appliedIn: {
      label: "express-validator-regex-timeout-sm",
      url: "https://github.com/Smejia11/express-validator-regex-timeout-sm",
    },
    notesUrl:
      "https://github.com/Smejia11/FINDING-AND-FIXING-VULNERABILITIES-USING-AI-LFD126-",
    date: { es: "Dic. 2026", en: "Dec 2026" },
  },
  {
    id: "lfd121",
    title: "Developing Secure Software",
    code: "LFD121",
    issuer: "The Linux Foundation",
    platform: "Credly",
    verifyUrl:
      "https://www.credly.com/badges/16304419-2905-4ae0-9e90-41a13f04fdae/public_url",
    // El README de la librería declara que sigue las prácticas de este curso.
    appliedIn: {
      label: "express-validator-regex-timeout-sm",
      url: "https://github.com/Smejia11/express-validator-regex-timeout-sm#security-practices-of-this-project",
    },
    notesUrl: "https://github.com/Smejia11/desarrollo-de-software-seguro-lfd121",
    date: { es: "Dic. 2026", en: "Dec 2026" },
  },
  {
    id: "skf100",
    title: "Understanding the OWASP® Top 10 Security Threats",
    // Código según Credly, que es lo que verifica un reclutador. La imagen del banner
    // del curso muestra "LFD122"; en textos del sitio y en el CV se usa SKF100.
    code: "SKF100",
    issuer: "The Linux Foundation",
    platform: "Credly",
    verifyUrl:
      "https://www.credly.com/badges/c30b0619-1505-4058-855f-9bcacf6e04e6/public_url",
    date: { es: "Nov. 2026", en: "Nov 2026" },
  },
  {
    id: "ai-fluency",
    title: "AI Fluency: Framework and foundations",
    issuer: "Anthropic",
    platform: "Claude Academy",
    verifyUrl:
      "https://academy.claude.com/verify/31beda3a9e91e370228f774cced4849d",
    date: { es: "Dic. 2026", en: "Dec 2026" },
  },
];
