import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

Deno.serve(async (req: Request) => {
  const url = new URL(req.url)
  const method = req.method

  try {
    if (method === 'GET') {
      // Get all notifications or specific notification
      const notificationId = url.searchParams.get('id')
      if (notificationId) {
        const { data, error } = await supabase
          .from('notifications')
          .select('*')
          .eq('id', notificationId)
          .single()
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      } else {
        const { data, error } = await supabase.from('notifications').select('*')
        if (error) throw error
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      }
    } else if (method === 'POST') {
      // Create notification
      const body = await req.json()
      const { data, error } = await supabase
        .from('notifications')
        .insert(body)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'PUT') {
      // Update notification
      const notificationId = url.searchParams.get('id')
      if (!notificationId) throw new Error('Notification ID required')
      const body = await req.json()
      const { data, error } = await supabase
        .from('notifications')
        .update(body)
        .eq('id', notificationId)
        .select()
        .single()
      if (error) throw error
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    } else if (method === 'DELETE') {
      // Delete notification
      const notificationId = url.searchParams.get('id')
      if (!notificationId) throw new Error('Notification ID required')
      const { error } = await supabase
        .from('notifications')
        .delete()
        .eq('id', notificationId)
      if (error) throw error
      return new Response(JSON.stringify({ message: 'Notification deleted' }), { headers: { 'Content-Type': 'application/json' } })
    } else {
      return new Response('Method not allowed', { status: 405 })
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), { status: 400, headers: { 'Content-Type': 'application/json' } })
  }
})
