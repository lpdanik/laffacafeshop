import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import terrace from "@/assets/terrace.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "О ресторане Laffa — атмосфера и кухня в Алматы" },
      {
        name: "description",
        content:
          "История ресторана Laffa: восточная и казахская кухня, гриль на углях, летняя терраса и круглосуточный режим работы в Алматы.",
      },
      { property: "og:title", content: "О ресторане Laffa" },
      {
        property: "og:description",
        content: "Уютный ресторан в Алматы с кухней на углях и работой 24/7.",
      },
    ],
  }),
  component: AboutPage,
});

const facts = [
  { value: "24/7", label: "Работаем без перерывов и выходных" },
  { value: "4.3", label: "Средняя оценка от 709 гостей" },
  { value: "₸1–5К", label: "Средний чек на человека" },
];

function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <Reveal>
        <h1 className="max-w-3xl text-4xl sm:text-5xl">
          Ресторан, в котором тепло в любое время суток
        </h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Laffa — это про честную еду и гостеприимство. Мы соединили казахскую и восточную кухню с
          современными блюдами: рядом с шашлыком и мантами в меню живут стейки, рамен и роллы.
        </p>
      </Reveal>

      <Reveal delay={100}>
        <img
          src={heroImg}
          alt="Интерьер ресторана Laffa"
          loading="lazy"
          width={1600}
          height={1008}
          className="mt-10 w-full rounded-3xl object-cover shadow-warm"
        />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {facts.map((f, i) => (
          <Reveal key={f.value} delay={i * 90}>
            <div className="rounded-3xl border border-border bg-card p-7">
              <p className="font-display text-3xl text-primary">{f.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{f.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div>
            <h2 className="text-3xl">Атмосфера</h2>
            <p className="mt-5 text-muted-foreground">
              Мягкий свет, дерево и терракота, запах углей из открытой кухни. Летом открывается
              терраса — здесь любят долгие ужины с семьёй и друзьями.
            </p>
            <p className="mt-4 text-muted-foreground">
              Мы принимаем гостей в зале, готовим навынос и доставляем по Алматы. В любое время
              суток вас встретят и накормят.
            </p>
            <Link
              to="/menu"
              className="mt-7 inline-block rounded-full gradient-warm px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm"
            >
              Посмотреть меню
            </Link>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <img
            src={terrace}
            alt="Летняя терраса Laffa"
            loading="lazy"
            width={900}
            height={700}
            className="w-full rounded-3xl object-cover shadow-warm"
          />
        </Reveal>
      </div>
    </main>
  );
}
