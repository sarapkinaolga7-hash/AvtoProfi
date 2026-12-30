import { Cog } from 'lucide-react';

const TAGS = [
  { label: 'Тормозные диски', price: 'от 1 500 ₽', position: 'top-1 right-0 sm:right-6', delay: '0s' },
  { label: 'Колодки', price: 'от 900 ₽', position: 'top-1/2 -translate-y-1/2 left-0', delay: '1.4s' },
  { label: 'Масло + фильтр', price: 'от 800 ₽', position: 'bottom-2 right-4 sm:right-10', delay: '2.6s' },
];

const DISC_LAYERS = Array.from({ length: 7 }, (_, i) => (i - 3) * 7);
const PISTON_LAYERS = Array.from({ length: 6 }, (_, i) => (i - 2.5) * 8);

export default function PartsShowcase() {
  return (
    <div
      className="relative h-72 sm:h-80 w-full max-w-[420px] mx-auto lg:mx-0 select-none"
      aria-hidden="true"
    >
      <div className="scene-3d relative h-full w-full flex items-center justify-center">
        <Cog
          className="cog-spin absolute w-28 h-28 text-graphite-700"
          strokeWidth={1}
        />
        <Cog
          className="cog-spin-rev absolute bottom-3 left-5 w-16 h-16 text-graphite-600"
          strokeWidth={1}
        />

        <div className="disc-3d relative w-40 h-40 sm:w-48 sm:h-48">
          {DISC_LAYERS.map((z, i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-full border-2 border-graphite-500 bg-[radial-gradient(circle_at_35%_35%,#3d454f,#22272d_60%,#14171b)]"
              style={{ transform: `rotateX(72deg) translateZ(${z}px)` }}
            />
          ))}
          <span
            className="absolute left-1/2 top-1/2 w-16 h-16 -ml-8 -mt-8 rounded-full border-2 border-brand-500/70 bg-[radial-gradient(circle_at_35%_35%,#2d333b,#14171b)]"
            style={{ transform: 'rotateX(72deg) translateZ(28px)' }}
          />
          <span
            className="absolute left-1/2 top-1/2 w-9 h-20 -ml-24 -mt-10 rounded-xl bg-gradient-to-b from-brand-400 to-brand-600 shadow-brand"
            style={{ transform: 'rotateX(72deg) translateZ(20px) rotateZ(16deg)' }}
          />
        </div>

        <div className="piston-3d absolute bottom-4 right-1 sm:right-3 w-16 h-16 sm:w-20 sm:h-20">
          {PISTON_LAYERS.map((z, i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-2xl border border-graphite-600 bg-[linear-gradient(135deg,#3d454f,#22272d_55%,#14171b)]"
              style={{ transform: `rotateX(70deg) translateZ(${z}px)` }}
            />
          ))}
          <span
            className="absolute left-1/2 top-1/2 w-8 h-8 -ml-4 -mt-4 rounded-lg bg-gradient-to-b from-brand-400 to-brand-600"
            style={{ transform: 'rotateX(70deg) translateZ(26px)' }}
          />
        </div>
      </div>

      {TAGS.map((tag) => (
        <span
          key={tag.label}
          className={`tag-float absolute ${tag.position} z-10 inline-flex items-center gap-1.5 rounded-full border border-brand-500/40 bg-graphite-800/90 px-3.5 py-2 text-xs font-bold text-gray-200 shadow-soft backdrop-blur whitespace-nowrap`}
          style={{ animationDelay: tag.delay }}
        >
          {tag.label}
          <span className="text-brand-400">{tag.price}</span>
        </span>
      ))}
    </div>
  );
}
