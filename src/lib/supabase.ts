import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://fhxrdrjxxfuqrqbnmajv.supabase.co';
const supabaseAnonKey = 'sb_publishable_Ar6efSZvtIslNJVxfXfbzA_q9QhKYd8';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);