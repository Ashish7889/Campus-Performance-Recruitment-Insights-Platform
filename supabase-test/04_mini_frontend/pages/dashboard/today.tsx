// LEARNLYNK — TECHNICAL TEST SECTION 4 — Mini Frontend Exercise
// Next.js page: /dashboard/today

import { GetServerSideProps } from 'next'
import { useQuery, useQueryClient, QueryClient, dehydrate } from '@tanstack/react-query'
import { createClient } from '@supabase/supabase-js'
import { useState } from 'react'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface Task {
  id: string
  title?: string
  application_id: string
  due_at: string
  status: string
}

export default function TodayPage() {
  const queryClient = useQueryClient()
  const { data: tasks = [], isLoading, error } = useQuery<Task[]>({
    queryKey: ['tasks-today'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .gte('due_at', new Date().toISOString().split('T')[0])
        .lt('due_at', new Date(Date.now() + 86400000).toISOString())
        .order('due_at')
      if (error) throw error
      return data || []
    },
  })

  const markComplete = async (taskId: string) => {
    await supabase.from('tasks').update({ status: 'completed' }).eq('id', taskId)
    queryClient.invalidateQueries(['tasks-today'])
  }

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {(error as Error).message}</div>

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Tasks Due Today</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">Task Title</th>
            <th className="border p-2 text-left">Application ID</th>
            <th className="border p-2 text-left">Due Date</th>
            <th className="border p-2 text-left">Status</th>
            <th className="border p-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td className="border p-2">{task.title || task.id}</td>
              <td className="border p-2">{task.application_id}</td>
              <td className="border p-2">{new Date(task.due_at).toLocaleString()}</td>
              <td className="border p-2">{task.status}</td>
              <td className="border p-2">
                {task.status !== 'completed' && (
                  <button
                    onClick={() => markComplete(task.id)}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Mark Complete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async () => {
  const queryClient = new QueryClient()
  await queryClient.prefetchQuery(['tasks-today'], async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .gte('due_at', new Date().toISOString().split('T')[0])
      .lt('due_at', new Date(Date.now() + 86400000).toISOString())
      .order('due_at')
    if (error) throw error
    return data || []
  })

  return { props: { dehydratedState: dehydrate(queryClient) } }
}
