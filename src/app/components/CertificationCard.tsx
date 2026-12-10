import { ShieldCheckIcon } from "@heroicons/react/24/outline";
import { Card, CardBody, Chip, Typography } from "@material-tailwind/react";
import { memo } from "react";
import type { Certification } from "@/app/data/certifications";
import type { Lang } from "@/app/i18n/types";
import { ui } from "@/app/i18n/ui";
import { ExternalLink } from "./ExternalLink";
import { VerifyMark } from "./VerifyMark";

function CertificationCard({
  certification,
  lang,
}: {
  certification: Certification;
  lang: Lang;
}) {
  const {
    title,
    code,
    issuer,
    platform,
    verifyUrl,
    credentialId,
    date,
    appliedIn,
    notesUrl,
    toVerify,
  } = certification;
  return (
    <Card className="w-full shadow-lg">
      <CardBody className="flex h-full flex-col p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <ShieldCheckIcon className="h-8 w-8 shrink-0 text-blue-gray-700" />
          {code ? <Chip color="blue" value={code} size="sm" /> : null}
        </div>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          {title}
        </Typography>
        <Typography variant="small" className="font-normal text-gray-700">
          {ui.certifications.issuedBy[lang]} <strong>{issuer}</strong>
          {date ? ` · ${date[lang]}` : null}
        </Typography>
        {appliedIn ? (
          <Typography variant="small" className="mt-2 font-normal text-gray-600">
            {ui.certifications.appliedIn[lang]}:{" "}
            <a
              href={appliedIn.url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-blue-gray-800 underline underline-offset-4 hover:text-blue-gray-900"
            >
              {appliedIn.label}
            </a>
          </Typography>
        ) : null}
        {credentialId ? (
          <Typography variant="small" className="mt-2 font-normal text-gray-600">
            {ui.certifications.credentialId[lang]}:{" "}
            <span className="font-mono text-xs text-blue-gray-800">{credentialId}</span>
          </Typography>
        ) : null}
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {verifyUrl ? (
            <ExternalLink href={verifyUrl}>
              {ui.certifications.verify[lang]} {platform}
            </ExternalLink>
          ) : null}
          {notesUrl ? (
            <ExternalLink href={notesUrl}>{ui.certifications.notes[lang]}</ExternalLink>
          ) : null}
        </div>
        <VerifyMark notes={toVerify} />
      </CardBody>
    </Card>
  );
}

export default memo(CertificationCard);
