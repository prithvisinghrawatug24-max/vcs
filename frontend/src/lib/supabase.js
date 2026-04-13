import { createClient } from "@supabase/supabase-js";

// 👇 Replace these with your actual Supabase project values
// Go to: https://supabase.com/dashboard → Your Project → Settings → API
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error(
    "❌ Missing Supabase credentials.\n" +
    "Create a .env file in /frontend with:\n" +
    "  VITE_SUPABASE_URL=your_project_url\n" +
    "  VITE_SUPABASE_ANON_KEY=your_anon_key"
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
