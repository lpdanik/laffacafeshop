import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Phone, Star, Truck, UtensilsCrossed } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import terrace from "@/assets/terrace.jpg";
import { Reveal } from "@/components/Reveal";
import { dishes } from "@/data/menu";
import { ADDRESS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Laffa — ресторан в Алматы 24/7 | шашлык, лагман, плов" },
      {
        name: "description",
        content:
          "Ресторан Laffa на Карасай батыра 191а: восточная кухня, гриль и современные блюда. Круглосуточно, доставка и навынос. Рейтинг 4.3 из 5.",
      },
      { property: "og:title", content: "Laffa — уютный ресторан в Алматы, открыт 24/7" },
      {
        property: "og:description",
        content: "Шашлык, лагман, плов, стейки и рамен. Бронь столика и доставка круглосуточно.",
      },
    ],
  }),
  component: Index,
});

const highlights = [
  { icon: Clock, title: "Круглосуточно", text: "Открыты 24/7 — завтрак в 7 утра или ужин в 3 ночи" },
  { icon: UtensilsCrossed, title: "Три кухни", text: "Казахская, восточная и современная в одном меню" },
  { icon: Truck, title: "Доставка", text: "Зал, навынос и доставка по Алматы" },
];

const reviews = [
  {
    name: "Айгерим",
    text: "Заехали ночью после дороги — накормили как дома. Лагман просто огонь, порции большие, официанты внимательные.",
  },
  {
    name: "Данияр",
    text: "Ассорти из шашлыков берём каждый раз. Мясо сочное, подача красивая, на террасе летом особенно уютно.",
  },
  {
    name: "Марина",
    text: "Приятная атмосфера и очень вкусные сырники на завтрак. Приятно, что можно приехать в любое время суток.",
  },
];

function Index() {
  const popular = dishes.filter((d) => d.image).slice(0, 6);

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Зал ресторана Laffa вечером"
          width={1600}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/70" />
        <div className="relative mx-auto max-w-6xl px-4 py-28 md:py-40">
          <p className="font-display text-sm tracking-[0.35em] text-gold uppercase">Алматы · 24/7</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-tight text-cream sm:text-6xl md:text-7xl">
            Laffa — вкус востока, который не спит
          </h1>
          <p className="mt-6 max-w-xl text-base text-cream/80 sm:text-lg">
            Шашлык на углях, тянутая лапша, плов из тандыра и современные блюда — круглосуточно, в
            тёплой атмосфере с летней террасой.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="rounded-full gradient-warm px-7 py-3.5 font-semibold text-primary-foreground shadow-warm"
            >
              Забронировать столик
            </a>
            <a
              href={PHONE_TEL}
              className="rounded-full border border-cream/40 px-7 py-3.5 font-semibold text-cream transition-colors hover:bg-cream/10"
            >
              Заказать доставку
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-cream/80">
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-gold text-gold" />
              4.3 из 5 · 709 отзывов
            </span>
            <span>Средний чек ₸1 000–5 000</span>
            <span>{ADDRESS}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 90}>
              <div className="h-full rounded-3xl border border-border bg-card p-7">
                <h.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 text-lg">{h.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2">
        <Reveal>
          <img
            src={terrace}
            alt="Летняя терраса ресторана Laffa"
            loading="lazy"
            width={900}
            height={700}
            className="w-full rounded-3xl object-cover shadow-warm"
          />
        </Reveal>
        <Reveal delay={120}>
          <div>
            <h2 className="text-3xl sm:text-4xl">О ресторане</h2>
            <p className="mt-5 text-muted-foreground">
              Laffa начиналась с простой идеи: место, где в любое время суток можно поесть по-домашнему
              вкусно. Сегодня это ресторан, куда приходят на семейный обед, деловую встречу и на поздний
              ужин после смены.
            </p>
            <p className="mt-4 text-muted-foreground">
              Мангал работает без остановки, тесто для лапши тянут вручную, а летняя терраса —
              любимое место гостей тёплыми вечерами.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-block rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
            >
              Подробнее о нас
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">Любимые блюда гостей</h2>
          <Link to="/menu" className="text-sm font-semibold text-primary underline underline-offset-4">
            Всё меню
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((dish, i) => (
            <Reveal key={dish.name} delay={(i % 3) * 90}>
              <article className="h-full overflow-hidden rounded-3xl border border-border bg-card shadow-warm">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  width={900}
                  height={700}
                  className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg">{dish.name}</h3>
                    <span className="shrink-0 font-semibold text-primary">{dish.price}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{dish.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="surface-dark py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl sm:text-4xl">Отзывы гостей</h2>
          <p className="mt-3 text-sm text-cream/70">Средняя оценка 4.3 из 5 на основе 709 отзывов</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 90}>
                <blockquote className="h-full rounded-3xl border border-cream/15 p-7">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-cream/85">«{r.text}»</p>
                  <footer className="mt-5 text-sm font-semibold">{r.name}</footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <Reveal>
          <div className="rounded-3xl gradient-warm px-8 py-14 text-center text-primary-foreground shadow-warm">
            <h2 className="text-3xl sm:text-4xl">Ждём вас в любое время</h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
              {ADDRESS}. Бронируйте столик или заказывайте доставку — мы работаем круглосуточно.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 font-semibold text-espresso"
              >
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-cream/60 px-7 py-3.5 font-semibold"
              >
                Написать в WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
