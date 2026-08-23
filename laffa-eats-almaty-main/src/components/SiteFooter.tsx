import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Send } from "lucide-react";
import { ADDRESS, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="surface-dark mt-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl">Laffa</p>
          <p className="mt-3 max-w-xs text-sm opacity-70">
            Ресторан казахской и восточной кухни в Алматы. Гриль, лагман, плов и современные блюда —
            круглосуточно.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-display text-base">Часы работы</p>
          <p className="mt-3 opacity-70">Ежедневно, круглосуточно 24/7</p>
          <p className="mt-1 opacity-70">Зал · Навынос · Доставка</p>
          <div className="mt-5 flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-cream/10"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-cream/10"
            >
              <Send className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="text-sm">
          <p className="font-display text-base">Контакты</p>
          <p className="mt-3 flex items-start gap-2 opacity-70">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {ADDRESS}
          </p>
          <a href={PHONE_TEL} className="mt-2 flex items-center gap-2 opacity-90">
            <Phone className="h-4 w-4" />
            {PHONE_DISPLAY}
          </a>
          <Link to="/menu" className="mt-4 inline-block underline underline-offset-4 opacity-70">
            Смотреть меню
          </Link>
        </div>
      </div>
      <div className="border-t border-cream/15 py-5 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Ресторан Laffa, Алматы. Все права защищены.
      </div>
    </footer>
  );
}
