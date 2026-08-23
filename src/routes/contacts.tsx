import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ADDRESS, MAP_EMBED, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/site";

export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [
      { title: "Контакты Laffa — Карасай батыра 191а, Алматы, 24/7" },
      {
        name: "description",
        content:
          "Адрес ресторана Laffa: ул. Карасай батыра 191а, Алматы. Телефон 8 (777) 111 1182. Работаем круглосуточно, бронь столика и доставка.",
      },
      { property: "og:title", content: "Контакты ресторана Laffa в Алматы" },
      { property: "og:description", content: "Адрес, телефон, карта и режим работы 24/7." },
    ],
  }),
  component: ContactsPage,
});

function ContactsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl sm:text-5xl">Контакты и локация</h1>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-8">
            <p className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span>{ADDRESS}</span>
            </p>
            <p className="mt-5 flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span>
                Круглосуточно, 7 дней в неделю
                <span className="block text-sm text-muted-foreground">
                  Зал · навынос · доставка
                </span>
              </span>
            </p>
            <a href={PHONE_TEL} className="mt-5 flex items-center gap-3 font-semibold">
              <Phone className="h-5 w-5 text-primary" />
              {PHONE_DISPLAY}
            </a>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full gradient-warm px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm"
              >
                <Send className="h-4 w-4" /> Забронировать в WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
              >
                <Phone className="h-4 w-4" /> Позвонить
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <iframe
            title="Карта: ресторан Laffa, Алматы"
            src={MAP_EMBED}
            loading="lazy"
            className="h-96 w-full rounded-3xl border border-border shadow-warm md:h-full"
          />
        </Reveal>
      </div>
    </main>
  );
}
