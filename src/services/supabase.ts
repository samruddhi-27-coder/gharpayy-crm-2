import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://supabase.com/dashboard/project/sjbxyxjitnylvuzrvqyx/settings/general";
const supabaseKey = "sjbxyxjitnylvuzrvqyx";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);