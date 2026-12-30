export default function Footer() {
  return (
    <footer className="bg-graphite-900 border-t border-graphite-700 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <p>
          <span className="font-extrabold text-white">
            Авто<span className="text-brand-500">Профи</span>
          </span>{' '}
          — автосервис и шиномонтаж в Бору
        </p>
        <p>© 2026 Все права защищены</p>
      </div>
    </footer>
  );
}
