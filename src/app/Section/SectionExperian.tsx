import {
  CheckBadgeIcon,
  DocumentIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";
import { ButtonGradient } from "../components/Button";
import { SectionHeading } from "../components/SectionHeading";
import ExperienceCard from "../components/ExperienceCard";
import { useLang } from "../context/langContext";
import { experience, infoData } from "../data/info";
import { useSectionContext } from "../hooks/useSectionContext";
import { ui } from "../i18n/ui";

function SectionExperian() {
  const { experianRef } = useSectionContext();
  const { lang } = useLang();
  const t = ui.experience;
  return (
    <section
      className="min-h-screen max-w-full flex flex-col justify-center items-center p-4"
      data-aos="fade-down"
      data-aos-duration="3000"
      ref={experianRef}
    >
      <SectionHeading
        icon={RocketLaunchIcon}
        title={t.title[lang]}
        intro={t.intro[lang]}
      />
      <ol className="flex w-full max-w-screen-xl flex-col gap-8">
        {experience.map((exp) => (
          <li key={exp.id} className="relative md:pl-10">
            <span
              aria-hidden
              className="absolute left-3 top-0 hidden h-full w-px bg-blue-gray-100 md:block"
            />
            <span
              aria-hidden
              className="absolute left-[7px] top-8 hidden h-3.5 w-3.5 rounded-full border-2 border-white bg-blue-gray-900 shadow md:block dark:border-[#0a0d14] dark:bg-cyan-400"
            />
            <ExperienceCard item={exp} lang={lang} />
          </li>
        ))}
      </ol>
      <div className="mt-20 flex flex-wrap items-center justify-center gap-4">
        <a href={infoData.cv} download target="_blank" rel="noreferrer">
          <ButtonGradient>
            <DocumentIcon className="h-5 w-5 mr-2" />
            <span className="w-full h-full">{t.downloadCv[lang]}</span>
          </ButtonGradient>
        </a>
        <a
          href={infoData.linkedIn}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-gray-700 underline underline-offset-4 transition-colors hover:text-blue-gray-900"
        >
          <CheckBadgeIcon className="h-5 w-5 shrink-0" />
          {t.verifyLinkedIn[lang]}
        </a>
      </div>
    </section>
  );
}

export default SectionExperian;
