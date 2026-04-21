"use client";

import { useState } from "react";

const content = {
  ru: {
    navCatalog: "Каталог",
    navAbout: "О нас",
    navContacts: "Контакты",
    heroBadge: "Цветочная мастерская",
    heroTitle: "Элегантные цветы для особенных моментов",
    heroText:
      "Авторские букеты, мягкая эстетика и быстрая доставка. Красиво на телефоне и на компьютере.",
    heroBtn1: "Смотреть коллекцию",
    heroBtn2: "Связаться",
    catalogTitle: "Популярные букеты",
    aboutTitle: "Мы создаём букеты с мягким премиальным характером",
    aboutText:
      "Делаем современный цветочный сайт с чистой эстетикой, адаптивной вёрсткой и понятной подачей.",
    contactsTitle: "Свяжитесь с нами",
    contactsText: "Поможем подобрать букет и оформить заказ.",
    phone: "Телефон",
    instagram: "Instagram",
    hours: "График",
    bouquet: "Букет дня",
    from: "от 49 €",
    products: [
      { title: "Розовая нежность", price: "39 €" },
      { title: "Белые розы", price: "45 €" },
      { title: "Пионовое облако", price: "59 €" },
    ],
    order: "Заказать",
  },
  en: {
    navCatalog: "Catalog",
    navAbout: "About",
    navContacts: "Contacts",
    heroBadge: "Floral atelier",
    heroTitle: "Elegant flowers for meaningful moments",
    heroText:
      "Signature bouquets, soft aesthetics and fast delivery. Beautiful on mobile and desktop.",
    heroBtn1: "Explore collection",
    heroBtn2: "Contact us",
    catalogTitle: "Popular bouquets",
    aboutTitle: "We create bouquets with a soft premium feel",
    aboutText:
      "A modern flower website with clean aesthetics, responsive layout and elegant presentation.",
    contactsTitle: "Contact us",
    contactsText: "We will help you choose a bouquet and place an order.",
    phone: "Phone",
    instagram: "Instagram",
    hours: "Working hours",
    bouquet: "Bouquet of the day",
    from: "from 49 €",
    products: [
      { title: "Pink Tenderness", price: "39 €" },
      { title: "White Roses", price: "45 €" },
      { title: "Peony Cloud", price: "59 €" },
    ],
    order: "Order now",
  },
  de: {
    navCatalog: "Katalog",
    navAbout: "Über uns",
    navContacts: "Kontakte",
    heroBadge: "Blumenatelier",
    heroTitle: "Elegante Blumen für besondere Momente",
    heroText:
      "Exklusive Blumensträuße, sanfte Ästhetik und schnelle Lieferung. Schön auf Handy und Desktop.",
    heroBtn1: "Kollektion ansehen",
    heroBtn2: "Kontakt",
    catalogTitle: "Beliebte Sträuße",
    aboutTitle: "Wir gestalten Blumensträuße mit sanftem Premium-Charakter",
    aboutText:
      "Eine moderne Blumen-Website mit klarer Ästhetik, responsivem Layout und schöner Präsentation.",
    contactsTitle: "Kontaktieren Sie uns",
    contactsText: "Wir helfen Ihnen bei der Auswahl und Bestellung.",
    phone: "Telefon",
    instagram: "Instagram",
    hours: "Öffnungszeiten",
    bouquet: "Bouquet des Tages",
    from: "ab 49 €",
    products: [
      { title: "Zarte Rose", price: "39 €" },
      { title: "Weiße Rosen", price: "45 €" },
      { title: "Pfingstrosen Wolke", price: "59 €" },
    ],
    order: "Bestellen",
  },
};

