import { AcademicCapIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import CertificationCard from "../components/achievements/CertificationCard";
import { SectionHeading } from "../components/achievements/SectionHeading";
import { useAchievementsLang } from "../context/achievementsLangContext";
import { achievementsCopy, certifications } from "../data/achievements";

function SectionCertifications() {
  const { lang } = useAchievementsLang();

  return (
    <section
      id="certificaciones"
      lang={lang}
      className="min-h-screen max-w-full flex flex-col items-center justify-center p-4"
      data-aos="fade-up"
      data-aos-duration="1500"
    >
      <SectionHeading
        icon={AcademicCapIcon}
        title={achievementsCopy.certificationsTitle[lang]}
        intro={achievementsCopy.certificationsIntro[lang]}
      />
      <div className="w-full max-w-screen-xl overflow-hidden rounded-xl shadow-lg">
        <Image
          src="/banner-certificaciones.webp"
          alt={achievementsCopy.bannerAlt[lang]}
          width={1600}
          height={533}
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="h-auto w-full"
        />
      </div>
      <div className="mt-8 grid w-full max-w-screen-xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certification) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
            lang={lang}
          />
        ))}
      </div>
    </section>
  );
}

export default SectionCertifications;
