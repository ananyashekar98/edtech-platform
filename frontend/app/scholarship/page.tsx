'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Scholarship() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', exam_target: '', current_status: '' })
  const [submitted, setSubmitted] = useState(false)

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }))

  const handleSubmit = async () => {
    try {
      await fetch('http://localhost:5000/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      setSubmitted(true)
    } catch { setSubmitted(true) }
  }

  if (submitted) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-md">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Application Submitted!</h2>
        <p className="text-gray-500 mb-6">Our team will contact you within 24 hours for the scholarship test details.</p>
        <Link href="/" className="bg-red-700 text-white px-6 py-3 rounded-full font-bold hover:bg-red-800">Back to Home</Link>
      </div>
    </div>
  )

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

      <div className="bg-red-700 text-white py-10 px-4 text-center">
        <h1 className="text-3xl font-bold">🎓 Free Scholarship Program</h1>
        <p className="text-red-200 mt-2">Get up to 100% fee waiver on UPSC coaching programs</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* STEPS */}
        <div className="flex items-center justify-center mb-8 gap-4">
          {[1,2,3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${s <= step ? 'bg-red-700 text-white' : 'bg-gray-200 text-gray-500'}`}>{s}</div>
              <span className={`text-sm ${s <= step ? 'text-red-700 font-semibold' : 'text-gray-400'}`}>
                {s === 1 ? 'Personal Info' : s === 2 ? 'Exam Details' : 'Submit'}
              </span>
              {s < 3 && <div className={`w-12 h-0.5 ${s < step ? 'bg-red-700' : 'bg-gray-200'}`}></div>}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="your@email.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="10-digit mobile number"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input value={form.city} onChange={e => update('city', e.target.value)} placeholder="Your city"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700" />
              </div>
              <button onClick={() => setStep(2)} disabled={!form.name || !form.email || !form.phone}
                className="w-full bg-red-700 text-white py-3 rounded-lg font-bold hover:bg-red-800 disabled:opacity-50">
                Next →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Exam Details</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Exam *</label>
                <select value={form.exam_target} onChange={e => update('exam_target', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700">
                  <option value="">Select exam</option>
                  <option>UPSC CSE 2026</option>
                  <option>UPSC CSE 2027</option>
                  <option>KPSC KAS</option>
                  <option>JKPSC</option>
                  <option>Other State PSC</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Status</label>
                <select value={form.current_status} onChange={e => update('current_status', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-700">
                  <option value="">Select status</option>
                  <option>Fresher</option>
                  <option>1st Attempt</option>
                  <option>2nd Attempt</option>
                  <option>3+ Attempts</option>
                  <option>Prelims Qualified</option>
                </select>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="flex-1 border border-red-700 text-red-700 py-3 rounded-lg font-bold hover:bg-red-50">← Back</button>
                <button onClick={() => setStep(3)} disabled={!form.exam_target}
                  className="flex-1 bg-red-700 text-white py-3 rounded-lg font-bold hover:bg-red-800 disabled:opacity-50">Next →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Confirm & Submit</h2>
              <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2 text-sm">
                <div><span className="font-medium">Name:</span> {form.name}</div>
                <div><span className="font-medium">Email:</span> {form.email}</div>
                <div><span className="font-medium">Phone:</span> {form.phone}</div>
                <div><span className="font-medium">City:</span> {form.city}</div>
                <div><span className="font-medium">Exam:</span> {form.exam_target}</div>
                <div><span className="font-medium">Status:</span> {form.current_status}</div>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-sm text-gray-600">
                ✅ By submitting, you agree to receive calls/messages from InsightsIAS regarding scholarship programs.
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(2)} className="flex-1 border border-red-700 text-red-700 py-3 rounded-lg font-bold">← Back</button>
                <button onClick={handleSubmit} className="flex-1 bg-red-700 text-white py-3 rounded-lg font-bold hover:bg-red-800">Submit Application 🎓</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}