export default function Home() {
  const [lang, setLang] = useState<"ru" | "en" | "de">("ru");
  const t = content[lang];

  return (
    <main className="min-h-screen bg-[#fbf7f4] text-[#241f20]">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <div className="text-lg font-medium">Flower Atelier</div>

          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#catalog">{t.navCatalog}</a>
            <a href="#about">{t.navAbout}</a>
            <a href="#contacts">{t.navContacts}</a>
          </nav>

          <div className="flex items-center gap-2 rounded-full border border-[#ddd1d1] bg-white p-1 text-sm">
            <button
              onClick={() => setLang("ru")}
              className={`rounded-full px-3 py-1 ${
                lang === "ru" ? "bg-[#241f20] text-white" : "text-[#5f5657]"
              }`}
            >
              RU
            </button>
            <button
              onClick={() => setLang("en")}
              className={`rounded-full px-3 py-1 ${
                lang === "en" ? "bg-[#241f20] text-white" : "text-[#5f5657]"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("de")}
              className={`rounded-full px-3 py-1 ${
                lang === "de" ? "bg-[#241f20] text-white" : "text-[#5f5657]"
              }`}
            >
              DE
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1494336934272-f0c73db12f89?auto=format&fit=crop&w=1200&q=80"
            alt=""
            className="absolute right-0 top-0 h-[50%] w-[50%] object-cover opacity-50 blur-none"
          />
        </div>
          <img
          src="https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1200&q=80"
          alt=""
          className="absolute left-0 bottom-0 h-[45%] w-[45%] object-cover opacity-10 blur-3xl"
        />
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-[-80px] top-[40px] h-72 w-72 rounded-full bg-[#ead7d7]/60 blur-3xl" />
          <div className="absolute right-[-60px] top-[140px] h-80 w-80 rounded-full bg-[#e7d9cf]/60 blur-3xl" />
          <div className="absolute bottom-[-40px] left-1/3 h-64 w-64 rounded-full bg-[#efe5de]/70 blur-3xl" />
        </div>

        <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8f6f73]">
              {t.heroBadge}
            </p>

            <h1 className="mt-5 text-4xl font-medium leading-tight sm:text-5xl lg:text-7xl">
              {t.heroTitle}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#665b5d] sm:text-lg">
              {t.heroText}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#catalog"
                className="inline-flex items-center justify-center rounded-full bg-[#2a2324] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
              >
                {t.heroBtn1}
              </a>

              <a
                href="#contacts"
                className="inline-flex items-center justify-center rounded-full border border-[#d9caca] bg-white/80 px-6 py-3 text-sm font-medium text-[#2a2324] backdrop-blur transition hover:bg-white"
              >
                {t.heroBtn2}
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[32px] bg-white p-3 shadow-[0_20px_60px_rgba(45,35,36,0.10)] sm:p-4">
              <img
                src="https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1400&q=80"
                alt="Bouquet"
                className="h-[380px] w-full rounded-[24px] object-cover sm:h-[520px] lg:h-[700px]"
              />
            </div>

            <div className="absolute bottom-6 left-6 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8f6f73]">
                {t.bouquet}
              </p>
              <p className="mt-1 text-lg font-medium">Bloom No. 01</p>
              <p className="text-sm text-[#8f6f73]">{t.from}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <h2 className="mb-8 text-3xl font-medium sm:text-4xl">{t.catalogTitle}</h2>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {t.products.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-[28px] bg-white shadow-[0_10px_40px_rgba(40,30,30,0.06)]"
            >
              <img
                src="https://images.unsplash.com/photo-1494336934272-f0c73db12f89?auto=format&fit=crop&w=1200&q=80"
                alt={item.title}
                className="h-72 w-full object-cover"
              />

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-medium">{item.title}</h3>
                  <span className="text-sm text-[#8f6f73]">{item.price}</span>
                </div>

                <button className="mt-5 w-full rounded-full border border-[#d7c7c9] px-4 py-3 text-sm font-medium text-[#2a2324] transition hover:bg-[#2a2324] hover:text-white">
                  {t.order}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="rounded-[32px] bg-[#efe4df] p-8 sm:p-10">
          <h2 className="text-3xl font-medium leading-tight sm:text-4xl">
            {t.aboutTitle}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#5f5657]">
            {t.aboutText}
          </p>
        </div>
      </section>

      <section id="contacts" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="rounded-[36px] bg-[#241f20] px-6 py-10 text-white sm:px-8 sm:py-12 lg:px-12">
          <h2 className="text-3xl font-medium sm:text-4xl">{t.contactsTitle}</h2>
          <p className="mt-4 max-w-xl text-white/70">{t.contactsText}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-white/60">{t.phone}</p>
              <p className="mt-2 text-lg font-medium">+49 000 000 00 00</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-white/60">{t.instagram}</p>
              <p className="mt-2 text-lg font-medium">@yourflowershop</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-white/60">{t.hours}</p>
              <p className="mt-2 text-lg font-medium">09:00 – 21:00</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}