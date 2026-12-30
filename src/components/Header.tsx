import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV = [
  { href: '#services', label: 'Услуги' },
  { href: '#advantages', label: 'Преимущества' },
  { href: '#booking', label: 'Запись' },
  { href: '#contacts', label: 'Контакты' },
];

const PHONE = '+7 920 064-18-55';
const PHONE_HREF = 'tel:+79200641855';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-graphite-900/95 backdrop-blur border-b border-graphite-700">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <span className="w-9 h-9 rounded-lg bg-brand-500 flex items-center justify-center font-extrabold text-graphite-950 text-lg">
            А
          </span>
          <span className="font-extrabold text-lg tracking-tight">
            Авто<span className="text-brand-500">Профи</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-gray-300 hover:text-brand-400 transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-brand-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_HREF}
            className="hidden sm:flex items-center gap-2 text-sm font-bold text-white hover:text-brand-400 transition-colors"
          >
            <Phone className="w-4 h-4 text-brand-500" />
            {PHONE}
          </a>
          <a
            href={PHONE_HREF}
            className="sm:hidden w-10 h-10 rounded-lg bg-brand-500 flex items-center justify-center"
            aria-label="Позвонить"
          >
            <Phone className="w-5 h-5 text-graphite-950" />
          </a>
          <button
            className="md:hidden w-10 h-10 rounded-lg bg-graphite-800 hover:bg-graphite-700 active:scale-95 transition-all duration-300 flex items-center justify-center"
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-graphite-700 bg-graphite-900 px-4 py-3 flex flex-col gap-1">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="px-2 py-3 rounded-lg text-sm font-medium text-gray-200 hover:bg-graphite-800 hover:text-brand-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PHONE_HREF}
            className="sm:hidden px-2 py-3 text-sm font-bold text-brand-400 flex items-center gap-2"
          >
            <Phone className="w-4 h-4" /> {PHONE}
          </a>
        </nav>
      )}
    </header>
  );
}
