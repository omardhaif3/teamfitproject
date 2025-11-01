import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

Deno.serve(async (req: Request) => {
  const url = new URL(req.url)
  const method = req.method

  try {
    if (method === 'GET') {
      // Get all clubs or specific club
      const clubId = url.searchParams.get('id')
      if (clubId) {
        const { data, error } = await supabase
          .from('clubs')
          .select('*')
          .eq('id', clubId)
          .single()
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      } else {
        const { data, error } = await supabase.from('clubs').select('*')
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      }
    } else if (method === 'POST') {
      // Create club
      const body = await req.json()
      const { data, error } = await supabase
        .from('clubs')
        .insert(body)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'PUT') {
      // Update club
      const clubId = url.searchParams.get('id')
      if (!clubId) throw new Error('Club ID required')
      const body = await req.json()
      const { data, error } = await supabase
        .from('clubs')
        .update(body)
        .eq('id', clubId)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'DELETE') {
      // Delete club
      const clubId = url.searchParams.get('id')
      if (!clubId) throw new Error('Club ID required')
      const { error } = await supabase
        .from('clubs')
        .delete()
        .eq('id', clubId)
      if (error) throw error
      return new Response(JSON.stringify({ message: 'Club deleted' }), { headers: { 'Content-Type': 'application/json' } })
    } else {
      return new Response('Method not allowed', { status: 405 })
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }
})
