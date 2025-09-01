import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

// ✅ Validate URL format before creating client
const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return url.includes('supabase.co') && !url.includes('placeholder');
  } catch {
    return false;
  }
};

const isValidKey = (key: string) => {
  return key && key !== 'placeholder-key' && key.length > 20;
};

// ✅ Export supabase client only if valid
export const supabase =
  isValidUrl(supabaseUrl) && isValidKey(supabaseAnonKey)
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
