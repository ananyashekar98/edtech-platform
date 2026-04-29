'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function ArticlePage() {
  const params = useParams()
  const [article, setArticle] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:5000/api/articles/${params.slug}`)
      .then(r => r.json())
      .then(d => { setArticle(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [params.slug])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="text-red-700 text-xl">Loading...</div></div>
  if (!article) return <div className="min-h-screen flex items-center justify-center"><div className="text-gray-500">Article not found</div></div>

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center text-white font-bold">I</div>
            <div className="text-red-700 font-bold text-xl">InsightsIAS</div>
          </Link>
          <div className="flex gap-4 text-sm">
            <Link href="/" className="hover:text-red-700">Home</Link>
            <Link href="/daily-affairs" className="text-red-700 font-bold">Current Affairs</Link>
            <Link href="/scholarship" className="hover:text-red-700">Scholarship</Link>
            <Link href="/login" className="bg-red-700 text-white px-4 py-2 rounded-full">Login</Link>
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

      <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="mb-4">
            <Link href="/daily-affairs" className="text-red-700 text-sm hover:underline">← Back to Current Affairs</Link>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-red-700 text-white text-xs font-bold px-3 py-1 rounded-full">{article.category}</span>
            <span className="text-gray-400 text-sm">{new Date(article.published_at).toLocaleDateString('en-IN', {day:'numeric',month:'long',year:'numeric'})}</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">{article.title}</h1>
          <div className="w-20 h-1 bg-red-700 mb-6"></div>
          <div className="prose max-w-none text-gray-700 leading-relaxed text-lg whitespace-pre-line">
            {article.body}
          </div>
          {article.tags && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <span className="text-gray-500 text-sm">Tags: </span>
              {article.tags.split(',').map((tag: string) => (
                <span key={tag} className="inline-block bg-red-50 text-red-700 text-xs px-2 py-1 rounded mr-2 mt-1">{tag.trim()}</span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-red-700 text-white rounded-xl p-5">
            <h3 className="font-bold mb-3">📚 Free Resources</h3>
            <div className="space-y-2 text-sm">
              {[
                { name: 'Daily Current Affairs', href: '/daily-affairs' },
                { name: 'Editorials', href: '/daily-affairs?category=Editorials' },
                { name: 'Mains Writing', href: '/daily-affairs' },
                { name: 'CA Quiz', href: '/daily-affairs' },
              ].map(item => (
                <Link key={item.name} href={item.href} className="block hover:text-red-200">→ {item.name}</Link>
              ))}
            </div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-800 mb-2">🎓 Free Scholarship</h3>
            <p className="text-sm text-gray-600 mb-3">Apply for UPSC scholarship program</p>
            <Link href="/scholarship" className="block bg-red-700 text-white text-center py-2 rounded-lg text-sm font-semibold hover:bg-red-800">Apply Now</Link>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-3">🎯 Quick Links</h3>
            <div className="space-y-2 text-sm text-gray-600">
              {[
                { name: 'UPSC Syllabus', href: '/daily-affairs' },
                { name: 'Previous Year Papers', href: '/daily-affairs' },
                { name: 'Mock Tests', href: '/scholarship' },
                { name: 'Scholarship Test', href: '/scholarship' },
              ].map(item => (
                <Link key={item.name} href={item.href} className="block hover:text-red-700 py-1 border-b border-gray-100">{item.name}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
          © 2026 InsightsIAS. All rights reserved.
        </div>
      </footer>
    </div>
  )
}