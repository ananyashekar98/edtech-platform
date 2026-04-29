'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [data, setData] = useState<any>(null)
  const [name, setName] = useState('')
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const storedName = localStorage.getItem('name')
    if (!token) { router.push('/login'); return }
    if (storedName) setName(storedName)
    fetch('http://localhost:5000/api/dashboard', {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()).then(setData).catch(() => {})
  }, [])

  const logout = () => {
    localStorage.clear()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center text-white font-bold">I</div>
            <div className="text-red-700 font-bold text-xl">InsightsIAS</div>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 text-sm">👋 {name}</span>
            <button onClick={logout} className="bg-red-700 text-white px-4 py-2 rounded-full text-sm hover:bg-red-800">Logout</button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Dashboard</h1>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Tests Taken', value: '12', icon: '📝' },
            { label: 'Avg Score', value: '78%', icon: '🎯' },
            { label: 'Articles Read', value: '45', icon: '📰' },
            { label: 'Study Streak', value: '7 days', icon: '🔥' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm p-5 text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-red-700">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* TEST SCORES */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span>📊</span> Recent Test Scores
            </h2>
            <div className="space-y-3">
              {(data?.tests || [
                { name: 'UPSC Prelims Mock 1', score: 87, date: '2026-04-01' },
                { name: 'Current Affairs Quiz', score: 92, date: '2026-04-10' },
                { name: 'Static GK Test', score: 74, date: '2026-04-15' },
              ]).map((test: any) => (
                <div key={test.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-800 text-sm">{test.name}</div>
                    <div className="text-gray-400 text-xs">{test.date}</div>
                  </div>
                  <div className={`font-bold text-lg ${test.score >= 80 ? 'text-green-600' : test.score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {test.score}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="font-bold text-gray-800 mb-4">⚡ Quick Access</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Daily Affairs', icon: '📰', href: '/daily-affairs' },
                { label: 'Mock Tests', icon: '📝', href: '#' },
                { label: 'Scholarship', icon: '🎓', href: '/scholarship' },
                { label: 'Study Plan', icon: '📅', href: '#' },
              ].map(item => (
                <Link key={item.label} href={item.href}
                  className="flex items-center gap-3 p-4 border border-gray-100 rounded-xl hover:border-red-200 hover:bg-red-50 transition">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium text-gray-700 text-sm">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}