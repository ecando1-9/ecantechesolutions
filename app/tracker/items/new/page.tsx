'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewAlmItemPage() {
  const router = useRouter()
  const [users, setUsers] = useState<any[]>([])
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    title: '',
    description: '',
    item_type: 'Bug',
    severity: 'Medium',
    priority: 'Medium',
    project_code: 'CORE',
    module_component: 'General',
    environment: 'Staging',
    steps_to_reproduce: '',
    expected_behavior: '',
    actual_behavior: '',
    test_case_ref: '',
    target_release: 'v1.4.0',
    assigned_to: 'Unassigned',
    assigned_to_email: ''
  })

  useEffect(() => {
    const stored = localStorage.getItem('alm_user')
    if (stored) {
      try {
        setCurrentUser(JSON.parse(stored))
      } catch {}
    }

    // Fetch team users for assignment dropdown
    fetch('/api/tracker/users')
      .then(res => res.json())
      .then(data => setUsers(data.users || []))
      .catch(() => {})
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const selectedUserObj = users.find(u => u.name === form.assigned_to)

      const payload = {
        ...form,
        reported_by: currentUser?.name || 'Employee',
        reported_by_email: currentUser?.email || 'employee@ecantechesolutions.com',
        assigned_to_email: selectedUserObj ? selectedUserObj.email : ''
      }

      const res = await fetch('/api/tracker/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to log ALM item')
      }

      router.push(`/tracker/items/${data.item.id}`)
    } catch (err: any) {
      setError(err.message || 'Error creating item')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Report New ALM Item</h1>
          <p className="text-xs text-slate-400 mt-1">
            Create a new Bug, Defect, Feature Request (RFE), Test Finding, or Task item.
          </p>
        </div>
        <Link href="/tracker/items" className="text-xs text-slate-400 hover:text-white transition">
          ← Back to Items
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
            {error}
          </div>
        )}

        {/* Title */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Item Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Payment Gateway API timeout on checkout retry"
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none"
          />
        </div>

        {/* Key Classifications Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Item Classification</label>
            <select
              value={form.item_type}
              onChange={e => setForm({ ...form, item_type: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
            >
              <option value="Bug">Bug (Code Issue)</option>
              <option value="Defect">Defect (System Flaw)</option>
              <option value="Request for Enhancement">Request for Enhancement (RFE)</option>
              <option value="Test Finding">Test Finding (QA Discovery)</option>
              <option value="Task">Task (Engineering Work)</option>
              <option value="Change Request">Change Request</option>
              <option value="Duplicate">Duplicate Flag</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Severity Level</label>
            <select
              value={form.severity}
              onChange={e => setForm({ ...form, severity: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
              <option value="Blocker">Blocker (Stops Release)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Priority</label>
            <select
              value={form.priority}
              onChange={e => setForm({ ...form, priority: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent (Immediate Fix)</option>
            </select>
          </div>
        </div>

        {/* Environment, Module, Assignee Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Module / Component</label>
            <input
              type="text"
              value={form.module_component}
              onChange={e => setForm({ ...form, module_component: e.target.value })}
              placeholder="e.g. Billing & Payments, Auth, UI"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Target Environment</label>
            <select
              value={form.environment}
              onChange={e => setForm({ ...form, environment: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
            >
              <option value="Production">Production</option>
              <option value="Staging">Staging</option>
              <option value="QA">QA</option>
              <option value="Development">Development</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Assign To Employee</label>
            <select
              value={form.assigned_to}
              onChange={e => setForm({ ...form, assigned_to: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
            >
              <option value="Unassigned">Unassigned</option>
              {users.map(u => (
                <option key={u.id} value={u.name}>{u.name} ({u.role})</option>
              ))}
            </select>
          </div>
        </div>

        {/* References & Target Release */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Test Case Ref / Finding ID</label>
            <input
              type="text"
              value={form.test_case_ref}
              onChange={e => setForm({ ...form, test_case_ref: e.target.value })}
              placeholder="e.g. TC-104 or QA-FINDING-02"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Target Release Milestone</label>
            <input
              type="text"
              value={form.target_release}
              onChange={e => setForm({ ...form, target_release: e.target.value })}
              placeholder="e.g. v1.4.0 or Q3 Sprint 2"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Detailed Description *</label>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            placeholder="Provide concise details about the issue or request..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none"
          />
        </div>

        {/* Steps, Expected, Actual */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Steps to Reproduce</label>
            <textarea
              rows={3}
              value={form.steps_to_reproduce}
              onChange={e => setForm({ ...form, steps_to_reproduce: e.target.value })}
              placeholder="1. Go to page...&#10;2. Click button...&#10;3. Observe crash"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Expected Behavior</label>
            <textarea
              rows={3}
              value={form.expected_behavior}
              onChange={e => setForm({ ...form, expected_behavior: e.target.value })}
              placeholder="What should happen under normal operation..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Actual Behavior</label>
            <textarea
              rows={3}
              value={form.actual_behavior}
              onChange={e => setForm({ ...form, actual_behavior: e.target.value })}
              placeholder="What actually occurred during test..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
          <Link href="/tracker/items" className="px-4 py-2.5 rounded-xl border border-slate-800 text-slate-300 text-xs hover:bg-slate-800 transition font-medium">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
          >
            {loading ? 'Submitting...' : 'Submit ALM Item'}
          </button>
        </div>
      </form>
    </div>
  )
}
