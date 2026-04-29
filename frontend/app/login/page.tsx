'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (res.ok) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('role', data.role)
        localStorage.setItem('name', data.name)
        router.push(data.role === 'admin' ? '/admin' : '/dashboard')
      } else {
        setError(data.error || 'Login failed')
      }
    } catch {
      setError('Server error. Make sure backend is running.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center text-white font-bold">I</div>
            <div className="text-red-700 font-bold text-xl">InsightsIAS</div>
          </Link>
          <Link href="/" className="text-gray-600 hover:text-red-700 text-sm">← Back to Home</Link>
        </div>
      </nav>

      <div className="flex items-center justify-center min-h-[calc(100vh-70px)] px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-red-700 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">I</div>
            <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>
            <p className="text-gray-500 text-sm mt-1">Sign in to your InsightsIAS account</p>
          </div>

          <div className="bg-red-50 border border-red-100 rounded-lg p-4 mb-6 text-sm">
            <div className="font-semibold text-red-700 mb-1">Demo Credentials:</div>
            <div className="text-gray-600">Student: student@insightsias.com / student123</div>
            <div className="text-gray-600">Admin: admin@insightsias.com / admin123</div>
          </div>

          {error && <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">{error}</div>}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
            </div>
            <button onClick={handleLogin} disabled={loading}
              className="w-full bg-red-700 text-white py-3 rounded-lg font-bold hover:bg-red-800 transition disabled:opacity-50">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>

          <div className="text-center mt-6 text-sm text-gray-500">
            Don't have an account? <Link href="/register" className="text-red-700 font-semibold hover:underline">Register Free</Link>
          </div>
        </div>
      </div>
    </div>
  )
}