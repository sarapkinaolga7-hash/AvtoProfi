import { ShieldCheck, Package, Coffee } from 'lucide-react';

const ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Гарантия 1 год',
    text: 'На все виды работ и установленные запчасти. Документы — сразу после ремонта.',
  },
  {
    icon: Package,
    title: 'Запчасти в наличии',
    text: 'Собственный склад расходников и оригинальных запчастей — не ждёте доставку.',
  },
  {
    icon: Coffee,
    title: 'Зона ожидания с кофе',
    text: 'Уютная комната с кофе, Wi-Fi и диванами, пока мастера занимаются авто.',
  },
];

export default function Advantages() {
  return (
    <section id="advantages" className="bg-graphite-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
          Почему выбирают <span className="text-brand-500">«АвтоПрофи»</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 min-w-0">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-graphite-700/70 bg-graphite-850 p-8 shadow-soft hover:shadow-lift hover:border-brand-500/50 hover:-translate-y-1.5 transition-all duration-300 min-w-0"
            >
              <span className="inline-flex w-14 h-14 rounded-2xl bg-brand-500/15 border border-brand-500/30 items-center justify-center group-hover:bg-brand-500 group-hover:scale-110 transition-all duration-300">
                <item.icon className="w-7 h-7 text-brand-500 group-hover:text-graphite-950 transition-colors duration-300" />
              </span>
              <h3 className="mt-6 font-extrabold text-xl">{item.title}</h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
