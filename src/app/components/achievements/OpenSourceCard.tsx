import { CodeBracketIcon } from "@heroicons/react/24/outline";
import { Card, CardBody, Chip, Typography } from "@material-tailwind/react";
import { memo } from "react";
import {
  achievementsCopy,
  type Lang,
  type OpenSourceProject,
} from "@/app/data/achievements";
import { ExternalLink } from "./ExternalLink";
import { VerifyMark } from "./VerifyMark";

function OpenSourceCard({
  project,
  lang,
}: {
  project: OpenSourceProject;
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
    featured,
    toVerify,
  } = project;

  const details = (
    <>
      {install ? (
        <div className="mb-6">
          <Typography
            variant="small"
            className="mb-1 font-semibold uppercase tracking-wide text-blue-gray-500"
          >
            {achievementsCopy.install[lang]}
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
              <CodeBracketIcon className="h-6 w-6 shrink-0 text-blue-gray-700" />
              <Typography variant="h6" color="gray" className="uppercase">
                {kicker[lang]}
              </Typography>
            </span>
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

          <ul className="mb-6 list-disc space-y-1 pl-5 text-sm text-gray-700">
            {highlights.map((item) => (
              <li key={item.en}>{item[lang]}</li>
            ))}
          </ul>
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

export default memo(OpenSourceCard);
