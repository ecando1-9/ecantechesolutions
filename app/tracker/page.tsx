'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AlmDashboard() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/tracker/items')
      .then(res => res.json())
      .then(data => {
        setItems(data.items || [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const totalCount = items.length
  const openCount = items.filter(i => ['New', 'Assigned', 'Reopened'].includes(i.status)).length
  const inProgressCount = items.filter(i => ['In Progress', 'Pending Review'].includes(i.status)).length
  const resolvedCount = items.filter(i => ['Resolved', 'Closed'].includes(i.status)).length
  const criticalCount = items.filter(i => ['Critical', 'Blocker'].includes(i.severity)).length

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-500/10 text-blue-400 border-blue-500/20'
      case 'Assigned': return 'bg-purple-500/10 text-purple-400 border-purple-500/20'
      case 'In Progress': return 'bg-amber-500/10 text-amber-400 border-amber-500/20'
      case 'Pending Review': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
      case 'Resolved': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      case 'Closed': return 'bg-slate-500/10 text-slate-400 border-slate-500/20'
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Blocker':
      case 'Critical': return 'bg-rose-500/20 text-rose-400 border-rose-500/30'
      case 'High': return 'bg-orange-500/20 text-orange-400 border-orange-500/30'
      case 'Medium': return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-900/50 via-slate-900 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">ALM Lifecycle Dashboard</h1>
            <p className="text-sm text-slate-300 mt-1">
              Real-time application lifecycle tracking, defect monitoring, and QA finding insights.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/tracker/items/new"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
            >
              <span>🐞 Report Bug / Defect</span>
            </Link>
            <Link
              href="/tracker/items"
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition"
            >
              View All Items
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Items</div>
          <div className="text-3xl font-extrabold text-white mt-2">{totalCount}</div>
          <div className="text-[11px] text-slate-500 mt-1">All logged ALM artifacts</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
          <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Open Defects</div>
          <div className="text-3xl font-extrabold text-blue-400 mt-2">{openCount}</div>
          <div className="text-[11px] text-slate-500 mt-1">New or Assigned</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
          <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider">In Progress</div>
          <div className="text-3xl font-extrabold text-amber-400 mt-2">{inProgressCount}</div>
          <div className="text-[11px] text-slate-500 mt-1">Under investigation / fix</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
          <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Resolved / Closed</div>
          <div className="text-3xl font-extrabold text-emerald-400 mt-2">{resolvedCount}</div>
          <div className="text-[11px] text-slate-500 mt-1">Verified & completed</div>
        </div>

        <div className="bg-slate-900/80 border border-rose-900/30 rounded-2xl p-4 bg-rose-950/10">
          <div className="text-xs font-semibold text-rose-400 uppercase tracking-wider">Critical / Blocker</div>
          <div className="text-3xl font-extrabold text-rose-400 mt-2">{criticalCount}</div>
          <div className="text-[11px] text-rose-300/60 mt-1">High business impact</div>
        </div>
      </div>

      {/* Item Type Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white">Recent ALM Activity & Defects</h3>
            <Link href="/tracker/items" className="text-xs text-indigo-400 hover:underline font-medium">View Table →</Link>
          </div>

          {loading ? (
            <div className="py-8 text-center text-sm text-slate-500">Loading items...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-[11px] text-slate-400 uppercase bg-slate-950/60 border-b border-slate-800">
                  <tr>
                    <th className="px-3 py-2.5">ID</th>
                    <th className="px-3 py-2.5">Title</th>
                    <th className="px-3 py-2.5">Type</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-3 py-2.5">Severity</th>
                    <th className="px-3 py-2.5">Assignee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {items.slice(0, 5).map(item => (
                    <tr key={item.id} className="hover:bg-slate-800/40 transition">
                      <td className="px-3 py-3 font-mono font-semibold text-indigo-400">
                        <Link href={`/tracker/items/${item.id}`}>{item.id}</Link>
                      </td>
                      <td className="px-3 py-3 font-medium text-slate-200">
                        <Link href={`/tracker/items/${item.id}`} className="hover:text-indigo-300 transition">
                          {item.title}
                        </Link>
                      </td>
                      <td className="px-3 py-3 text-slate-300">{item.item_type}</td>
                      <td className="px-3 py-3">
                        <span className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <span className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold ${getSeverityColor(item.severity)}`}>
                          {item.severity}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-slate-400">{item.assigned_to || 'Unassigned'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ALM Workflow Quick Guide */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white">ALM Workflow Standards</h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="font-semibold text-indigo-400">1. Report & Categorize</div>
              <div className="text-slate-400 mt-1">Log Bugs, Defects, Requests for Enhancement (RFE), or Test Case Findings.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="font-semibold text-amber-400">2. Assign & Investigate</div>
              <div className="text-slate-400 mt-1">Assign to developer with steps to reproduce and environment target.</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="font-semibold text-emerald-400">3. Fix, Verify & Close</div>
              <div className="text-slate-400 mt-1">Developer marks Resolved; QA verifies test case & marks Closed.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
