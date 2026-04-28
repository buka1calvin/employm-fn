import { useState } from 'react'
import { Modal } from '../components/ui/Modal'

const taskRows = [
  {
    title: 'Prepare monthly report',
    status: 'in_progress',
    priority: 'high',
    assignedTo: 2,
  },
  {
    title: 'Update onboarding checklist',
    status: 'pending',
    priority: 'medium',
    assignedTo: 1,
  },
  {
    title: 'Clean inactive accounts',
    status: 'done',
    priority: 'low',
    assignedTo: 4,
  },
]

export function TasksPage() {
  const [isAssignTaskOpen, setIsAssignTaskOpen] = useState(false)
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    dueDate: '',
    assignedTo: '',
  })

  function handleTaskInputChange(event) {
    const { name, value } = event.target
    setTaskForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
            <p className="mt-2 text-sm text-slate-600">
              UI-only task management page for `/api/tasks` integration lessons.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsAssignTaskOpen(true)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Assign Task
          </button>
        </div>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold">Title</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Priority</th>
                <th className="px-4 py-3 font-semibold">Assigned To (ID)</th>
              </tr>
            </thead>
            <tbody>
              {taskRows.map((task) => (
                <tr key={task.title} className="border-t border-slate-200">
                  <td className="px-4 py-3 text-slate-800">{task.title}</td>
                  <td className="px-4 py-3 text-slate-700">{task.status}</td>
                  <td className="px-4 py-3 text-slate-700">{task.priority}</td>
                  <td className="px-4 py-3 text-slate-700">{task.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        isOpen={isAssignTaskOpen}
        title="Assign Task (UI Only)"
        onClose={() => setIsAssignTaskOpen(false)}
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAssignTaskOpen(false)}
              className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Save Task
            </button>
          </div>
        }
      >
        <p className="mb-4 text-sm text-slate-600">
          Form fields match backend payload expected by
          <span className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
            POST /api/tasks
          </span>
          .
        </p>

        <form className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">Title</span>
            <input
              name="title"
              value={taskForm.title}
              onChange={handleTaskInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">
              Description
            </span>
            <textarea
              name="description"
              rows={3}
              value={taskForm.description}
              onChange={handleTaskInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Status</span>
            <select
              name="status"
              value={taskForm.status}
              onChange={handleTaskInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              <option value="pending">pending</option>
              <option value="in_progress">in_progress</option>
              <option value="done">done</option>
              <option value="cancelled">cancelled</option>
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Priority
            </span>
            <select
              name="priority"
              value={taskForm.priority}
              onChange={handleTaskInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Due Date</span>
            <input
              name="dueDate"
              type="date"
              value={taskForm.dueDate}
              onChange={handleTaskInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Assigned To (Employee ID)
            </span>
            <input
              name="assignedTo"
              type="number"
              value={taskForm.assignedTo}
              onChange={handleTaskInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
        </form>
      </Modal>
    </section>
  )
}
