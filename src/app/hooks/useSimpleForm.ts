import { useState } from "react";
import { SnackbarUtilities } from "../utils/snackbarManager";
import { sendEmail } from "../services/sendEmail";
import { useLang } from "../context/langContext";
import { ui } from "../i18n/ui";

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
      const regex = /^[a-zA-Z0-9\s\.,'"!?]+$/i;

      if (!regex.test(dataEmail.name) || !regex.test(dataEmail.description)) {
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
