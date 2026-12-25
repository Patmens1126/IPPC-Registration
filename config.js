// Fill these in from your Supabase project settings:
// Project Settings -> API -> Project URL / anon public key
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
