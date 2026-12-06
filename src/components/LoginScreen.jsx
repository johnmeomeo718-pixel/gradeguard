import { useState } from 'react'
import GGLogo from './GGLogo'
import BrandName from './BrandName'
import FormInput from './FormInput'
import PrimaryButton from './PrimaryButton'
import Spinner from './Spinner'
import Divider from './Divider'
import SocialButtons from './SocialButtons'

function LoginScreen({ onLogin, onRegister, showToast }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = () => {
    if (!email.trim()) return showToast('Please enter your email or student ID', 'error')
    if (!password.trim()) return showToast('Please enter your password', 'error')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onLogin()
    }, 1200)
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-white">
      <div className="px-6 pt-10 pb-2">
        <h1 className="text-3xl font-extrabold text-gray-900">Welcome Back!</h1>
        <p className="mt-1 text-sm text-gray-400">Log in to continue to Grade Guard</p>
      </div>

      <div className="flex flex-col items-center py-5">
        <GGLogo size={120} />
        <p className="mt-2 text-center">
          <BrandName />
          <br />
          <span className="text-xs text-gray-400">Track. Plan. Achieve.</span>
        </p>
      </div>

      <div className="space-y-3 px-6 pb-8">
        <FormInput icon="✉️" placeholder="Email or student ID" value={email} onChange={setEmail} />
        <FormInput icon="🔒" placeholder="Password" value={password} onChange={setPassword} secret />

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 accent-green-600"
            />
            <span className="text-xs text-gray-600">Remember Me</span>
          </label>
          <button
            onClick={() => showToast('Password reset email sent!', 'success')}
            className="text-xs font-semibold text-gg-green"
          >
            Forgot Password?
          </button>
        </div>

        <PrimaryButton onClick={handleLogin} disabled={loading} className="text-base">
          {loading ? <Spinner label="Logging in..." /> : 'Log in'}
        </PrimaryButton>

        <Divider text="or continue with" />
        <SocialButtons onPress={(label) => showToast(`${label} sign-in coming soon`, 'info')} />

        <p className="mt-1 text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <button onClick={onRegister} className="font-semibold text-gg-green">
            Register
          </button>
        </p>
      </div>
    </div>
  )
}

export default LoginScreen
