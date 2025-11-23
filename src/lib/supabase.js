import { createClient } from '@supabase/supabase-js'

// Supabase 配置
// 优先使用环境变量，如果没有则使用默认值
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://bfzgmzhhrwtnmadrtufl.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJmemdtemhocnd0bm1hZHJ0dWZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4NTIzNDcsImV4cCI6MjA3OTQyODM0N30.fam9C4JsUuqnQgivJUkkoWgY57ik7a5AZXwwPXKO2Ag'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

