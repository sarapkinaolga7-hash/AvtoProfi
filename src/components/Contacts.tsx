import { useState } from 'react';
import { Phone, Clock, MapPin, Mail, Copy, Check, CalendarDays, Send } from 'lucide-react';

const PHONE = '+7 920 064-18-55';
const PHONE_HREF = 'tel:+79200641855';
const ADDRESS = 'Нижегородская обл., г. Бор, ул. Чкалова, 12';
const EMAIL = 'info@avtoprofi-bor.ru';

const HOURS = [
  { days: 'Понедельник — пятница', time: '9:00 — 20:00' },
  { days: 'Суббота', time: '9:00 — 20:00' },
  { days: 'Воскресенье', time: '10:00 — 17:00' },
];

export default function Contacts() {
  const [hoursOpen, setHoursOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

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

            <div className="flex flex-col rounded-2xl border border-graphite-700/70 bg-graphite-850 shadow-soft transition-all duration-300 overflow-hidden">
              <button
                type="button"
                onClick={() => setHoursOpen((v) => !v)}
                aria-expanded={hoursOpen}
                className="flex items-start gap-4 p-6 text-left hover:bg-graphite-800/60 transition-colors duration-300"
              >
                <span className="w-11 h-11 shrink-0 rounded-xl bg-brand-500/15 border border-brand-500/30 items-center justify-center hidden sm:flex">
                  <Clock className="w-5 h-5 text-brand-500" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-wide text-gray-400">
                    Режим работы
                  </span>
                  <span className="block mt-1 font-bold text-white">
                    Пн–Сб: 9:00 — 20:00 · Вс: 10:00 — 17:00
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-400">
                    <CalendarDays className="w-3.5 h-3.5" />
                    {hoursOpen ? 'Скрыть расписание' : 'Нажмите — откроется расписание'}
                  </span>
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  hoursOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-graphite-700/70 px-6 py-4 flex flex-col gap-3">
                    {HOURS.map((row) => (
                      <div key={row.days} className="flex items-center justify-between gap-4 text-sm min-w-0">
                        <span className="text-gray-400">{row.days}</span>
                        <span className="font-bold text-white whitespace-nowrap">{row.time}</span>
                      </div>
                    ))}
                    <a
                      href="#booking"
                      className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-bold text-graphite-950 hover:bg-brand-400 transition-colors duration-300"
                    >
                      <CalendarDays className="w-4 h-4" />
                      Выбрать дату в записи
                    </a>
                  </div>
                </div>
              </div>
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

            <div className="rounded-2xl border border-graphite-700/70 bg-graphite-850 p-6 shadow-soft hover:shadow-lift hover:border-brand-500/50 transition-all duration-300 min-w-0">
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-brand-500/15 border border-brand-500/30 items-center justify-center hidden sm:flex">
                  <Mail className="w-5 h-5 text-brand-500" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-wide text-gray-400">
                    E-mail
                  </span>
                  <span className="block mt-1 font-bold text-white break-all">{EMAIL}</span>
                </span>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all duration-300 active:scale-[0.98] ${
                    copied
                      ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                      : 'border-brand-500/60 text-brand-400 hover:bg-brand-500 hover:text-graphite-950'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Скопировано!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Скопировать
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-bold text-graphite-950 hover:bg-brand-400 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  Написать
                </a>
              </div>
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
