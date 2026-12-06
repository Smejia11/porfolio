import {
  CommandLineIcon,
  LockClosedIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import ProjectCard from "../components/ProjectCard";
import { SectionHeading, SubsectionHeading } from "../components/SectionHeading";
import { useLang } from "../context/langContext";
import { openSourceProjects, privateProjects } from "../data/projects";
import { useSectionContext } from "../hooks/useSectionContext";
import { ui } from "../i18n/ui";

function SectionProjects() {
  const { projectsRef } = useSectionContext();
  const { lang } = useLang();
  const t = ui.projects;

  return (
    <section
      ref={projectsRef}
      className="min-h-screen max-w-full flex flex-col items-center p-4"
      data-aos="fade-up"
      data-aos-duration="1500"
    >
      <SectionHeading
        icon={SparklesIcon}
        title={t.title[lang]}
        intro={t.intro[lang]}
      />

      <SubsectionHeading
        icon={CommandLineIcon}
        title={t.openSourceTitle[lang]}
        intro={t.openSourceIntro[lang]}
      />
      <div className="grid w-full max-w-screen-xl grid-cols-1 gap-6 lg:grid-cols-2">
        {openSourceProjects.map((project) => (
          <ProjectCard key={project.id} project={project} lang={lang} />
        ))}
      </div>

      <div className="mt-16" />
      <SubsectionHeading
        icon={LockClosedIcon}
        title={t.privateTitle[lang]}
        intro={t.privateIntro[lang]}
      />
      <div className="grid w-full max-w-screen-xl grid-cols-1 gap-6 lg:grid-cols-2">
        {privateProjects.map((project) => (
          <ProjectCard key={project.id} project={project} lang={lang} />
        ))}
      </div>
    </section>
  );
}

export default SectionProjects;
