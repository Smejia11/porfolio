import { getValidationError } from "@/app/utils/getValidationError";
import { SnackbarUtilities } from "@/app/utils/snackbarManager";
import type { Lang } from "@/app/i18n/types";
import { ui } from "@/app/i18n/ui";

type EmailData = {
  [k: string]: FormDataEntryValue;
};

export const sendEmail = async (dataEmail: EmailData, lang: Lang = "es") => {
  try {
    const endpoint = "/api/send";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataEmail),
    };
    const response = await fetch(endpoint, options);
    if (!response.ok) {
      // Handle non-successful HTTP responses (e.g., 4xx or 5xx errors)
      if (response.status === 400) {
        const errorResponse = await response.json();
        if (errorResponse.isInvalidEmail) {
          // El servidor responde en español; en inglés se usa un mensaje propio.
          SnackbarUtilities.error(
            lang === "es"
              ? errorResponse.message
              : ui.contact.invalidEmail[lang]
          );
          return;
        }
      }
      const errorCode = `ERR_${response.status}`;
      const errorMessage = response.statusText;
      SnackbarUtilities.error(getValidationError(errorCode ?? errorMessage, lang));
      return;
    }
    await response.json();
    SnackbarUtilities.success(ui.contact.success[lang]);
  } catch {
    SnackbarUtilities.error(ui.contact.sendError[lang]);
  }
};
