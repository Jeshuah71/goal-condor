import { createClient } from "@supabase/supabase-js";

// Vite reads these from .env.local
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

