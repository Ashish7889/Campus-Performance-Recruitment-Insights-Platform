// SECTION 3: Edge Function Task
// POST /create-task
// Validates task_type and due_at, inserts into tasks, broadcasts "task.created", returns task_id

import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { createHash } from 'https://deno.land/std@0.177.0/crypto/mod.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    )

    const { application_id, task_type, due_at } = await req.json()
    if (!application_id || !task_type || !due_at) {
      return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
    }

    // Validate task_type
    const allowedTypes = ['call', 'email', 'review']
    if (!allowedTypes.includes(task_type)) {
      return new Response(JSON.stringify({ error: 'Invalid task_type' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
    }

    // Validate due_at is in the future
    const dueDate = new Date(due_at)
    if (isNaN(dueDate.getTime()) || dueDate <= new Date()) {
      return new Response(JSON.stringify({ error: 'due_at must be a future datetime' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
    }

    // Insert task
    const { data, error } = await supabaseClient
      .from('tasks')
      .insert({
        related_id: application_id,
        type: task_type,
        due_at: due_at,
        status: 'pending',
        tenant_id: 'demo-tenant', // In real app, derive from auth context
      })
      .select('id')
      .single()

    if (error) throw error

    // Broadcast realtime event
    const channel = supabaseClient.channel('task.created')
    channel.send({
      type: 'broadcast',
      event: 'task.created',
      payload: { task_id: data.id, application_id, task_type, due_at },
    })

    return new Response(JSON.stringify({ success: true, task_id: data.id }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message ?? 'Internal Server Error' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  }
})
