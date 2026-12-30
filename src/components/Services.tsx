import { Check, ArrowRight } from 'lucide-react';
import PartsShowcase from '@/components/PartsShowcase';

const PRICES: { name: string; desc: string; price: string; features: string[] }[] = [
  {
    name: 'Замена масла',
    desc: 'Моторное масло и фильтр — за 30 минут',
    price: 'от 800 ₽',
    features: ['Масло и фильтр в наличии', 'Сброс сервисного интервала', 'Осмотр в подарок'],
  },
  {
    name: 'Шиномонтаж',
    desc: 'Комплект колёс — за час',
    price: 'от 2 400 ₽',
    features: ['Легковые и кроссоверы', 'Балансировка на станке', 'Бесплатная подкачка колёс'],
  },
  {
    name: 'Развал-схождение',
    desc: '3D-стенд, замер и регулировка',
    price: 'от 2 800 ₽',
    features: ['Диагностика перед регулировкой', 'Отчёт на e-mail', 'Повторный замер — бесплатно'],
  },
  {
    name: 'Ремонт тормозов',
    desc: 'Диски, колодки, суппорты',
    price: 'от 1 500 ₽',
    features: ['Замена колодок и дисков', 'Прокачка системы', 'Гарантия 1 год на работы'],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-graphite-900 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center min-w-0">
          <div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Популярные услуги и <span className="text-brand-500">цены</span>
            </h2>
            <p className="mt-5 text-gray-400 max-w-2xl text-base sm:text-lg leading-relaxed">
              Точные цены зависят от автомобиля — позвоните или запишитесь онлайн,
              и мы рассчитаем стоимость за минуту.
            </p>
          </div>
          <PartsShowcase />
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-w-0">
          {PRICES.map((item) => (
            <div
              key={item.name}
              className="group flex flex-col rounded-2xl border border-graphite-700/70 bg-graphite-850 p-6 shadow-soft hover:shadow-lift hover:border-brand-500/60 hover:-translate-y-1.5 transition-all duration-300 min-w-0"
            >
              <h3 className="font-extrabold text-lg">{item.name}</h3>
              <p className="mt-1.5 text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              <p className="mt-4 text-2xl font-extrabold text-brand-500">{item.price}</p>
              <ul className="mt-5 flex flex-col gap-2.5 text-sm text-gray-300">
                {item.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="w-4 h-4 mt-0.5 text-brand-500 shrink-0" />
                    <span className="min-w-0">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-brand-500/60 px-4 py-3 text-sm font-bold text-brand-400 group-hover:bg-brand-500 group-hover:text-graphite-950 transition-colors duration-300"
              >
                Записаться
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
