
import { createClient } from '@supabase/supabase-js'

// These should come from your .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables")
}

// Create a single supabase client for the whole app
export const supabase = createClient(supabaseUrl, supabaseAnonKey)


