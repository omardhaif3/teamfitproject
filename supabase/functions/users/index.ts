import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

Deno.serve(async (req: Request) => {
  const url = new URL(req.url)
  const method = req.method

  try {
    if (method === 'GET') {
      // Get all users or specific user
      const userId = url.searchParams.get('id')
      if (userId) {
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', userId)
          .single()
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      } else {
        const { data, error } = await supabase.from('users').select('*')
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      }
    } else if (method === 'POST') {
      // Create user
      const body = await req.json()
      const { data, error } = await supabase
        .from('users')
        .insert(body)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'PUT') {
      // Update user
      const userId = url.searchParams.get('id')
      if (!userId) throw new Error('User ID required')
      const body = await req.json()
      const { data, error } = await supabase
        .from('users')
        .update(body)
        .eq('id', userId)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'DELETE') {
      // Delete user
      const userId = url.searchParams.get('id')
      if (!userId) throw new Error('User ID required')
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', userId)
      if (error) throw error
      return new Response(JSON.stringify({ message: 'User deleted' }), { headers: { 'Content-Type': 'application/json' } })
    } else {
      return new Response('Method not allowed', { status: 405 })
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }
})
