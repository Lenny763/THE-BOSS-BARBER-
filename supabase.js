import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://gbgvotppiusbgknqicoq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_n1ruve3VqEOISeSqse7LQQ_4f7n8Tmr';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
