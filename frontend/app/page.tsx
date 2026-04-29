'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

const newsItems = [
  '🔴 UPSC Prelims 2026 Notification Released | Apply Now',
  '📚 Daily Current Affairs – 29 April 2026 Published',
  '🏆 200+ Students Clear UPSC 2025 from InsightsIAS',
  '⚡ Free Scholarship Test – Register Now',
  '📝 Insta 75 Days Revision Plan for Prelims 2026 Launched',
]

const exams = [
  { name: 'UPSC CSE', icon: '🏛️', desc: 'Civil Services Exam', color: 'bg-red-700' },
  { name: 'UPSC Prelims', icon: '📋', desc: 'Prelims Test Series', color: 'bg-red-600' },
  { name: 'UPSC Mains', icon: '✍️', desc: 'Mains Answer Writing', color: 'bg-red-800' },
  { name: 'KPSC KAS', icon: '🌟', desc: 'Karnataka State Service', color: 'bg-red-700' },
  { name: 'Current Affairs', icon: '📰', desc: 'Daily News Analysis', color: 'bg-red-600' },
  { name: 'Mock Tests', icon: '🎯', desc: 'Practice Test Series', color: 'bg-red-800' },
]

const categories = [
  'Today Headlines', 'Editorials', 'Economy', 'Polity',
  'Environment', 'Science & Technology', 'International Relations',
]

