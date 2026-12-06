import { AcademicCapIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import CertificationCard from "../components/CertificationCard";
import { SectionHeading } from "../components/SectionHeading";
import { useLang } from "../context/langContext";
import { certifications } from "../data/certifications";
import { useSectionContext } from "../hooks/useSectionContext";
import { ui } from "../i18n/ui";

function SectionCertifications() {
  const { certificationsRef } = useSectionContext();
  const { lang } = useLang();
  const t = ui.certifications;

  return (
    <section
      ref={certificationsRef}
      className="min-h-screen max-w-full flex flex-col items-center justify-center p-4"
      data-aos="fade-up"
      data-aos-duration="1500"
    >
      <SectionHeading
        icon={AcademicCapIcon}
        title={t.title[lang]}
        intro={t.intro[lang]}
      />
      <div className="w-full max-w-screen-xl overflow-hidden rounded-xl shadow-lg">
        <Image
          src="/banner-certificaciones.webp"
          alt={t.bannerAlt[lang]}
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
