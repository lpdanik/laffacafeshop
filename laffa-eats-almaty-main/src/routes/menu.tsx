import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { categories, dishes } from "@/data/menu";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Меню ресторана Laffa — шашлык, лагман, плов, стейки" },
      {
        name: "description",
        content:
          "Меню Laffa в Алматы: ассорти из шашлыков, гуйру лагман, плов Шах, манты, пеппер стейк, рамен, сырники и напитки с ценами.",
      },
      { property: "og:title", content: "Меню ресторана Laffa" },
      {
        property: "og:description",
        content: "Блюда на углях, лапша ручной работы и современная кухня с ценами.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState<string>("Все");
  const tabs = ["Все", ...categories];
  const visible = active === "Все" ? dishes : dishes.filter((d) => d.category === active);

  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl sm:text-5xl">Меню</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Готовим круглосуточно. Заказ навынос и доставку принимаем по телефону{" "}
        <a href={PHONE_TEL} className="font-semibold text-primary">
          {PHONE_DISPLAY}
        </a>
        .
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
              active === tab
                ? "border-transparent gradient-warm text-primary-foreground"
                : "border-border text-muted-foreground hover:bg-secondary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((dish, i) => (
          <Reveal key={dish.name} delay={(i % 3) * 80}>
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-warm">
              {dish.image ? (
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  width={900}
                  height={700}
                  className="h-48 w-full object-cover"
                />
              ) : (
                <div className="h-24 gradient-warm opacity-80" />
              )}
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs tracking-widest text-muted-foreground uppercase">
                  {dish.category}
                </span>
                <div className="mt-2 flex items-start justify-between gap-4">
                  <h2 className="text-lg">{dish.name}</h2>
                  <span className="shrink-0 font-semibold text-primary">{dish.price}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{dish.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