export default function Home() {
  const [articles, setArticles] = useState<any[]>([])
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 })

  useEffect(() => {
    fetch('http://localhost:5000/api/articles?page=1')
      .then(r => r.json())
      .then(d => setArticles(d.articles || []))
      .catch(() => {})
  }, [])

  useEffect(() => {
    const target = new Date('2026-06-15T00:00:00')
    const timer = setInterval(() => {
      const now = new Date()
      const diff = target.getTime() - now.getTime()
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff % 86400000) / 3600000),
          mins: Math.floor((diff % 3600000) / 60000),
          secs: Math.floor((diff % 60000) / 1000),
        })
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* TOP BAR */}
      <div className="bg-gray-900 text-white text-xs py-1 px-4 flex justify-between">
        <span>📞 08069405205 | Bangalore | Delhi | Hyderabad</span>
        <span>Follow us: Facebook | Telegram | YouTube</span>
      </div>

      {/* NAVBAR */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center text-white font-bold text-lg">I</div>
            <div>
              <div className="text-red-700 font-bold text-xl leading-tight">InsightsIAS</div>
              <div className="text-gray-500 text-xs">Best UPSC Coaching</div>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            <Link href="/" className="hover:text-red-700">Home</Link>
            <Link href="/daily-affairs" className="hover:text-red-700">Current Affairs</Link>
            <Link href="/courses" className="hover:text-red-700">Courses</Link>
            <Link href="/scholarship" className="hover:text-red-700">Scholarship</Link>
            <Link href="/login" className="bg-red-700 text-white px-4 py-2 rounded-full hover:bg-red-800 transition">Login</Link>
          </div>
        </div>
        {/* NAV LINKS BAR */}
        <div className="bg-red-700 text-white text-sm">
          <div className="max-w-7xl mx-auto px-4 flex gap-6 overflow-x-auto py-2">
            {['About UPSC','Free Initiatives','Downloads','Test Series','Toppers','Instapedia'].map(item => (
              <span key={item} className="whitespace-nowrap cursor-pointer hover:text-red-200">{item}</span>
            ))}
          </div>
        </div>
      </nav>

      {/* NEWS TICKER */}
      <div className="bg-red-700 text-white py-2 flex items-center">
        <span className="bg-white text-red-700 font-bold px-3 py-1 text-xs mr-3 shrink-0">LIVE</span>
        <div className="marquee-container flex-1">
          <div className="marquee-content text-sm">
            {newsItems.join('   |   ')}
          </div>
        </div>
      </div>

      {/* HERO */}
      <div className="bg-gradient-to-r from-red-900 via-red-700 to-red-600 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-red-200 text-sm font-semibold mb-2">INDIA'S #1 UPSC PLATFORM</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Master Your Future with <span className="text-yellow-300">InsightsIAS</span>
            </h1>
            <p className="text-red-100 text-lg mb-6">Free Daily Current Affairs • Mock Tests • Scholarship Programs • 200+ UPSC Selections</p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/daily-affairs" className="bg-white text-red-700 font-bold px-6 py-3 rounded-full hover:bg-red-50 transition">
                📰 Daily Affairs
              </Link>
              <Link href="/scholarship" className="border-2 border-white text-white font-bold px-6 py-3 rounded-full hover:bg-white hover:text-red-700 transition">
                🎓 Apply Scholarship
              </Link>
            </div>
          </div>
          {/* COUNTDOWN */}
          <div className="bg-white bg-opacity-10 backdrop-blur rounded-2xl p-6 text-center">
            <div className="text-yellow-300 font-bold text-lg mb-2">⏰ UPSC Prelims 2026 Countdown</div>
            <div className="text-red-200 text-sm mb-4">June 15, 2026</div>
            <div className="grid grid-cols-4 gap-2">
              {[['Days', countdown.days], ['Hours', countdown.hours], ['Mins', countdown.mins], ['Secs', countdown.secs]].map(([label, val]) => (
                <div key={label} className="bg-white bg-opacity-20 rounded-xl p-3">
                  <div className="text-3xl font-bold text-white">{String(val).padStart(2,'0')}</div>
                  <div className="text-red-200 text-xs">{label}</div>
                </div>
              ))}
            </div>
            <Link href="/scholarship" className="mt-4 block bg-yellow-400 text-red-900 font-bold py-2 rounded-full hover:bg-yellow-300 transition">
              Apply for Free Scholarship
            </Link>
          </div>
        </div>
      </div>

      {/* EXAM CATEGORIES */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Explore Our Programs</h2>
        <div className="w-16 h-1 bg-red-700 mb-6"></div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {exams.map(exam => (
            <div key={exam.name} className={`${exam.color} text-white rounded-xl p-4 text-center cursor-pointer hover:opacity-90 transition shadow`}>
              <div className="text-3xl mb-2">{exam.icon}</div>
              <div className="font-bold text-sm">{exam.name}</div>
              <div className="text-xs text-red-100 mt-1">{exam.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* DAILY CURRENT AFFAIRS */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Daily Current Affairs</h2>
              <div className="w-16 h-1 bg-red-700 mt-2"></div>
            </div>
            <Link href="/daily-affairs" className="text-red-700 font-semibold hover:underline text-sm">View All →</Link>
          </div>

          {/* CATEGORIES */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {categories.map(cat => (
              <Link key={cat} href={`/daily-affairs?category=${encodeURIComponent(cat)}`}
                className="whitespace-nowrap bg-white border border-red-200 text-red-700 px-3 py-1 rounded-full text-sm hover:bg-red-700 hover:text-white transition">
                {cat}
              </Link>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.length > 0 ? articles.slice(0, 6).map((article: any) => (
              <Link key={article.id} href={`/daily-affairs/${article.slug}`}
                className="bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden group">
                <div className="h-2 bg-red-700"></div>
                <div className="p-5">
                  <span className="bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full">{article.category}</span>
                  <h3 className="font-bold text-gray-800 mt-3 mb-2 group-hover:text-red-700 transition line-clamp-2">{article.title}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2">{article.excerpt}</p>
                  <div className="text-red-700 text-sm font-semibold mt-3">Read More →</div>
                </div>
              </Link>
            )) : (
              <div className="col-span-3 text-center text-gray-400 py-8">Loading articles...</div>
            )}
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="bg-red-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[['200+', 'UPSC Selections 2025'], ['50,000+', 'Active Students'], ['10+', 'Years Experience'], ['Free', 'Study Material']].map(([num, label]) => (
            <div key={label}>
              <div className="text-4xl font-bold text-yellow-300">{num}</div>
              <div className="text-red-100 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-red-400 font-bold text-xl mb-3">InsightsIAS</div>
            <p className="text-gray-400 text-sm">India's leading UPSC coaching platform with free study material and daily current affairs.</p>
          </div>
          <div>
            <div className="font-semibold mb-3">Quick Links</div>
            <div className="space-y-2 text-gray-400 text-sm">
              {['Daily Current Affairs', 'Mock Tests', 'Scholarship', 'Courses'].map(l => (
                <div key={l} className="hover:text-red-400 cursor-pointer">{l}</div>
              ))}
            </div>
          </div>
          <div>
            <div className="font-semibold mb-3">Exams</div>
            <div className="space-y-2 text-gray-400 text-sm">
              {['UPSC CSE', 'KPSC KAS', 'JKPSC', 'IFoS'].map(l => (
                <div key={l} className="hover:text-red-400 cursor-pointer">{l}</div>
              ))}
            </div>
          </div>
          <div>
            <div className="font-semibold mb-3">Contact</div>
            <div className="text-gray-400 text-sm space-y-2">
              <div>📞 08069405205</div>
              <div>📍 Bangalore | Delhi | Hyderabad</div>
              <div>✉️ info@insightsias.com</div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-4 text-center text-gray-500 text-sm">
          © 2026 InsightsIAS. All rights reserved.
        </div>
      </footer>
    </div>
  )
}