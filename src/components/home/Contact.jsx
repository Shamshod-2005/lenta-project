import { Button } from "../ui/button";

const Contact = () => {
  return (
    <div className="border-t-2 pt-20 scroll-mt-15 " id="contact">
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-12 items-center max-w-6xl mx-auto px-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground drop-shadow-sm leading-normal mb-6">
              Biz bilan bog'laning
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Taklif va shikoyatlaringiz bormi? Yoki yordam kerakmi? Bizga
              yozing, tez orada siz bilan bog'lanamiz.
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

          <div className="border rounded-xl p-10 shadow-lg bg-card">
            <div>
              <form action="">
                <div className="pb-5">
                  <label htmlFor="name" className="text-sm font-bold">
                    Ismingiz
                  </label>
                  <input
                    placeholder="Shamshod Abduqayumov"
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 text-sm shadow-sm border rounded-xl mt-1"
                  />
                </div>

                <div className="pb-5">
                  <label htmlFor="phone" className="text-sm font-bold">
                    Telefon/Email
                  </label>
                  <input
                    placeholder="+998 94 011 52 44"
                    type="text"
                    id="phone"
                    className="w-full px-4 py-3 text-sm shadow-sm border rounded-xl mt-1"
                  />
                </div>

                <div className="pb-5">
                  <label htmlFor="message" className="text-sm font-bold">
                    Xabar
                  </label>
                  <textarea
                    placeholder="Xabaringizni bu yerga yozing..."
                    id="message"
                    className="w-full px-4 py-3 text-sm border rounded-xl mt-1 h-32"
                  ></textarea>
                </div>

                <div>
                  <Button
                    className="w-full rounded-xl font-bold text-primary-foreground hover:bg-primary/90"
                    type="submit"
                    size="lg"
                  >
                    Xabarni Yuborish
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
