import { useState } from 'react'
import { Modal } from '../components/ui/Modal'

const attendanceRows = [
  { date: '2026-04-20', employee: 'Amina Yusuf', status: 'Present' },
  { date: '2026-04-20', employee: 'John Carter', status: 'Late' },
  { date: '2026-04-20', employee: 'Sara Ahmed', status: 'Absent' },
  { date: '2026-04-20', employee: 'David Kim', status: 'Present' },
]

export function AttendancePage() {
  const [isAddAttendanceOpen, setIsAddAttendanceOpen] = useState(false)
  const [attendanceForm, setAttendanceForm] = useState({
    employeeId: '',
    workDate: '',
    checkIn: '',
    checkOut: '',
    status: 'present',
    notes: '',
  })

  function handleAttendanceInputChange(event) {
    const { name, value } = event.target
    setAttendanceForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Attendance</h1>
            <p className="mt-2 text-sm text-slate-600">
              UI-only page for attendance list and filter form.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAddAttendanceOpen(true)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Add Attendance
          </button>
        </div>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Filter by Month and Year
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Visual form to practice integrating attendance query later.
        </p>

        <form className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Month</span>
            <input
              type="number"
              placeholder="4"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Year</span>
            <input
              type="number"
              placeholder="2026"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Apply Filter
            </button>
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRows.map((row, index) => (
                <tr key={`${row.employee}-${index}`} className="border-t border-slate-200">
                  <td className="px-4 py-3 text-slate-800">{row.date}</td>
                  <td className="px-4 py-3 text-slate-800">{row.employee}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        isOpen={isAddAttendanceOpen}
        title="Add Attendance (UI Only)"
        onClose={() => setIsAddAttendanceOpen(false)}
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddAttendanceOpen(false)}
              className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Save Attendance
            </button>
          </div>
        }
      >
        <p className="mb-4 text-sm text-slate-600">
          Form fields match backend payload expected by
          <span className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
            /api/attendance
          </span>
          create endpoint.
        </p>

        <form className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Employee ID
            </span>
            <input
              name="employeeId"
              type="number"
              value={attendanceForm.employeeId}
              onChange={handleAttendanceInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Work Date
            </span>
            <input
              name="workDate"
              type="date"
              value={attendanceForm.workDate}
              onChange={handleAttendanceInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Check In
            </span>
            <input
              name="checkIn"
              type="time"
              value={attendanceForm.checkIn}
              onChange={handleAttendanceInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Check Out
            </span>
            <input
              name="checkOut"
              type="time"
              value={attendanceForm.checkOut}
              onChange={handleAttendanceInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">Status</span>
            <select
              name="status"
              value={attendanceForm.status}
              onChange={handleAttendanceInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              <option value="present">present</option>
              <option value="absent">absent</option>
              <option value="leave">leave</option>
              <option value="half_day">half_day</option>
            </select>
          </label>

          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">Notes</span>
            <textarea
              name="notes"
              rows={3}
              value={attendanceForm.notes}
              onChange={handleAttendanceInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
        </form>
      </Modal>
    </section>
  )
}
