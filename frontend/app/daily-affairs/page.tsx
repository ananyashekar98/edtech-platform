'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const categories = ['All', 'Today Headlines', 'Editorials', 'Economy', 'Polity', 'Environment', 'Science & Technology', 'International Relations']

export default function DailyAffairs() {
  const [articles, setArticles] = useState<any[]>([])
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const url = `http://localhost:5000/api/articles?page=${page}&category=${category}&search=${search}`
    fetch(url).then(r => r.json()).then(d => {
      setArticles(d.articles || [])
      setTotal(d.pages || 1)
    })
  }, [category, search, page])

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center text-white font-bold text-lg">I</div>
            <div>
              <div className="text-red-700 font-bold text-xl">InsightsIAS</div>
              <div className="text-gray-500 text-xs">Best UPSC Coaching</div>
            </div>
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="hover:text-red-700">Home</Link>
            <Link href="/daily-affairs" className="text-red-700 font-bold">Current Affairs</Link>
            <Link href="/scholarship" className="hover:text-red-700">Scholarship</Link>
            <Link href="/login" className="bg-red-700 text-white px-4 py-2 rounded-full hover:bg-red-800">Login</Link>
          </div>
        </div>
        <div className="bg-red-700 text-white text-sm">
          <div className="max-w-7xl mx-auto px-4 py-2 flex gap-6 overflow-x-auto">
            {[
              { name: 'About UPSC', href: '/daily-affairs' },
              { name: 'Free Initiatives', href: '/daily-affairs' },
              { name: 'Downloads', href: '/daily-affairs' },
              { name: 'Test Series', href: '/scholarship' },
              { name: 'Toppers', href: '/daily-affairs' },
              { name: 'Instapedia', href: '/daily-affairs' },
            ].map(item => (
              <Link key={item.name} href={item.href} className="whitespace-nowrap hover:text-red-200">{item.name}</Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="bg-red-700 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold">Daily Current Affairs</h1>
          <p className="text-red-200 mt-1">Stay updated with daily UPSC-relevant news and analysis</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-red-700"
          />
          <button className="bg-red-700 text-white px-6 py-2 rounded-lg hover:bg-red-800">Search</button>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 flex-wrap">
          {categories.map(cat => (
            <button key={cat}
              onClick={() => { setCategory(cat === 'All' ? '' : cat); setPage(1) }}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${
                (cat === 'All' && !category) || cat === category
                  ? 'bg-red-700 text-white'
                  : 'bg-white border border-red-200 text-red-700 hover:bg-red-700 hover:text-white'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {articles.length === 0 ? (
              <div className="text-center text-gray-400 py-16">No articles found</div>
            ) : articles.map((article: any) => (
              <Link key={article.id} href={`/daily-affairs/${article.slug}`}
                className="block bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition p-5 group">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full">{article.category}</span>
                  <span className="text-gray-400 text-xs">{new Date(article.published_at).toLocaleDateString('en-IN', {day:'numeric',month:'long',year:'numeric'})}</span>
                </div>
                <h2 className="font-bold text-gray-800 text-lg group-hover:text-red-700 transition mb-2">{article.title}</h2>
                <p className="text-gray-500 text-sm line-clamp-2">{article.excerpt}</p>
                <div className="text-red-700 text-sm font-semibold mt-3">Read Full Article →</div>
              </Link>
            ))}

            <div className="flex gap-2 justify-center mt-8">
              {Array.from({length: total}, (_, i) => i+1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-full text-sm font-medium ${p === page ? 'bg-red-700 text-white' : 'bg-white border border-gray-300 hover:border-red-700'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-red-700 text-white rounded-xl p-5">
              <h3 className="font-bold text-lg mb-3">📚 Free Resources</h3>
              <div className="space-y-2 text-sm">
                {[
                  { name: 'Daily Current Affairs', href: '/daily-affairs' },
                  { name: 'Editorials Analysis', href: '/daily-affairs?category=Editorials' },
                  { name: 'Secure Mains Writing', href: '/daily-affairs' },
                  { name: 'Current Affairs Quiz', href: '/daily-affairs' },
                  { name: 'Static Quiz', href: '/daily-affairs' },
                ].map(item => (
                  <Link key={item.name} href={item.href} className="flex items-center gap-2 hover:text-red-200">
                    <span>→</span><span>{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="bg-white border border-red-100 rounded-xl p-5">
              <h3 className="font-bold text-gray-800 mb-3">🎯 Quick Links</h3>
              <div className="space-y-2 text-sm text-gray-600">
                {[
                  { name: 'UPSC Syllabus', href: '/daily-affairs' },
                  { name: 'Previous Year Papers', href: '/daily-affairs' },
                  { name: 'Topper Answer Copies', href: '/daily-affairs' },
                  { name: 'Mock Tests', href: '/scholarship' },
                  { name: 'Scholarship Test', href: '/scholarship' },
                ].map(item => (
                  <Link key={item.name} href={item.href} className="block hover:text-red-700 py-1 border-b border-gray-100">{item.name}</Link>
                ))}
              </div>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-800 mb-2">🏆 Apply for Scholarship</h3>
              <p className="text-sm text-gray-600 mb-3">Get up to 100% fee waiver on UPSC courses</p>
              <Link href="/scholarship" className="block bg-red-700 text-white text-center py-2 rounded-lg hover:bg-red-800 text-sm font-semibold">Apply Now</Link>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
          © 2026 InsightsIAS. All rights reserved. | Best UPSC Coaching in India
        </div>
      </footer>
    </div>
  )
}