import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const FAQ = () => {





  return (
    <div className="border-t-2 mt-20 pt-20 bg-muted/30 pb-20 scroll-mt-15 " id="faq">
      <section className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6 max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-black text-foreground mb-4">
            Ko'p so'raladigan savollar
          </h1>
          <p className="text-muted-foreground text-lg">
            O'zingizni qiziqtiradigan savollarga javob toping.
          </p>

          <div>
            <Accordion
              type="single"
              collapsible
              defaultValue="shipping"
              className="w-full "
            >
              <AccordionItem
                value="product"
                className="bg-primary/1 rounded-2xl mb-4 p-40 py-2 shadow-sm border"
              >
                <AccordionTrigger className="text-lg font-medium text-foreground flex justify-between items-center">
                  Buyurtmalar bir necha kunda yetkazib beriladi
                </AccordionTrigger>
                <AccordionContent>
                  Buyurtmalar odatda tasdiqlanganidan so'ng 1-3 ish kuni ichida
                  manzilga yetkazib beriladi. Viloyatlar bo'ylab yetkazib berish
                  muddati 2-5 kungacha cho'zilishi mumkin.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                className="bg-primary/1 rounded-2xl mb-4 p-40 py-2 shadow-sm border"
                value="returns"
              >
                <AccordionTrigger className="text-lg font-medium text-foreground flex justify-between items-center">
                  To'lovni qanday amalga oshirishim mumkin?
                </AccordionTrigger>
                <AccordionContent>
                  Biz Click, Payme ilovalari orqali onlayn to'lovlarni hamda
                  naqd pul ko'rinishida yetkazib berilganda to'lashni qabul
                  qilamiz.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                className="bg-primary/1 rounded-2xl mb-4 p-40 py-2 shadow-sm border"
                value="support"
              >
                <AccordionTrigger className="text-lg font-medium text-foreground flex justify-between items-center">
                  Mahsulotni qaytarish yo'riqnomasi qanday?
                </AccordionTrigger>
                <AccordionContent>
                  Xarid qilingan mahsulot o'z sifatini va qadog'ini yo'qotmagan
                  holatda 10 kun ichida qaytarilishi yoki almashtirilishi
                  mumkin.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem
                 className="bg-primary/1 rounded-2xl mb-4 p-40 py-2 shadow-sm border"
                value="account"
              >
                <AccordionTrigger className="text-lg font-medium text-foreground flex justify-between items-center">
                  Xarid uchun ro'yxatdan o'tish majburiymi?
                </AccordionTrigger>
                <AccordionContent>
                  Ha, mahsulotlarni harid qilish, sharh yozish va buyurtmalar
                  tarixini kuzatib borish uchun ro'yxatdan o'tishingiz talab
                  etiladi.
                </AccordionContent>
              </AccordionItem>

            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
