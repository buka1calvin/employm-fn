import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { Modal } from '../components/ui/Modal'

const demoTasks = [
  { title: 'Prepare monthly report', priority: 'High', status: 'In Progress' },
  { title: 'Review leave requests', priority: 'Medium', status: 'Pending' },
  { title: 'Update employee records', priority: 'Low', status: 'Completed' },
]

export function EmployeeDetailsPage() {
  // Small hook example for students: read route parameter from URL.
  const { id } = useParams()
  const [isAssignTaskOpen, setIsAssignTaskOpen] = useState(false)
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    dueDate: '',
    assignedTo: id ?? '',
  })

  function handleTaskInputChange(event) {
    const { name, value } = event.target
    setTaskForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
          Employee Profile
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Employee #{id}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          UI-only detail page showing employee information and task list.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Basic Information
          </h2>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            <p>
              <span className="font-medium text-slate-900">Name:</span> Demo
              Employee
            </p>
            <p>
              <span className="font-medium text-slate-900">Department:</span>{' '}
              Human Resources
            </p>
            <p>
              <span className="font-medium text-slate-900">Role:</span> Manager
            </p>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Actions</h2>
          <p className="mt-2 text-sm text-slate-600">
            These buttons are visual only for your integration lessons.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Edit Employee
            </button>
            <button
              type="button"
              onClick={() => setIsAssignTaskOpen(true)}
              className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-800"
            >
              Assign Task
            </button>
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Employee Tasks
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Placeholder rows for `/api/tasks` integration exercise.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-3 py-2 font-semibold">Task</th>
                <th className="px-3 py-2 font-semibold">Priority</th>
                <th className="px-3 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {demoTasks.map((task) => (
                <tr key={task.title} className="border-t border-slate-200">
                  <td className="px-3 py-2 text-slate-800">{task.title}</td>
                  <td className="px-3 py-2 text-slate-700">{task.priority}</td>
                  <td className="px-3 py-2 text-slate-700">{task.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Link
        to="/employees"
        className="inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
      >
        Back to employees
      </Link>

      <Modal
        isOpen={isAssignTaskOpen}
        title={`Assign Task to Employee #${id} (UI Only)`}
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
          Task form shape follows backend create payload for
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
