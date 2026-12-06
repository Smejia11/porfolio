import type { Lang, Localized } from "../i18n/types";
import { TypeWithKey } from "../types";

const codeMatcher: TypeWithKey<Localized> = {
  ERR_NETWORK: { es: "Se rompió la red", en: "Network error" },
  ERR_TIMEOUT: { es: "Se acabó el tiempo", en: "The request timed out" },
  ERR_CANCEL: { es: "Se canceló la petición", en: "The request was cancelled" },
  ERR_UNKNOWN: { es: "Error desconocido", en: "Unknown error" },
  ERR_500: {
    es: "Lo siento tuvimos un problema en el servidor.",
    en: "Sorry, we had a problem on the server.",
  },
  ERR_400: { es: "Error 400", en: "Error 400" },
  ERR_401: { es: "Error 401", en: "Error 401" },
  ERR_403: { es: "Error 403", en: "Error 403" },
  ERR_404: { es: "Error 404", en: "Error 404" },
  ERR_429: {
    es: "Demasiadas solicitudes. Por favor, inténtelo de nuevo más tarde.",
    en: "Too many requests. Please try again later.",
  },
  ERR_BAD_REQUEST: {
    es: "Usuario no existe en la base de datos",
    en: "User does not exist in the database",
  },
};

export const getValidationError = (errorCode: any, lang: Lang = "es") =>
  codeMatcher[errorCode]?.[lang];
