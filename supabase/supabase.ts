import { createClient } from '@supabase/client';

const supabaseClient = async () => {
  const url = process.env.SUPABASE_URL || '';
  const key = process.env.SUPABASE_KEY || '';
  return createClient(url, key);
};

export const supabase = await supabaseClient();