import hero_img from "@/assets/hero-section-img.png";
import { Trans, useTranslation } from "react-i18next";
import { Button } from "../ui/button";

const HeroSection = () => {
  const { t } = useTranslation();
  return (
    <div className="container mx-auto px-4 scroll-mt-30" id="home">
      <div className="bg-gradient-to-br from-primary/6 via-background to-background rounded-3xl shadow-lg p-15 flex justify-center items-center gap-10 border-1">
        <div className="flex flex-col items-start gap-6 z-0">
          <span className="inline-block px-4 py-1.5 border-primary/20 border rounded-full text-sm font-bold text-primary bg-primary/10 backdrop-blur-md  ">
            {t("Yangi avlod bozori")}
          </span>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-foreground drop-shadow-sm leading-normal">
            <Trans
              i18nKey="Eng yaxshi xaridlar"
              components={[<span className="text-primary" />]}
            />
          </h1>
          <p className="text-muted-foreground md:text-xl text-lg font-medium leading-relaxed max-w-xl">
            {t("Sifat, ishonch va hamyonbop narxlar. O'zingiz qidirgan barcha mahsulotlarni bizning platformamizdan toping va uyingizgacha yetkazib beramiz.")}
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="text-xl p-5">
              {t("Xaridni boshlash")}
            </Button>
            <Button size="lg" className="text-xl p-5" variant="outline">
              {t("Biz haqimizda")}
            </Button>
          </div>
        </div>

        <div>
          {/* <div className="">
          <div>

          </div>
          <div>
            <p className="">Maxsus</p>
            <span className="">Chegirmalar</span>
          </div>
        </div> */}

          <img
            src={hero_img}
            alt="Hero Section Image"
            className=" object-cover transition-transform duration-500 hover:-rotate-2 rounded-2xl shadow-lg w-2xl h-150 "
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
