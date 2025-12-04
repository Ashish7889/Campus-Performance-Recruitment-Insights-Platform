import { useState, useEffect } from 'react';
import axios from 'axios';

interface Ambassador {
  id: string;
  studentId: string;
  isNominated: boolean;
  tasksCompleted: number;
  directDeepDiveAccess: boolean;
}

export default function AmbassadorPage() {
  const [list, setList] = useState<Ambassador[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for now; replace with real API call
    setList([
      { id: '1', studentId: 'Alice', isNominated: true, tasksCompleted: 5, directDeepDiveAccess: true },
      { id: '2', studentId: 'Bob', isNominated: false, tasksCompleted: 2, directDeepDiveAccess: false },
    ]);
    setLoading(false);
  }, []);

  const toggleAccess = async (id: string) => {
    // TODO: call API to update directDeepDiveAccess
    setList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, directDeepDiveAccess: !a.directDeepDiveAccess } : a))
    );
  };

  if (loading) return <div className="p-4">Loading ambassadors...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Campus Ambassadors</h1>
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Student</th>
            <th className="border px-4 py-2">Nominated</th>
            <th className="border px-4 py-2">Tasks Completed</th>
            <th className="border px-4 py-2">Direct Deep Dive Access</th>
          </tr>
        </thead>
        <tbody>
          {list.map((a) => (
            <tr key={a.id}>
              <td className="border px-4 py-2">{a.studentId}</td>
              <td className="border px-4 py-2 text-center">{a.isNominated ? 'Yes' : 'No'}</td>
              <td className="border px-4 py-2 text-center">{a.tasksCompleted}</td>
              <td className="border px-4 py-2 text-center">
                <input
                  type="checkbox"
                  checked={a.directDeepDiveAccess}
                  onChange={() => toggleAccess(a.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
