import { useState } from 'react'
import FormInput from './FormInput'
import PrimaryButton from './PrimaryButton'
import Spinner from './Spinner'
import Divider from './Divider'
import SocialButtons from './SocialButtons'

function RegisterScreen({ onBack, onRegister, showToast }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)

  const setField = (field) => (value) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleRegister = () => {
    const { name, email, password, confirm } = form
    if (!name.trim()) return showToast('Please enter your full name', 'error')
    if (!email.trim()) return showToast('Please enter your email', 'error')
    if (password.length < 6) return showToast('Password must be at least 6 characters', 'error')
    if (password !== confirm) return showToast('Passwords do not match', 'error')
    if (!agreed) return showToast('Please agree to the Terms of Service', 'error')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onRegister(name.trim())
    }, 1200)
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-white">
      <div className="px-6 pt-10 pb-4">
        <button onClick={onBack} className="mb-4 text-2xl text-gray-600">
          ←
        </button>
        <h1 className="text-3xl font-extrabold text-gray-900">Create your account</h1>
        <p className="mt-1 text-sm text-gray-400">Let&apos;s get started with GradeGuard.</p>
      </div>

      <div className="space-y-3 px-6 pb-10">
        <FormInput icon="👤" placeholder="Full Name" value={form.name} onChange={setField('name')} />
        <FormInput icon="✉️" type="email" placeholder="Email" value={form.email} onChange={setField('email')} />
        <FormInput icon="🔒" placeholder="Password" value={form.password} onChange={setField('password')} secret />
        <FormInput icon="🔒" placeholder="Confirm Password" value={form.confirm} onChange={setField('confirm')} secret />

        <label className="flex cursor-pointer items-start gap-3 pt-1">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-green-600"
          />
          <span className="text-sm text-gray-600">
            I agree to the{' '}
            <button onClick={() => showToast('Terms of Service', 'info')} className="font-semibold text-gg-green">
              Terms of Service
            </button>{' '}
            and{' '}
            <button onClick={() => showToast('Privacy Policy', 'info')} className="font-semibold text-gg-green">
              Privacy Policy.
            </button>
          </span>
        </label>

        <PrimaryButton onClick={handleRegister} disabled={loading} className="text-base">
          {loading ? <Spinner label="Creating account..." /> : 'Register'}
        </PrimaryButton>

        <Divider text="or continue with" />
        <SocialButtons onPress={(label) => showToast(`${label} sign-in coming soon`, 'info')} />

        <p className="mt-1 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <button onClick={onBack} className="font-semibold text-gg-green">
            Log in
          </button>
        </p>
      </div>
    </div>
  )
}

export default RegisterScreen
