'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function TestCasesPage() {
  const [testCases, setTestCases] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  const [form, setForm] = useState({
    title: '',
    module_component: 'General',
    type: 'Functional',
    status: 'Passed',
    steps: '',
    expected_result: ''
  })

  const loadData = () => {
    setLoading(true)
    fetch('/api/tracker/test-cases')
      .then(res => res.json())
      .then(data => setTestCases(data.testCases || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleCreateTestCase = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/tracker/test-cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        setShowModal(false)
        setForm({
          title: '',
          module_component: 'General',
          type: 'Functional',
          status: 'Passed',
          steps: '',
          expected_result: ''
        })
        loadData()
      }
    } catch {}
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">Test Cases & QA Findings Suite</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage test specifications, track test finding failures, and log bugs directly from test runs.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
        >
          <span>+ Add Test Case</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400 text-sm">Loading test suite...</div>
      ) : (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] text-slate-400 uppercase bg-slate-950/80 border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">TC ID</th>
                  <th className="px-4 py-3">Title & Module</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Last Executed By</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {testCases.map(tc => (
                  <tr key={tc.id} className="hover:bg-slate-800/40 transition">
                    <td className="px-4 py-3.5 font-mono font-bold text-indigo-400">{tc.id}</td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-white">{tc.title}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">📦 {tc.module_component}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-semibold">
                        {tc.type}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        tc.status === 'Passed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        tc.status === 'Failed' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                        'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {tc.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-400">
                      {tc.last_run_by || 'QA Tester'}
                    </td>
                    <td className="px-4 py-3.5">
                      {tc.status === 'Failed' && (
                        <Link
                          href={`/tracker/items/new?tc_ref=${tc.id}&title=${encodeURIComponent(`Test Finding Defect: ${tc.title}`)}`}
                          className="bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white px-2.5 py-1 rounded-lg text-[10px] font-bold transition border border-rose-500/30 flex items-center gap-1 w-fit"
                        >
                          <span>🐞 Convert to Bug</span>
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Test Case Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Create Test Specification</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateTestCase} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Test Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Validate Session Expiry Graceful Fallback"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Module</label>
                  <input
                    type="text"
                    value={form.module_component}
                    onChange={e => setForm({ ...form, module_component: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Test Type</label>
                  <select
                    value={form.type}
                    onChange={e => setForm({ ...form, type: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none"
                  >
                    <option value="Functional">Functional</option>
                    <option value="Regression">Regression</option>
                    <option value="Integration">Integration</option>
                    <option value="Security">Security</option>
                    <option value="Performance">Performance</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Test Execution Steps *</label>
                <textarea
                  rows={2}
                  required
                  value={form.steps}
                  onChange={e => setForm({ ...form, steps: e.target.value })}
                  placeholder="1. Step one...&#10;2. Step two..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Expected Result *</label>
                <textarea
                  rows={2}
                  required
                  value={form.expected_result}
                  onChange={e => setForm({ ...form, expected_result: e.target.value })}
                  placeholder="Expected system behavior..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white outline-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold"
                >
                  Save Test Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
