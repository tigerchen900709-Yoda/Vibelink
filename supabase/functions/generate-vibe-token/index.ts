import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  try {
    const { userId, isOneTime } = await req.json()
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const token = crypto.randomUUID().replace(/-/g, '') + Date.now().toString(36)
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()

    const { data, error } = await supabase
      .from('vibe_tokens')
      .insert({
        user_id: userId,
        token,
        public_key: '',
        expires_at: expiresAt,
        is_one_time: isOneTime ?? false,
      })
      .select()
      .single()

    if (error) throw error

    return new Response(JSON.stringify({ token: data.token, expiresAt: data.expires_at }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
