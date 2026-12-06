import { useState } from "react";
import { SnackbarUtilities } from "../utils/snackbarManager";
import { sendEmail } from "../services/sendEmail";
import { useLang } from "../context/langContext";
import { ui } from "../i18n/ui";

// Letras de cualquier idioma (tildes, ñ, ü), con sus marcas diacríticas.
// Nombre: letras, espacios, apóstrofo, punto y guion.
const NAME_REGEX = new RegExp("^[\\p{L}\\p{M}][\\p{L}\\p{M}\\s'.-]*$", "u");
// Mensaje: además números y puntuación habitual en español (¿ ¡ : ; ( ) @ …).
// Siguen fuera los caracteres de marcado: < > { } [ ] \ = `
const MESSAGE_REGEX = new RegExp(
  "^[\\p{L}\\p{M}\\p{N}\\s.,;:'\"!¡?¿()@%+\\-/#$*_&]+$",
  "u"
);

// RegExp con flag "u" vía constructor: el tsconfig apunta a ES5.
export const useSimpleForm = () => {
  const [isLoading, setLoading] = useState(false);
  const { lang } = useLang();
  const t = ui.contact;
  const handleSubmit = async (e: { preventDefault: () => void }) => {
    try {
      setLoading(true);
      e.preventDefault();
      // @ts-ignore
      const dataEmail: DataEmailSend = Object.fromEntries(
        // @ts-ignore
        new window.FormData(event.target)
      );
      if (
        dataEmail.email.trim() === "" ||
        dataEmail.name.trim() === "" ||
        dataEmail.description.trim() === ""
      ) {
        SnackbarUtilities.warning(t.emptyFields[lang]);
        return;
      }
      if (
        !NAME_REGEX.test(dataEmail.name.trim()) ||
        !MESSAGE_REGEX.test(dataEmail.description.trim())
      ) {
        SnackbarUtilities.error(t.invalidChars[lang]);
        return;
      }
      await sendEmail(dataEmail, lang);
    } catch {
      SnackbarUtilities.error(t.unexpected[lang]);
    } finally {
      setLoading(false);
    }
  };
  return { handleSubmit, isLoading };
};
