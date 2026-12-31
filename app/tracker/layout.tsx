'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'

export default function TrackerLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    // Check local session
    const stored = localStorage.getItem('alm_user')
    if (!stored) {
      router.push('/login')
      return
    }

    try {
      const parsed = JSON.parse(stored)
      setUser(parsed)
    } catch {
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('alm_user')
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-slate-400 font-medium">Loading ALM Portal...</span>
        </div>
      </div>
    )
  }

  const navItems = [
    { label: 'Dashboard', path: '/tracker', icon: '📊' },
    { label: 'ALM Items & Bugs', path: '/tracker/items', icon: '🐞' },
    { label: '+ Report New Item', path: '/tracker/items/new', icon: '➕' },
    { label: 'Test Cases & Findings', path: '/tracker/test-cases', icon: '🧪' },
    { label: 'Admin User Management', path: '/tracker/admin', icon: '👥', adminOnly: true },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 bg-slate-900 border-r border-slate-800 transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        {/* Brand logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          <Link href="/tracker" className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-600/30 flex-shrink-0">
              ⚡
            </div>
            {sidebarOpen && (
              <div className="flex flex-col">
                <span className="font-bold text-white text-base leading-tight tracking-tight">ALM Tracker</span>
                <span className="text-[10px] uppercase tracking-wider text-indigo-400 font-semibold">Enterprise Suite</span>
              </div>
            )}
          </Link>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)} 
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        {/* User Info Card */}
        {user && sidebarOpen && (
          <div className="mx-3 my-4 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-white font-semibold flex items-center justify-center text-sm shadow-md">
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-medium">
                  {user.role}
                </span>
                <span className="text-[10px] text-slate-400 truncate">{user.department}</span>
              </div>
            </div>
          </div>
        )}

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-2 space-y-1">
          {navItems.map(item => {
            if (item.adminOnly && user?.role !== 'Admin') return null
            const isActive = pathname === item.path
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Footer & Logout */}
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
          >
            <span>🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Top Header Bar */}
        <header className="h-16 bg-slate-900/70 backdrop-blur-md border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-white">
              {navItems.find(i => i.path === pathname)?.label.replace('+ ', '') || 'ALM Portal'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/tracker/items/new"
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-md transition flex items-center gap-1.5"
            >
              <span>+ New Defect / Bug</span>
            </Link>

            <div className="h-6 w-px bg-slate-800" />

            <div className="text-right text-xs">
              <div className="text-white font-medium">{user?.name}</div>
              <div className="text-slate-400 text-[10px]">{user?.email}</div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
