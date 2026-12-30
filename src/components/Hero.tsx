import { Wrench, CalendarCheck, ShieldCheck, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative bg-graphite-950 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(249,115,22,0.5) 0%, transparent 55%), radial-gradient(circle at 10% 90%, rgba(249,115,22,0.25) 0%, transparent 45%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-24 sm:py-32 lg:py-36 flex flex-col items-start gap-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/15 border border-brand-500/40 px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wide text-brand-400">
          <Wrench className="w-4 h-4" />
          Только до конца месяца
        </span>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight max-w-4xl">
          Бесплатная диагностика ходовой в&nbsp;автосервисе{' '}
          <span className="text-brand-500">«АвтоПрофи»</span> в&nbsp;Бору
        </h1>

        <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
          Проверим подвеску, амортизаторы и ступицы на профессиональном стенде —
          совершенно бесплатно. Сеть «АвтоПрофи» в Бору: честная диагностика,
          прозрачные цены и гарантия на все работы.
        </p>

        <ul className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
          <li className="flex-1 sm:flex-none">
            <a
              href="#booking"
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-8 py-4 font-bold text-graphite-950 hover:bg-brand-400 hover:-translate-y-0.5 hover:shadow-brand active:scale-[0.98] transition-all duration-300 shadow-soft"
            >
              <CalendarCheck className="w-5 h-5" />
              Записаться бесплатно
            </a>
          </li>
          <li className="flex-1 sm:flex-none">
            <a
              href="#services"
              className="flex items-center justify-center gap-2 rounded-xl border border-graphite-600 bg-graphite-800/60 px-8 py-4 font-bold text-gray-100 hover:border-brand-500 hover:text-brand-400 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
            >
              <ShieldCheck className="w-5 h-5" />
              Посмотреть цены
            </a>
          </li>
        </ul>

        <a
          href="#services"
          className="mt-6 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-brand-400 transition-colors duration-300"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" />
          Листайте вниз
        </a>
      </div>
    </section>
  );
}
