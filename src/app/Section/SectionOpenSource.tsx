import { CommandLineIcon } from "@heroicons/react/24/outline";
import OpenSourceCard from "../components/achievements/OpenSourceCard";
import { SectionHeading } from "../components/achievements/SectionHeading";
import { useAchievementsLang } from "../context/achievementsLangContext";
import { achievementsCopy, openSourceProjects } from "../data/achievements";
import { useSectionContext } from "../hooks/useSectionContext";

function SectionOpenSource() {
  const { openSourceRef } = useSectionContext();
  const { lang } = useAchievementsLang();

  return (
    <section
      ref={openSourceRef}
      lang={lang}
      className="min-h-screen max-w-full flex flex-col items-center justify-center p-4"
      data-aos="fade-up"
      data-aos-duration="1500"
    >
      <SectionHeading
        icon={CommandLineIcon}
        title={achievementsCopy.openSourceTitle[lang]}
        intro={achievementsCopy.openSourceIntro[lang]}
      />
      <div className="grid w-full max-w-screen-xl grid-cols-1 gap-6 lg:grid-cols-3">
        {openSourceProjects.map((project) => (
          <OpenSourceCard key={project.id} project={project} lang={lang} />
        ))}
      </div>
    </section>
  );
}

export default SectionOpenSource;
