import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@supabase/supabase-js'
import { NextPage } from 'next'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface Task {
  id: string
  type: string
  due_at: string
  status: string
  applications: {
    id: string
  }
}

const fetchTasksDueToday = async (): Promise<Task[]> => {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('tasks')
    .select('id, type, due_at, status, applications(id)')
    .gte('due_at', today)
    .lte('due_at', today + 'T23:59:59Z')
    .eq('status', 'pending')
  if (error) throw error
  return data || []
}

const markTaskComplete = async (taskId: string) => {
  const { error } = await supabase
    .from('tasks')
    .update({ status: 'completed' })
    .eq('id', taskId)
  if (error) throw error
}

const TodayPage: NextPage = () => {
  const queryClient = useQueryClient()
  const { data, isLoading, error } = useQuery({ queryKey: ['tasks-today'], queryFn: fetchTasksDueToday })
  const mutation = useMutation({ mutationFn: markTaskComplete, onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks-today'] }) })

  if (isLoading) return <div className="p-4">Loading...</div>
  if (error) return <div className="p-4 text-red-500">Error: {(error as Error).message}</div>

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Tasks Due Today</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Task Title</th>
            <th className="border px-4 py-2">Application ID</th>
            <th className="border px-4 py-2">Due Date</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((task) => (
            <tr key={task.id}>
              <td className="border px-4 py-2 capitalize">{task.type}</td>
              <td className="border px-4 py-2">{task.applications?.id}</td>
              <td className="border px-4 py-2">{new Date(task.due_at).toLocaleString()}</td>
              <td className="border px-4 py-2 capitalize">{task.status}</td>
              <td className="border px-4 py-2">
                <button
                  onClick={() => mutation.mutate(task.id)}
                  disabled={mutation.isPending}
                  className="bg-blue-500 text-white px-2 py-1 rounded disabled:opacity-50"
                >
                  Mark Complete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TodayPage
