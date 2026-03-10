import { Rocket } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import Language from "../common/LanguageSwitcher";
import ThemeSwitcher from "../common/ThemeSwitcher";
import { Button } from "../ui/button";

const Header = () => {
  const location = useLocation();

  const { t } = useTranslation();

  const [active, setActive] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      setActive(window.location.hash);
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const links = [
    { name: t("Bosh sahifa"), path: "/#home" },
    { name: t("Mahsulotlaar"), path: "/#products" },
    { name: t("Biz haqimizda"), path: "/#about" },
    { name: t("FAQ"), path: "/#faq" },
    { name: t("Aloqa"), path: "/#contact" },
  ];

  return (
    <div className="border-b-2 sticky top-0 z-50">
      <div className="flex justify-between pt-2 pb-4 bg-background/70 backdrop-blur-sm container mx-auto px-4">
        <div className="logo flex items-center gap-1">
          <div className="h-10 w-10 flex justify-center items-center rounded-full bg-primary text-white">
            <Rocket />
          </div>

          <span className="text-2xl font-bold">
            Lenta
            <span className="bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
              Market
            </span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={() => setActive(link.path)}
              className={`relative text-sm font-semibold transition-colors 
                ${active === link.path
                  ? "text-primary after:absolute after:left-0 after:-bottom-6.5 after:h-[2px] after:w-full after:bg-primary"
                  : "text-muted-foreground hover:text-primary"
                }
              `}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Language />
          <ThemeSwitcher />
          <Button variant="ghost">{t("Kirish")}</Button>
          <Button>{t("Ro'yxatdan o'tish")}</Button>
        </div>
      </div>
    </div>
  );
};

export default Header;
