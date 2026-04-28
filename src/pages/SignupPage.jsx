import { AuthCard } from '../components/ui/AuthCard'

const signupFields = [
  {
    name: 'name',
    label: 'Full Name',
    type: 'text',
    placeholder: 'John Doe',
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'john@example.com',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: 'Create password',
  },
  {
    name: 'role',
    label: 'Role',
    type: 'text',
    placeholder: 'Admin / HR / Manager',
  },
]

export function SignupPage() {
  return (
    <AuthCard
      title="Signup"
      subtitle="Use this page later for /api/auth/register (permission protected)."
      fields={signupFields}
      submitLabel="Create account"
      helperText="UI only: this screen is prepared for classroom integration practice."
    />
  )
}
