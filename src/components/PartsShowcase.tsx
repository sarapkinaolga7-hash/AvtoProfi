import { useRef, useState } from 'react';
import { Cog, MousePointerClick } from 'lucide-react';

type Part = 'disc' | 'piston' | null;

const TAGS = [
  { label: 'Тормозные диски', price: 'от 1 500 ₽', position: 'top-1 right-0 sm:right-6', delay: '0s' },
  { label: 'Колодки', price: 'от 900 ₽', position: 'top-1/2 -translate-y-1/2 left-0', delay: '1.4s' },
  { label: 'Масло + фильтр', price: 'от 800 ₽', position: 'bottom-2 right-4 sm:right-10', delay: '2.6s' },
];

const DISC_LAYERS = Array.from({ length: 7 }, (_, i) => i - 3);
const PISTON_LAYERS = Array.from({ length: 6 }, (_, i) => i - 2.5);

export default function PartsShowcase() {
  const [exploded, setExploded] = useState<Part>(null);
  const [rot, setRot] = useState({ x: 6, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, rotX: 6, rotY: 0 });
  const movedRef = useRef(false);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragRef.current = { startX: e.clientX, startY: e.clientY, rotX: rot.x, rotY: rot.y };
    movedRef.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) + Math.abs(dy) > 6) movedRef.current = true;
    setRot({
      x: Math.max(-35, Math.min(35, dragRef.current.rotX - dy * 0.4)),
      y: dragRef.current.rotY + dx * 0.4,
    });
  }

  function onPointerUp() {
    setDragging(false);
  }

  function togglePart(part: Exclude<Part, null>) {
    if (movedRef.current) return;
    setExploded((prev) => (prev === part ? null : part));
  }

  const discSpread = exploded === 'disc' ? 30 : 7;
  const pistonSpread = exploded === 'piston' ? 26 : 8;

  return (
    <div
      className="relative h-80 sm:h-96 w-full max-w-[440px] mx-auto lg:mx-0 select-none"
      aria-hidden="true"
    >
      <div
        className="scene-3d relative h-full w-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onClick={() => {
          if (!movedRef.current) setExploded(null);
        }}
      >
        <div
          className="relative h-full w-full flex items-center justify-center"
          style={{
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
            transition: dragging ? 'none' : 'transform 500ms ease-out',
          }}
        >
          <Cog
            className="cog-spin absolute w-28 h-28 text-graphite-700 pointer-events-none"
            strokeWidth={1}
          />
          <Cog
            className="cog-spin-rev absolute bottom-3 left-5 w-16 h-16 text-graphite-600 pointer-events-none"
            strokeWidth={1}
          />

          <div
            role="button"
            tabIndex={0}
            className="disc-3d relative w-40 h-40 sm:w-48 sm:h-48 cursor-pointer"
            style={{ animationPlayState: exploded === 'disc' ? 'paused' : 'running' }}
            onClick={(e) => {
              e.stopPropagation();
              togglePart('disc');
            }}
            onKeyDown={(e) => e.key === 'Enter' && togglePart('disc')}
          >
            {DISC_LAYERS.map((i) => (
              <span
                key={i}
                className="absolute inset-0 rounded-full border-2 border-graphite-500 bg-[radial-gradient(circle_at_35%_35%,#3d454f,#22272d_60%,#14171b)] transition-transform duration-700 ease-out"
                style={{ transform: `rotateX(72deg) translateZ(${i * discSpread}px)` }}
              />
            ))}
            <span
              className="absolute left-1/2 top-1/2 w-16 h-16 -ml-8 -mt-8 rounded-full border-2 border-brand-500/70 bg-[radial-gradient(circle_at_35%_35%,#2d333b,#14171b)] transition-transform duration-700 ease-out"
              style={{
                transform: `rotateX(72deg) translateZ(${(exploded === 'disc' ? 5 : 4) * discSpread}px)`,
              }}
            />
            <span
              className="absolute left-1/2 top-1/2 w-9 h-20 -ml-24 -mt-10 rounded-xl bg-gradient-to-b from-brand-400 to-brand-600 shadow-brand transition-all duration-700 ease-out"
              style={{
                transform: `rotateX(72deg) translateZ(${exploded === 'disc' ? 90 : 20}px) rotateZ(16deg)`,
                opacity: exploded === 'disc' ? 0.95 : 1,
              }}
            />
          </div>

          <div
            role="button"
            tabIndex={0}
            className="piston-3d absolute bottom-4 right-1 sm:right-3 w-16 h-16 sm:w-20 sm:h-20 cursor-pointer"
            style={{ animationPlayState: exploded === 'piston' ? 'paused' : 'running' }}
            onClick={(e) => {
              e.stopPropagation();
              togglePart('piston');
            }}
            onKeyDown={(e) => e.key === 'Enter' && togglePart('piston')}
          >
            {PISTON_LAYERS.map((i) => (
              <span
                key={i}
                className="absolute inset-0 rounded-2xl border border-graphite-600 bg-[linear-gradient(135deg,#3d454f,#22272d_55%,#14171b)] transition-transform duration-700 ease-out"
                style={{ transform: `rotateX(70deg) translateZ(${i * pistonSpread}px)` }}
              />
            ))}
            <span
              className="absolute left-1/2 top-1/2 w-8 h-8 -ml-4 -mt-4 rounded-lg bg-gradient-to-b from-brand-400 to-brand-600 transition-transform duration-700 ease-out"
              style={{
                transform: `rotateX(70deg) translateZ(${(exploded === 'piston' ? 4 : 3.2) * pistonSpread}px)`,
              }}
            />
          </div>
        </div>
      </div>

      {TAGS.map((tag) => (
        <span
          key={tag.label}
          className={`tag-float absolute ${tag.position} z-10 inline-flex items-center gap-1.5 rounded-full border border-brand-500/40 bg-graphite-800/90 px-3.5 py-2 text-xs font-bold text-gray-200 shadow-soft backdrop-blur whitespace-nowrap transition-opacity duration-300 ${exploded ? 'opacity-0' : 'opacity-100'}`}
          style={{ animationDelay: tag.delay }}
        >
          {tag.label}
          <span className="text-brand-400">{tag.price}</span>
        </span>
      ))}

      <span
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 rounded-xl border border-brand-500/50 bg-graphite-900/95 px-4 py-2.5 text-xs font-bold text-brand-400 shadow-lift backdrop-blur transition-opacity duration-300 pointer-events-none ${exploded === 'disc' ? 'opacity-100' : 'opacity-0'}`}
      >
        Тормозной диск с колодкой — в разборе
      </span>
      <span
        className={`absolute bottom-16 right-1 sm:right-3 z-10 rounded-xl border border-brand-500/50 bg-graphite-900/95 px-4 py-2.5 text-xs font-bold text-brand-400 shadow-lift backdrop-blur transition-opacity duration-300 pointer-events-none ${exploded === 'piston' ? 'opacity-100' : 'opacity-0'}`}
      >
        Поршень суппорта — в разборе
      </span>

      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 text-[11px] text-gray-500 whitespace-nowrap">
        <MousePointerClick className="w-3.5 h-3.5" />
        Вращайте мышью, нажмите на деталь — она разберётся
      </span>
    </div>
  );
}
