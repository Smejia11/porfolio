import { CodeBracketIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { Card, CardBody, Chip, Typography } from "@material-tailwind/react";
import { memo } from "react";
import type { Project } from "@/app/data/projects";
import type { Lang } from "@/app/i18n/types";
import { ui } from "@/app/i18n/ui";
import { ExternalLink } from "./ExternalLink";
import { VerifyMark } from "./VerifyMark";

function ProjectCard({
  project,
  lang,
}: {
  project: Project;
  lang: Lang;
}) {
  const {
    title,
    kicker,
    summary,
    highlights,
    install,
    meta,
    technologies,
    links,
    badges,
    featured,
    isPrivate,
    toVerify,
  } = project;
  const KickerIcon = isPrivate ? LockClosedIcon : CodeBracketIcon;

  const details = (
    <>
      {install ? (
        <div className="mb-6">
          <Typography
            variant="small"
            className="mb-1 font-semibold uppercase tracking-wide text-blue-gray-500"
          >
            {ui.projects.install[lang]}
          </Typography>
          <pre className="overflow-x-auto rounded-lg bg-[#0b1a33] px-4 py-3 text-sm text-cyan-200">
            <code>{install}</code>
          </pre>
        </div>
      ) : null}

      <div className="mb-6 flex flex-wrap gap-1">
        {technologies.map((tech) => (
          <Chip
            key={tech}
            variant="outlined"
            className="w-fit"
            value={tech}
            size="sm"
          />
        ))}
      </div>

      {badges?.length ? (
        <div className="mb-4 flex flex-wrap gap-2">
          {badges.map(({ src, href, alt }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element -- insignia SVG externa que se actualiza sola */}
              <img src={src} alt={alt} height={20} className="h-5 w-auto" loading="lazy" />
            </a>
          ))}
        </div>
      ) : null}

      <div className="mt-auto flex flex-wrap gap-2">
        {links.map(({ label, url }) => (
          <ExternalLink key={url} href={url}>
            {label[lang]}
          </ExternalLink>
        ))}
      </div>
      <VerifyMark notes={toVerify} />
    </>
  );

  return (
    <Card className={`w-full shadow-lg ${featured ? "lg:col-span-2" : ""}`}>
      <CardBody
        className={`h-full p-6 ${
          featured ? "grid gap-x-10 lg:grid-cols-[3fr_2fr]" : "flex flex-col"
        }`}
      >
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-2">
              <KickerIcon className="h-6 w-6 shrink-0 text-blue-gray-700" />
              <Typography variant="h6" color="gray" className="uppercase">
                {kicker[lang]}
              </Typography>
            </span>
            {isPrivate ? (
              <Chip color="red" size="sm" value={ui.projects.privateChip[lang]} />
            ) : null}
            {meta?.map((item) => (
              <Chip key={item} variant="outlined" size="sm" value={item} />
            ))}
          </div>
          <Typography
            variant="h4"
            color="blue-gray"
            className="mb-3 break-words font-mono text-xl sm:text-2xl"
          >
            {title}
          </Typography>
          <Typography color="gray" className="mb-4 font-normal">
            {summary[lang]}
          </Typography>

          {highlights?.length ? (
            <ul className="mb-6 list-disc space-y-1 pl-5 text-sm text-gray-700">
              {highlights.map((item) => (
                <li key={item.en}>{item[lang]}</li>
              ))}
            </ul>
          ) : null}
        </div>
        {featured ? (
          <div className="flex flex-col lg:border-l lg:border-blue-gray-50 lg:pl-10 lg:pt-10">
            {details}
          </div>
        ) : (
          details
        )}
      </CardBody>
    </Card>
  );
}

export default memo(ProjectCard);
