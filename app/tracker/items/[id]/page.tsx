'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AlmItemDetailPage() {
  const params = useParams()
  const router = useRouter()
  const itemId = params.id as string

  const [item, setItem] = useState<any>(null)
  const [comments, setComments] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [commentText, setCommentText] = useState('')
  const [postingComment, setPostingComment] = useState(false)

  const loadData = () => {
    setLoading(true)
    Promise.all([
      fetch(`/api/tracker/items/${itemId}`).then(r => r.json()),
      fetch(`/api/tracker/comments?item_id=${itemId}`).then(r => r.json()),
      fetch(`/api/tracker/users`).then(r => r.json())
    ])
      .then(([itemRes, commentsRes, usersRes]) => {
        setItem(itemRes.item || null)
        setComments(commentsRes.comments || [])
        setUsers(usersRes.users || [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    const stored = localStorage.getItem('alm_user')
    if (stored) {
      try {
        setCurrentUser(JSON.parse(stored))
      } catch {}
    }
    loadData()
  }, [itemId]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleUpdateStatus = async (newStatus: string) => {
    if (!item) return
    try {
      const res = await fetch(`/api/tracker/items/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })
      const data = await res.json()
      if (data.item) {
        setItem(data.item)
      }
    } catch {}
  }

  const handleUpdateAssignment = async (newAssignee: string) => {
    if (!item) return
    const userObj = users.find(u => u.name === newAssignee)
    try {
      const res = await fetch(`/api/tracker/items/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assigned_to: newAssignee,
          assigned_to_email: userObj ? userObj.email : '',
          status: item.status === 'New' && newAssignee !== 'Unassigned' ? 'Assigned' : item.status
        })
      })
      const data = await res.json()
      if (data.item) setItem(data.item)
    } catch {}
  }

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentText.trim()) return
    setPostingComment(true)

    try {
      const res = await fetch('/api/tracker/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item_id: itemId,
          author_name: currentUser?.name || 'Employee',
          author_email: currentUser?.email || 'employee@ecantechesolutions.com',
          content: commentText
        })
      })
      const data = await res.json()
      if (data.comment) {
        setComments([...comments, data.comment])
        setCommentText('')
      }
    } catch {} finally {
      setPostingComment(false)
    }
  }

  if (loading) {
    return <div className="p-12 text-center text-slate-400 text-sm">Loading ALM item details...</div>
  }

  if (!item) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="text-rose-400 font-bold">ALM Item {itemId} Not Found</div>
        <Link href="/tracker/items" className="text-xs text-indigo-400 underline">Back to Items</Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Header Card */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono font-extrabold text-lg text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-xl border border-indigo-500/20">
              {item.id}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-slate-200 border border-slate-700">
              {item.item_type}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
              Status: {item.status}
            </span>
          </div>

          <Link href="/tracker/items" className="text-xs text-slate-400 hover:text-white transition">
            ← Back to Items Table
          </Link>
        </div>

        <h1 className="text-xl font-bold text-white leading-snug">{item.title}</h1>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Severity</span>
            <span className="font-semibold text-rose-400">{item.severity}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Priority</span>
            <span className="font-semibold text-amber-400">{item.priority}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Module / Env</span>
            <span className="text-slate-200">{item.module_component} ({item.environment})</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Release</span>
            <span className="text-slate-200">{item.target_release || 'v1.0.0'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details & Comments */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Description</h3>
            <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">{item.description}</p>

            {item.steps_to_reproduce && (
              <div className="pt-4 border-t border-slate-800/80 space-y-2">
                <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Steps to Reproduce</h4>
                <pre className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 whitespace-pre-wrap font-sans">
                  {item.steps_to_reproduce}
                </pre>
              </div>
            )}

            {(item.expected_behavior || item.actual_behavior) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80 text-xs">
                {item.expected_behavior && (
                  <div>
                    <h4 className="font-bold text-emerald-400 uppercase tracking-wider text-[10px] mb-1">Expected Behavior</h4>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-300">
                      {item.expected_behavior}
                    </div>
                  </div>
                )}
                {item.actual_behavior && (
                  <div>
                    <h4 className="font-bold text-rose-400 uppercase tracking-wider text-[10px] mb-1">Actual Behavior</h4>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-300">
                      {item.actual_behavior}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Activity / Comments Thread */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <span>💬 Team Discussion & Activity Log</span>
              <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full">{comments.length}</span>
            </h3>

            <div className="space-y-3">
              {comments.map(c => (
                <div key={c.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-indigo-300">{c.author_name}</span>
                    <span className="text-[10px] text-slate-500">{new Date(c.created_at).toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-normal">{c.content}</p>
                </div>
              ))}
            </div>

            {/* Post Comment */}
            <form onSubmit={handlePostComment} className="pt-3 border-t border-slate-800 space-y-3">
              <textarea
                rows={2}
                required
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Write a comment or status update..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl p-3 text-xs text-white placeholder-slate-500 outline-none"
              />
              <button
                type="submit"
                disabled={postingComment}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-md transition"
              >
                {postingComment ? 'Posting...' : 'Add Comment'}
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar Workflow Actions */}
        <div className="space-y-6">
          {/* Workflow Status Controls */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Lifecycle Transitions</h3>
            <p className="text-xs text-slate-400">Transition state for {item.id}:</p>

            <div className="space-y-2">
              {['New', 'Assigned', 'In Progress', 'Pending Review', 'Resolved', 'Duplicate', 'Closed', 'Reopened'].map(st => (
                <button
                  key={st}
                  onClick={() => handleUpdateStatus(st)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition flex items-center justify-between ${
                    item.status === st
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <span>{st}</span>
                  {item.status === st && <span>✓ Active</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Assignment Control */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Assignment</h3>
            <label className="block text-[10px] text-slate-400 uppercase font-bold">Assignee</label>
            <select
              value={item.assigned_to || 'Unassigned'}
              onChange={e => handleUpdateAssignment(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-white outline-none"
            >
              <option value="Unassigned">Unassigned</option>
              {users.map(u => (
                <option key={u.id} value={u.name}>{u.name} ({u.role})</option>
              ))}
            </select>
          </div>

          {/* Test Linkage */}
          {item.test_case_ref && (
            <div className="bg-slate-900/80 border border-amber-500/20 rounded-2xl p-6 space-y-2 bg-amber-950/10">
              <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Test Case Finding</h3>
              <p className="text-xs text-slate-300">Linked to Test Spec: <strong className="font-mono text-white">{item.test_case_ref}</strong></p>
              <Link href="/tracker/test-cases" className="text-[11px] text-amber-400 hover:underline font-semibold block mt-1">
                View Test Suite →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
