import { Card, Button, Typography, Spinner } from "@material-tailwind/react";
import { useSimpleForm } from "../hooks/useSimpleForm";
import {
  DevicePhoneMobileIcon,
  EnvelopeIcon,
  InboxArrowDownIcon,
} from "@heroicons/react/24/outline";
import { infoData } from "../data/info";
import { useLang } from "../context/langContext";
import { ui } from "../i18n/ui";
import { LangToggle } from "./LangToggle";

export function SimpleForm() {
  const { handleSubmit, isLoading } = useSimpleForm();
  const { lang } = useLang();
  const t = ui.contact;
  return (
    <Card
      color="transparent"
      shadow={false}
      className="w-full max-w-lg mx-auto p-6 bg-white rounded-xl shadow-lg space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Typography
          variant="h4"
          color="blue-gray"
          className="flex items-center gap-2 leading-none"
        >
          <InboxArrowDownIcon className="h-8 w-8 shrink-0" />
          {t.title[lang]}
        </Typography>
        <LangToggle />
      </div>
      <div className="flex flex-wrap items-center gap-2 text-blue-gray-500">
        <EnvelopeIcon className="h-5 w-5 shrink-0" />
        <Typography className="font-medium break-all">
          {infoData.email}
        </Typography>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-blue-gray-500">
        <DevicePhoneMobileIcon className="h-5 w-5 shrink-0" />
        <Typography className="font-medium break-all">
          {infoData.phone}
        </Typography>
      </div>
      <form className="" onSubmit={handleSubmit}>
        <div className="mb-1 flex flex-col gap-6">
          <Typography variant="h6" color="blue-gray">
            {t.name[lang]}
          </Typography>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 leading-tight 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            name="name"
            type="text"
            placeholder={t.namePlaceholder[lang]}
          />
          <Typography variant="h6" color="blue-gray">
            {t.email[lang]}
          </Typography>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 leading-tight 
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            name="email"
            type="email"
            placeholder={t.emailPlaceholder[lang]}
          />
          <Typography variant="h6" color="blue-gray">
            {t.reason[lang]}
          </Typography>
          <textarea
            name="description"
            placeholder={t.reason[lang]}
            className="w-full h-32 max-h-60 resize-y rounded-md p-2 border focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center">
            <Spinner color="blue-gray" className="h-8 w-8" />
          </div>
        ) : (
          <Button
            type="submit"
            className="mt-6 dark:bg-cyan-400 dark:text-[#0a0d14] dark:shadow-none"
            fullWidth
          >
            {t.send[lang]}
          </Button>
        )}
      </form>
    </Card>
  );
}
