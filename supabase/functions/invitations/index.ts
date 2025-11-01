import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

Deno.serve(async (req: Request) => {
  const url = new URL(req.url)
  const method = req.method

  try {
    if (method === 'GET') {
      // Get all invitations or specific invitation
      const inviteId = url.searchParams.get('id')
      if (inviteId) {
        const { data, error } = await supabase
          .from('invitations')
          .select('*')
          .eq('invite_id', inviteId)
          .single()
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      } else {
        const { data, error } = await supabase.from('invitations').select('*')
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      }
    } else if (method === 'POST') {
      // Create invitation
      const body = await req.json()
      const { data, error } = await supabase
        .from('invitations')
        .insert(body)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'PUT') {
      // Update invitation
      const inviteId = url.searchParams.get('id')
      if (!inviteId) throw new Error('Invitation ID required')
      const body = await req.json()
      const { data, error } = await supabase
        .from('invitations')
        .update(body)
        .eq('invite_id', inviteId)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'DELETE') {
      // Delete invitation
      const inviteId = url.searchParams.get('id')
      if (!inviteId) throw new Error('Invitation ID required')
      const { error } = await supabase
        .from('invitations')
        .delete()
        .eq('invite_id', inviteId)
      if (error) throw error
      return new Response(JSON.stringify({ message: 'Invitation deleted' }), { headers: { 'Content-Type': 'application/json' } })
    } else {
      return new Response('Method not allowed', { status: 405 })
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }
})
