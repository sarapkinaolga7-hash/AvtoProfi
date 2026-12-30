import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const SERVICES = [
  'Диагностика ходовой',
  'Замена масла',
  'Шиномонтаж',
  'Развал-схождение',
  'Ремонт тормозов',
] as const;
