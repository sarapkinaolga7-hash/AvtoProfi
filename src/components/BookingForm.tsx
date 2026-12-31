import { useState } from 'react';
import { CalendarCheck, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase, SERVICES } from '@/lib/supabase';

const CAR_BRANDS = [
  'Lada (ВАЗ)',
  'Toyota',
  'Kia',
  'Hyundai',
  'Volkswagen',
  'Renault',
  'Skoda',
  'Nissan',
  'Ford',
  'Другая марка',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

const TELEGRAM_API_BASE = 'https://api.telegram.org';
const TELEGRAM_BOT_TOKEN = '9119694072:AAGE43R66Dd3EnjW4A9vcmHMAxx-TAIYk_k';

const TELEGRAM_CHAT_ID = '9083745875';

const inputClass =
  'w-full rounded-xl border border-graphite-600 bg-graphite-800 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 transition-colors min-w-0';

export default function BookingForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(SERVICES[0]);
  const [carBrand, setCarBrand] = useState(CAR_BRANDS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  async function sendToTelegram(payload: {
    name: string;
    phone: string;
    service: string;
    carBrand: string;
    preferredDate: string;
    comment: string;
  }) {
    const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(payload.preferredDate);
    const dateLine = dateMatch
      ? `${dateMatch[3]}.${dateMatch[2]}.${dateMatch[1]}`
      : payload.preferredDate;
    const text = [
      '🔧 Новая заявка — АвтоПрофи',
      '',
      `👤 Имя: ${payload.name || '—'}`,
      `📞 Телефон: ${payload.phone || '—'}`,
      `🛠 Услуга: ${payload.service || '—'}`,
      `🚗 Марка авто: ${payload.carBrand || '—'}`,
      `📅 Желаемая дата: ${dateLine || '—'}`,
      `💬 Комментарий: ${payload.comment || '—'}`,
    ].join('\n');
    const response = await fetch(`${TELEGRAM_API_BASE}/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
      }),
    });
    if (!response.ok) {
      throw new Error(`Telegram send failed (${response.status})`);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      service,
      carBrand,
      preferredDate,
      comment: comment.trim(),
    };
    const { error } = await supabase.from('booking_requests').insert({
      name: payload.name,
      phone: payload.phone,
      service: payload.service,
      car_brand: payload.carBrand,
      preferred_date: payload.preferredDate || null,
      comment: payload.comment || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    try {
      await sendToTelegram(payload);
    } catch {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setPhone('');
    setService(SERVICES[0]);
    setCarBrand(CAR_BRANDS[0]);
    setPreferredDate('');
    setComment('');
  }

  return (
    <section id="booking" className="bg-graphite-900 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start min-w-0">
        <div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Онлайн-<span className="text-brand-500">запись</span>
          </h2>
          <p className="mt-5 text-gray-400 leading-relaxed max-w-md text-base sm:text-lg">
            Оставьте заявку — перезвоним в течение 15 минут в рабочее время,
            подтвердим время и рассчитаем точную стоимость работ.
          </p>
          <ul className="mt-8 flex flex-col gap-3 text-sm text-gray-300">
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
              Выберите услугу и марку автомобиля
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
              Укажите удобную дату визита
            </li>
            <li className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
              Мы перезвоним и подтвердим запись
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-graphite-700/70 bg-graphite-850 p-6 sm:p-9 flex flex-col gap-4 min-w-0 shadow-soft"
        >
          {status === 'success' && (
            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              Заявка отправлена! Мы перезвоним вам в ближайшее время.
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              <AlertCircle className="w-5 h-5 shrink-0" />
              Не удалось отправить заявку. Позвоните нам — примем запись по телефону.
            </div>
          )}

          <label className="flex flex-col gap-1.5 min-w-0">
            <span className="text-xs font-bold uppercase tracking-wide text-gray-400">Ваше имя</span>
            <input
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Иван"
              className={inputClass}
            />
          </label>

          <label className="flex flex-col gap-1.5 min-w-0">
            <span className="text-xs font-bold uppercase tracking-wide text-gray-400">Телефон</span>
            <input
              type="tel"
              required
              pattern="^[0-9+()\- ]{6,20}$"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              className={inputClass}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
            <label className="flex flex-col gap-1.5 min-w-0">
              <span className="text-xs font-bold uppercase tracking-wide text-gray-400">Услуга</span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={inputClass}
              >
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 min-w-0">
              <span className="text-xs font-bold uppercase tracking-wide text-gray-400">
                Марка авто
              </span>
              <select
                value={carBrand}
                onChange={(e) => setCarBrand(e.target.value)}
                className={inputClass}
              >
                {CAR_BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5 min-w-0">
            <span className="text-xs font-bold uppercase tracking-wide text-gray-400">
              Желаемая дата (необязательно)
            </span>
            <input
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="flex flex-col gap-1.5 min-w-0">
            <span className="text-xs font-bold uppercase tracking-wide text-gray-400">
              Комментарий (необязательно)
            </span>
            <textarea
              rows={3}
              maxLength={1000}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Опишите проблему или пожелание"
              className={`${inputClass} resize-none`}
            />
          </label>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-4 font-bold text-graphite-950 hover:bg-brand-400 hover:-translate-y-0.5 hover:shadow-brand active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none shadow-soft"
          >
            {status === 'sending' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Отправляем...
              </>
            ) : (
              <>
                <CalendarCheck className="w-5 h-5" />
                Отправить заявку
              </>
            )}
          </button>

          <p className="text-xs text-gray-500 leading-relaxed">
            Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
          </p>
        </form>
      </div>
    </section>
  );
}
