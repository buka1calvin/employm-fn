import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { Modal } from '../components/ui/Modal'
import { register } from '../services/auth/auth'
import { getEmployees } from '../services/employees/employees'

export function EmployeesPage() {
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false)
  const [employees, setEmployees] = useState([])
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(true)
  const [isSavingEmployee, setIsSavingEmployee] = useState(false)
  const [employeeForm, setEmployeeForm] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    department: '',
    position: '',
    hireDate: '',
    roleId: '',
  })

  function handleEmployeeInputChange(event) {
    const { name, value } = event.target
    setEmployeeForm((prev) => ({ ...prev, [name]: value }))
  }

  const resetEmployeeForm = () => {
    setEmployeeForm({
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      phone: '',
      department: '',
      position: '',
      hireDate: '',
      roleId: '',
    })
  }

  const loadEmployees = async () => {
    try {
      setIsLoadingEmployees(true)
      const rows = await getEmployees()
      setEmployees(rows)
    } catch (error) {
      toast.error(error.message || 'Failed to load employees')
    } finally {
      setIsLoadingEmployees(false)
    }
  }

  useEffect(() => {
    const initializeEmployees = async () => {
      await loadEmployees()
    }
    void initializeEmployees()
  }, [])

  const handleAddEmployee = async (event) => {
    event.preventDefault()
    setIsSavingEmployee(true)

    try {
      await register({
        ...employeeForm,
        roleId: Number(employeeForm.roleId),
      })
      toast.success('Employee added successfully')
      setIsAddEmployeeOpen(false)
      resetEmployeeForm()
      await loadEmployees()
    } catch (error) {
      toast.error(error.message || 'Failed to add employee')
    } finally {
      setIsSavingEmployee(false)
    }
  }

  return (
    <section className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Employees</h1>
            <p className="mt-2 text-sm text-slate-600">
              Real employee list from backend with add employee integration.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAddEmployeeOpen(true)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Add Employee
          </button>
        </div>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Profile</th>
              </tr>
            </thead>
            <tbody>
              {isLoadingEmployees ? (
                <tr className="border-t border-slate-200">
                  <td className="px-4 py-4 text-slate-600" colSpan={4}>
                    Loading employees...
                  </td>
                </tr>
              ) : employees.length === 0 ? (
                <tr className="border-t border-slate-200">
                  <td className="px-4 py-4 text-slate-600" colSpan={4}>
                    No employees found.
                  </td>
                </tr>
              ) : (
                employees.map((employee) => (
                  <tr key={employee.id} className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {employee.firstName} {employee.lastName}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{employee.roleName}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {employee.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/employees/${employee.id}`}
                        className="inline-block rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
                      >
                        Open details
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        isOpen={isAddEmployeeOpen}
        title="Add Employee"
        onClose={() => {
          setIsAddEmployeeOpen(false)
          resetEmployeeForm()
        }}
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setIsAddEmployeeOpen(false)
                resetEmployeeForm()
              }}
              className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="add-employee-form"
              disabled={isSavingEmployee}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              {isSavingEmployee ? 'Saving...' : 'Save Employee'}
            </button>
          </div>
        }
      >
        <p className="mb-4 text-sm text-slate-600">
          Employee is created through admin-only register endpoint:
          <span className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">
            /api/auth/register
          </span>
          .
        </p>

        <form
          id="add-employee-form"
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={handleAddEmployee}
        >
          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">Email</span>
            <input
              name="email"
              type="email"
              value={employeeForm.email}
              onChange={handleEmployeeInputChange}
              placeholder="employee@company.com"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">
              Password
            </span>
            <input
              name="password"
              type="password"
              value={employeeForm.password}
              onChange={handleEmployeeInputChange}
              placeholder="At least 8 characters"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              First Name
            </span>
            <input
              name="firstName"
              value={employeeForm.firstName}
              onChange={handleEmployeeInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Last Name
            </span>
            <input
              name="lastName"
              value={employeeForm.lastName}
              onChange={handleEmployeeInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">Phone</span>
            <input
              name="phone"
              value={employeeForm.phone}
              onChange={handleEmployeeInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Department
            </span>
            <input
              name="department"
              value={employeeForm.department}
              onChange={handleEmployeeInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Position
            </span>
            <input
              name="position"
              value={employeeForm.position}
              onChange={handleEmployeeInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">
              Hire Date
            </span>
            <input
              name="hireDate"
              type="date"
              value={employeeForm.hireDate}
              onChange={handleEmployeeInputChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>

          <label className="text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-slate-700">Role ID</span>
            <input
              name="roleId"
              type="number"
              value={employeeForm.roleId}
              onChange={handleEmployeeInputChange}
              placeholder="Example: 1"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
        </form>
      </Modal>
    </section>
  )
}
