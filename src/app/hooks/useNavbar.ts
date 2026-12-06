import { useEffect, useState } from "react";
import { useLang } from "../context/langContext";
import { ui } from "../i18n/ui";

export type NavItem = {
  ref: string;
  value: string;
};

export const useNavbar = () => {
  const [openNav, setOpenNav] = useState<boolean>(false);
  const { lang } = useLang();

  const handleWindowResize = () =>
    window.innerWidth >= 960 && setOpenNav(false);

  useEffect(() => {
    window.addEventListener("resize", handleWindowResize);
    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);
  const listNav: Array<NavItem> = [
    { ref: "home", value: ui.nav.home[lang] },
    { ref: "experian", value: ui.nav.experian[lang] },
    { ref: "projects", value: ui.nav.projects[lang] },
    { ref: "certifications", value: ui.nav.certifications[lang] },
    { ref: "contactUs", value: ui.nav.contactUs[lang] },
  ];

  return { openNav, setOpenNav, listNav };
};
