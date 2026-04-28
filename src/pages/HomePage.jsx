import { FeatureCard } from '../components/ui/FeatureCard'
import { Link } from 'react-router-dom'

const featureCards = [
  {
    title: 'Auth Module',
    description:
      'User authentication and profile routes available on the backend.',
    endpoints: ['POST /api/auth/login', 'POST /api/auth/register', 'GET /api/auth/me'],
  },
  {
    title: 'Employees Module',
    description: 'Employee listing, details, and updates with permissions.',
    endpoints: [
      'GET /api/employees',
      'GET /api/employees/:id',
      'PATCH /api/employees/:id',
    ],
  },
  {
    title: 'Tasks Module',
    description: 'Task CRUD routes available for teaching API integration.',
    endpoints: [
      'GET /api/tasks',
      'GET /api/tasks/:id',
      'POST /api/tasks',
      'PATCH /api/tasks/:id',
      'DELETE /api/tasks/:id',
    ],
  },
  {
    title: 'Attendance Module',
    description:
      'Attendance listing and CRUD flows with month/year query support.',
    endpoints: [
      'GET /api/attendance',
      'GET /api/attendance/:id',
      'POST /api/attendance',
      'PATCH /api/attendance/:id',
      'DELETE /api/attendance/:id',
    ],
  },
]

export function HomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5 sm:p-6">
        <h1 className="text-2xl font-bold text-indigo-900 sm:text-3xl">
          Employee Management Teaching UI
        </h1>
        <p className="mt-2 text-sm text-indigo-800 sm:text-base">
          This frontend is intentionally UI only. Students can integrate forms
          and API calls step by step.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            to="/employees"
            className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Go to Employees
          </Link>
          <Link
            to="/attendance"
            className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-100"
          >
            Go to Attendance
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {featureCards.map((feature) => (
          <FeatureCard
            key={feature.title}
            title={feature.title}
            description={feature.description}
            endpoints={feature.endpoints}
          />
        ))}
      </div>
    </section>
  )
}
