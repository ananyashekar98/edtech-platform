'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Admin() {
  const [articles, setArticles] = useState<any[]>([])
  const [form, setForm] = useState({ title: '', category: '', tags: '', body: '' })
  const [message, setMessage] = useState('')
  const [tab, setTab] = useState('list')
  const router = useRouter()

  useEffect(() => {
    const role = localStorage.getItem('role')
    if (role !== 'admin') { router.push('/login'); return }
    fetchArticles()
  }, [])

  const fetchArticles = () => {
    fetch('http://localhost:5000/api/articles')
      .then(r => r.json())
      .then(d => setArticles(d.articles || []))
  }

  const handlePublish = async () => {
    const token = localStorage.getItem('token')
    const res = await fetch('http://localhost:5000/api/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(form)
    })
    if (res.ok) {
      setMessage('✅ Article published successfully!')
      setForm({ title: '', category: '', tags: '', body: '' })
      fetchArticles()
      setTimeout(() => setMessage(''), 3000)
    } else {
      setMessage('❌ Failed to publish article')
    }
  }

  const categories = ['Today Headlines', 'Editorials', 'Economy', 'Polity', 'Environment', 'Science & Technology', 'International Relations']

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center text-white font-bold">I</div>
            <div>
              <div className="text-red-700 font-bold text-xl">InsightsIAS</div>
              <div className="text-gray-400 text-xs">Admin Panel</div>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-gray-600 text-sm hover:text-red-700">Dashboard</Link>
            <button onClick={() => { localStorage.clear(); router.push('/') }}
              className="bg-red-700 text-white px-4 py-2 rounded-full text-sm hover:bg-red-800">Logout</button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">⚙️ Admin Panel</h1>

        {/* TABS */}
        <div className="flex gap-4 mb-6">
          <button onClick={() => setTab('list')}
            className={`px-6 py-2 rounded-full font-semibold text-sm ${tab === 'list' ? 'bg-red-700 text-white' : 'bg-white border border-red-200 text-red-700'}`}>
            📋 All Articles ({articles.length})
          </button>
          <button onClick={() => setTab('create')}
            className={`px-6 py-2 rounded-full font-semibold text-sm ${tab === 'create' ? 'bg-red-700 text-white' : 'bg-white border border-red-200 text-red-700'}`}>
            ✏️ Write New Article
          </button>
        </div>

        {tab === 'list' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-red-700 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((a: any) => (
                  <tr key={a.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{a.title}</td>
                    <td className="px-4 py-3">
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">{a.category}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-400">{new Date(a.published_at).toLocaleDateString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <Link href={`/daily-affairs/${a.slug}`} className="text-red-700 hover:underline text-xs">View →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'create' && (
          <div className="bg-white rounded-xl shadow-sm p-8 max-w-3xl">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Write New Article</h2>
            {message && <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg">{message}</div>}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Article Title *</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                  placeholder="Enter article title"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700">
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
                <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})}
                  placeholder="UPSC, Economy, RBI"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Article Content *</label>
                <textarea value={form.body} onChange={e => setForm({...form, body: e.target.value})}
                  placeholder="Write your article content here..."
                  rows={12}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
              </div>
              <button onClick={handlePublish}
                disabled={!form.title || !form.category || !form.body}
                className="bg-red-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-800 disabled:opacity-50">
                🚀 Publish Article
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}