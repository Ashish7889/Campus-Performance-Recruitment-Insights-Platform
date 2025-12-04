// LEARNLYNK — TECHNICAL TEST SECTION 3 — Edge Function
// POST /create-task
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    const { application_id, task_type, due_at } = await req.json()

    // Validate input
    if (!application_id || !task_type || !due_at) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    if (!['call', 'email', 'review'].includes(task_type)) {
      return new Response(JSON.stringify({ error: 'Invalid task_type' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const due = new Date(due_at)
    if (due <= new Date()) {
      return new Response(JSON.stringify({ error: 'due_at must be in the future' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Insert task
    const { data, error } = await supabase
      .from('tasks')
      .insert({
        application_id,
        type: task_type,
        due_at: due.toISOString(),
        tenant_id: 'default', // Adjust as needed
      })
      .select('id')
      .single()

    if (error) throw error

    // Emit realtime event
    await supabase.channel('task-events').send({
      type: 'broadcast',
      event: 'task.created',
      payload: { task_id: data.id },
    })

    return new Response(
      JSON.stringify({ success: true, task_id: data.id }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
