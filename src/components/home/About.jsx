import React from "react";
import img_about from "@/assets/about_img.png";

const About = () => {
  return (
    <div className="border-t-2 mt-20 pt-20 scroll-mt-15 " id="about">
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-12 items-center max-w-6xl mx-auto px-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground drop-shadow-sm leading-normal mb-6">
              Biz haqimizda
            </h2>
            <div className="h-1.5 w-20 bg-primary rounded-full mb-6"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              LentaMarket - bu eng sifatli mahsulotlarni sizning ostonangizgacha
              yetkazib beruvchi zamonaviy onlayn do'kon. Bizning asosiy
              maqsadimiz mijozlarimizga hamyonbop narxlarda yuqori sifatli
              tovarlarni taqdim etish va ularning vaqtini tejashdir. Biz faqat
              ishonchli yetkazib beruvchilar bilan ishlaymiz va xaridlaringiz
              xavfsizligini 100% kafolatlaymiz.
            </p>

            <ul className="space-y-3 mt-6">
              <li className="flex items-center gap-3 text-foreground font-medium">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  ✓
                </div>
                10000+ xursand mijozlar
              </li>
              <li className="flex items-center gap-3 text-foreground font-medium">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  ✓
                </div>
                Tezkor yetkazib berish xizmati
              </li>
              <li className="flex items-center gap-3 text-foreground font-medium">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  ✓
                </div>
                24/7 mijozlarni qo'llab quvvatlash
              </li>
            </ul>
          </div>

          <div className="relative w-fit">
            <img
              src={img_about}
              alt="About Us"
              className=" w-150 rounded-xl shadow-lg"
            />
            <div className="mt-6 border p-5 rounded-xl  w-110 absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-background/90 backdrop-blur-md shadow-xl">
              <div className="flex flex-col items-center">
                <h3 className="text-xl font-bold text-foreground">
                  Sifat va Ishonch
                </h3>
                <p className="text-muted-foreground">
                  2024-yildan beri xizmatingizdamiz
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
