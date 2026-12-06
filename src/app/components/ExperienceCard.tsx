import { BriefcaseIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";
import { Card, CardBody, Chip, Typography } from "@material-tailwind/react";
import { memo } from "react";
import type { Experience } from "@/app/data/info";
import type { Lang } from "@/app/i18n/types";
import { ui } from "@/app/i18n/ui";
import { ExternalLink } from "./ExternalLink";
import { VerifyMark } from "./VerifyMark";

function ExperienceCard({
  item,
  lang,
}: {
  item: Experience;
  lang: Lang;
}) {
  const t = ui.experience;
  return (
    <Card className="w-full shadow-lg">
      <CardBody className="grid gap-x-10 p-6 lg:grid-cols-[3fr_2fr]">
        <div>
          <div className="mb-3 flex items-center gap-2 text-blue-gray-500">
            <CalendarDaysIcon className="h-5 w-5 shrink-0" />
            <Typography variant="small" className="font-semibold uppercase tracking-wide">
              {item.period[lang]}
            </Typography>
          </div>
          <Typography variant="h4" color="blue-gray" className="mb-2">
            {item.company}
          </Typography>
          <Typography color="gray" className="mb-4 font-normal">
            {item.description[lang]}
          </Typography>
          <Typography
            variant="small"
            className="mb-1 font-semibold uppercase tracking-wide text-blue-gray-500"
          >
            {t.highlights[lang]}
          </Typography>
          <ul className="mb-6 list-disc space-y-1 pl-5 text-sm text-gray-700">
            {item.highlights.map((h) => (
              <li key={h.en}>{h[lang]}</li>
            ))}
          </ul>
          <div className="mb-6 flex flex-wrap gap-1">
            {item.technologies.map((tech) => (
              <Chip key={tech} variant="outlined" size="sm" value={tech} className="w-fit" />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:border-l lg:border-blue-gray-50 lg:pl-10">
          {item.roles.map((role) => (
            <div key={role.period.en} className="rounded-lg border border-blue-gray-50 p-4">
              <div className="flex items-start gap-2">
                <BriefcaseIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-gray-700" />
                <div>
                  <Typography variant="h6" color="blue-gray" className="leading-snug">
                    {role.title[lang]}
                  </Typography>
                  <Typography variant="small" className="font-normal text-gray-600">
                    {role.employer[lang]}
                  </Typography>
                  <Typography variant="small" className="font-normal text-gray-500">
                    {role.period[lang]}
                  </Typography>
                </div>
              </div>
              {role.certificateUrl ? (
                <div className="mt-3">
                  <ExternalLink href={role.certificateUrl}>
                    {t.certificate[lang]}
                  </ExternalLink>
                </div>
              ) : null}
            </div>
          ))}
          <div className="mt-auto flex flex-wrap gap-2">
            {item.links.map(({ label, url }) => (
              <ExternalLink key={url} href={url}>
                {label}
              </ExternalLink>
            ))}
          </div>
          <VerifyMark notes={item.toVerify} />
        </div>
      </CardBody>
    </Card>
  );
}

export default memo(ExperienceCard);
