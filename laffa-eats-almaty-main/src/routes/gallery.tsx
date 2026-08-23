import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import shashlik from "@/assets/shashlik.jpg";
import lagman from "@/assets/lagman.jpg";
import plov from "@/assets/plov.jpg";
import steak from "@/assets/steak.jpg";
import syrniki from "@/assets/syrniki.jpg";
import ramen from "@/assets/ramen.jpg";
import terrace from "@/assets/terrace.jpg";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Галерея Laffa — фото блюд, зала и террасы" },
      {
        name: "description",
        content:
          "Фотографии ресторана Laffa в Алматы: блюда на углях, интерьер зала, летняя терраса и атмосфера заведения.",
      },
      { property: "og:title", content: "Галерея ресторана Laffa" },
      { property: "og:description", content: "Фото еды, интерьера и атмосферы ресторана Laffa." },
    ],
  }),
  component: GalleryPage,
});

const photos = [
  { src: hero, alt: "Зал ресторана Laffa", wide: true },
  { src: shashlik, alt: "Ассорти из шашлыков" },
  { src: lagman, alt: "Гуйру лагман" },
  { src: terrace, alt: "Летняя терраса", wide: true },
  { src: plov, alt: "Плов Шах" },
  { src: steak, alt: "Пеппер стейк" },
  { src: ramen, alt: "Рамен" },
  { src: syrniki, alt: "Сырники" },
];

function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl sm:text-5xl">Галерея</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Немного о том, как выглядит вечер в Laffa.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p, i) => (
          <Reveal key={p.alt} delay={(i % 3) * 80} className={p.wide ? "lg:col-span-2" : ""}>
            <img
              src={p.src}
              alt={p.alt}
              loading="lazy"
              width={900}
              height={700}
              className="h-64 w-full rounded-3xl object-cover shadow-warm transition-transform duration-500 hover:scale-[1.02] lg:h-72"
            />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
