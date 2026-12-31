'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AlmItemsPage() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table')

  const fetchItems = () => {
    setLoading(true)
    let url = '/api/tracker/items?'
    if (typeFilter !== 'All') url += `type=${encodeURIComponent(typeFilter)}&`
    if (statusFilter !== 'All') url += `status=${encodeURIComponent(statusFilter)}&`
    if (search) url += `search=${encodeURIComponent(search)}&`

    fetch(url)
      .then(res => res.json())
      .then(data => setItems(data.items || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchItems()
  }, [typeFilter, statusFilter, search]) // eslint-disable-line react-hooks/exhaustive-deps

  const filteredItems = items.filter(item => {
    if (severityFilter !== 'All' && item.severity !== severityFilter) return false
    return true
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-500/10 text-blue-400 border-blue-500/20'
      case 'Assigned': return 'bg-purple-500/10 text-purple-400 border-purple-500/20'
      case 'In Progress': return 'bg-amber-500/10 text-amber-400 border-amber-500/20'
      case 'Pending Review': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
      case 'Resolved': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      case 'Duplicate': return 'bg-pink-500/10 text-pink-400 border-pink-500/20'
      case 'Closed': return 'bg-slate-500/10 text-slate-400 border-slate-500/20'
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20'
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Blocker':
      case 'Critical': return 'bg-rose-500/20 text-rose-400 border-rose-500/30 font-bold'
      case 'High': return 'bg-orange-500/20 text-orange-400 border-orange-500/30'
      case 'Medium': return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Bug': return 'bg-rose-500/10 text-rose-300'
      case 'Defect': return 'bg-red-500/10 text-red-300'
      case 'Request for Enhancement': return 'bg-indigo-500/10 text-indigo-300'
      case 'Test Finding': return 'bg-emerald-500/10 text-emerald-300'
      case 'Task': return 'bg-cyan-500/10 text-cyan-300'
      case 'Duplicate': return 'bg-pink-500/10 text-pink-300'
      default: return 'bg-slate-500/10 text-slate-300'
    }
  }

  const kanbanColumns = ['New', 'Assigned', 'In Progress', 'Pending Review', 'Resolved']

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">ALM Defect & Task Repository</h1>
          <p className="text-xs text-slate-400 mt-1">
            Filter by item type (Bug, Defect, RFE, Test Finding), status, or severity.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex items-center gap-1">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              📋 Table View
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                viewMode === 'kanban' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              📌 Kanban Board
            </button>
          </div>
          <Link
            href="/tracker/items/new"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
          >
            <span>+ Report Bug / Defect</span>
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search */}
        <div>
          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Search ID / Title</label>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search ALM-101, payment..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white outline-none"
          />
        </div>

        {/* Type Filter */}
        <div>
          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Item Type</label>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white outline-none"
          >
            <option value="All">All Types</option>
            <option value="Bug">Bug</option>
            <option value="Defect">Defect</option>
            <option value="Request for Enhancement">Request for Enhancement (RFE)</option>
            <option value="Test Finding">Test Finding</option>
            <option value="Task">Task</option>
            <option value="Change Request">Change Request</option>
            <option value="Duplicate">Duplicate</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Status</label>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Resolved">Resolved</option>
            <option value="Duplicate">Duplicate</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Severity Filter */}
        <div>
          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Severity</label>
          <select
            value={severityFilter}
            onChange={e => setSeverityFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white outline-none"
          >
            <option value="All">All Severities</option>
            <option value="Blocker">Blocker</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Main View Display */}
      {loading ? (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 text-sm">
          Loading items...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 text-sm">
          No items match your filter criteria.
        </div>
      ) : viewMode === 'table' ? (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] text-slate-400 uppercase bg-slate-950/80 border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Title & Module</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Severity</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Assignee</th>
                  <th className="px-4 py-3">Reported By</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredItems.map(item => (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition">
                    <td className="px-4 py-3.5 font-mono font-bold text-indigo-400">
                      <Link href={`/tracker/items/${item.id}`}>{item.id}</Link>
                    </td>
                    <td className="px-4 py-3.5">
                      <Link href={`/tracker/items/${item.id}`} className="font-semibold text-white hover:text-indigo-300 transition block">
                        {item.title}
                      </Link>
                      <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-2">
                        <span>📦 {item.module_component}</span>
                        <span>•</span>
                        <span>🌐 {item.environment}</span>
                        {item.test_case_ref && (
                          <>
                            <span>•</span>
                            <span className="text-amber-400">🧪 {item.test_case_ref}</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-semibold border border-slate-700/50 ${getTypeBadge(item.item_type)}`}>
                        {item.item_type}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-1 rounded-full border text-[10px] font-semibold ${getStatusBadge(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold ${getSeverityBadge(item.severity)}`}>
                        {item.severity}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-300 font-medium">
                      {item.assigned_to || 'Unassigned'}
                    </td>
                    <td className="px-4 py-3.5 text-slate-400">
                      {item.reported_by}
                    </td>
                    <td className="px-4 py-3.5">
                      <Link
                        href={`/tracker/items/${item.id}`}
                        className="bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg text-[10px] font-semibold transition"
                      >
                        Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Kanban View */
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto">
          {kanbanColumns.map(col => {
            const colItems = filteredItems.filter(i => i.status === col)
            return (
              <div key={col} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col min-h-[400px]">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                  <span className="text-xs font-bold text-slate-200">{col}</span>
                  <span className="bg-slate-800 text-slate-400 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    {colItems.length}
                  </span>
                </div>
                <div className="space-y-3 flex-1">
                  {colItems.map(item => (
                    <div key={item.id} className="bg-slate-950 border border-slate-800/90 rounded-xl p-3 hover:border-indigo-500/50 transition shadow-sm space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-indigo-400">{item.id}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold border ${getSeverityBadge(item.severity)}`}>
                          {item.severity}
                        </span>
                      </div>
                      <Link href={`/tracker/items/${item.id}`} className="text-xs font-semibold text-white hover:text-indigo-300 transition block line-clamp-2">
                        {item.title}
                      </Link>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/60">
                        <span>{item.item_type}</span>
                        <span>👤 {item.assigned_to.split(' ')[0] || 'Unassigned'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
