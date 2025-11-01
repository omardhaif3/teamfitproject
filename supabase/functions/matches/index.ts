import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

Deno.serve(async (req: Request) => {
  const url = new URL(req.url)
  const method = req.method

  try {
    if (method === 'GET') {
      // Get all matches or specific match
      const matchId = url.searchParams.get('id')
      if (matchId) {
        const { data, error } = await supabase
          .from('matches')
          .select('*')
          .eq('id', matchId)
          .single()
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      } else {
        const { data, error } = await supabase.from('matches').select('*')
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      }
    } else if (method === 'POST') {
      // Create match
      const body = await req.json()
      const { data, error } = await supabase
        .from('matches')
        .insert(body)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'PUT') {
      // Update match
      const matchId = url.searchParams.get('id')
      if (!matchId) throw new Error('Match ID required')
      const body = await req.json()
      const { data, error } = await supabase
        .from('matches')
        .update(body)
        .eq('id', matchId)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'DELETE') {
      // Delete match
      const matchId = url.searchParams.get('id')
      if (!matchId) throw new Error('Match ID required')
      const { error } = await supabase
        .from('matches')
        .delete()
        .eq('id', matchId)
      if (error) throw error
      return new Response(JSON.stringify({ message: 'Match deleted' }), { headers: { 'Content-Type': 'application/json' } })
    } else {
      return new Response('Method not allowed', { status: 405 })
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }
})
