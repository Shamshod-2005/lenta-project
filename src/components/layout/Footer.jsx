import siteConfig from "@/config/site";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Send,
  Youtube,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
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



  return (
    <div className="border-t-2">
      <div className="container mx-auto px-4 ">
        <div className="pt-15 pb-12 border-muted grid grid-cols-4 align-items-center gap-10 justify-between  ">

          <div className="flex-col gap-2 ">
            <div className="logo flex items-center gap-1 ">
              <div className="h-10 w-10 flex justify-center items-center rounded-full bg-primary text-white">
                <Rocket className="" />
              </div>
              <span className="text-2xl font-bold m-0">
                Lenta
                <span className="bg-gradient-to-r from-orange-500 to-green-500 bg-clip-text text-transparent">
                  Market
                </span>
              </span>
            </div>
            <p className="text-muted-foreground  pt-4">
              {t("Yangi avlod bozori. Sifat, ishonch va hamyonbop narxlar. O'zingiz qidirgan barcha mahsulotlarni bizning platformamizdan toping.")}
            </p>
          </div>

          <div>
            <h2 className="font-bold text-lg ">{t("Tezkor havolalar")}</h2>
            <ul className="flex flex-col gap-3 pt-6 list-disc list-inside marker:text-primary">
              <li>
                <a
                  href=""
                  className="text-sm text-muted-foreground font-semibold transition-colors hover:text-primary"
                >
                  {t("Asosiy")}
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="text-sm text-muted-foreground font-semibold transition-colors hover:text-primary"
                >
                  {t("Mahsulotlar")}
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="text-sm text-muted-foreground font-semibold transition-colors hover:text-primary"
                >
                  {t("Biz haqimizda")}
                </a>
              </li>
              <li>
                <a
                  href=""
                  className="text-sm text-muted-foreground font-semibold transition-colors hover:text-primary"
                >
                  {t("Ko'p beriladigan savollar")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-lg ">{t("Ijtimoiy tarmoqalr")}</h2>
            <div className="flex gap-5 pt-6">
              <a
                href={siteConfig.social_media.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10  bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground flex items-center justify-center rounded-full transition-colors  shadow-sm"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social_media.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10  bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground flex items-center justify-center rounded-full transition-colors  shadow-sm "
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social_media.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10  bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground flex items-center justify-center rounded-full transition-colors  shadow-sm"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a className="h-10 w-10  bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground flex items-center justify-center rounded-full transition-colors  shadow-sm">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-bold text-lg ">{t("Bog'lanish")}</h2>
            <ul className="flex flex-col gap-4 pt-6">
              <li className="flex gap-2">
                <MapPin className="text-primary w-5 h-5" />
                <p className="text-sm text-muted-foreground font-semibold transition-colors hover:text-primary">
                  {t("Toshkent shahar, Chilonzor tumani, 9-kvartal")}
                </p>
              </li>
              <li className="flex gap-2">
                <Phone className="text-primary w-5 h-5" />
                <a className="text-sm text-muted-foreground font-semibold transition-colors hover:text-primary">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="text-primary w-5 h-5" />
                <a className="text-sm text-muted-foreground font-semibold transition-colors hover:text-primary">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t-2 flex flex-col md:flex-row items-center justify-between pt-8 pb-10">
          <p className="text-muted-foreground text-sm font-semibold">
            {t("© 2026 FlyMarket. Barcha huquqlar himoyalangan.")}
          </p>
          <div className="flex gap-8">
            <a
              href="/"
              className="text-muted-foreground text-sm font-semibold transition-colors hover:text-primary"
            >
              {t("Bosh sahifa")}
            </a>
            <a
              href=""
              className="text-muted-foreground text-sm font-semibold transition-colors hover:text-primary"
            >
              {t("Yordam")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
