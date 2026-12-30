import { Phone, Clock, MapPin, Mail } from 'lucide-react';

const PHONE = '+7 920 064-18-55';
const PHONE_HREF = 'tel:+79200641855';
const ADDRESS = 'Нижегородская обл., г. Бор, ул. Чкалова, 12';

export default function Contacts() {
  return (
    <section id="contacts" className="bg-graphite-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
          Контакты и <span className="text-brand-500">карта проезда</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-6 min-w-0">
          <div className="lg:col-span-2 flex flex-col gap-5 min-w-0">
            <a
              href={PHONE_HREF}
              className="flex items-start gap-4 rounded-2xl border border-graphite-700/70 bg-graphite-850 p-6 shadow-soft hover:shadow-lift hover:border-brand-500/50 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="w-11 h-11 shrink-0 rounded-xl bg-brand-500/15 border border-brand-500/30 items-center justify-center hidden sm:flex">
                <Phone className="w-5 h-5 text-brand-500" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wide text-gray-400">
                  Телефон
                </span>
                <span className="block mt-1 font-extrabold text-lg text-white">{PHONE}</span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-graphite-700/70 bg-graphite-850 p-6 shadow-soft transition-shadow duration-300">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-brand-500/15 border border-brand-500/30 items-center justify-center hidden sm:flex">
                <Clock className="w-5 h-5 text-brand-500" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wide text-gray-400">
                  Режим работы
                </span>
                <span className="block mt-1 font-bold text-white">Пн–Сб: 9:00 — 20:00</span>
                <span className="block text-sm text-gray-400">Вс: 10:00 — 17:00</span>
              </span>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-graphite-700/70 bg-graphite-850 p-6 shadow-soft transition-shadow duration-300">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-brand-500/15 border border-brand-500/30 items-center justify-center hidden sm:flex">
                <MapPin className="w-5 h-5 text-brand-500" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wide text-gray-400">
                  Адрес
                </span>
                <span className="block mt-1 font-bold text-white leading-relaxed">{ADDRESS}</span>
              </span>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-graphite-700/70 bg-graphite-850 p-6 shadow-soft transition-shadow duration-300">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-brand-500/15 border border-brand-500/30 items-center justify-center hidden sm:flex">
                <Mail className="w-5 h-5 text-brand-500" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wide text-gray-400">
                  E-mail
                </span>
                <a
                  href="mailto:info@avtoprofi-bor.ru"
                  className="block mt-1 font-bold text-white hover:text-brand-400 transition-colors"
                >
                  info@avtoprofi-bor.ru
                </a>
              </span>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-graphite-700/70 shadow-soft min-w-0 min-h-[320px] lg:min-h-[420px]">
            <iframe
              title="Карта проезда — АвтоПрофи, город Бор"
              src="https://yandex.ru/map-widget/v1/?text=Бор%20улица%20Чкалова&z=13"
              width="100%"
              height="100%"
              loading="lazy"
              className="w-full h-full min-h-[320px] lg:min-h-[420px] border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
