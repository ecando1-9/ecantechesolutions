import { NextResponse } from 'next/server'
import { supabaseClient, INITIAL_USERS, AlmUser } from '@/lib/alm-store'

let memoryUsers: AlmUser[] = [...INITIAL_USERS]

export async function GET() {
  try {
    const { data: dbUsers, error } = await supabaseClient
      .from('tracker_users')
      .select('id, name, email, role, department, is_active, created_at')
      .order('created_at', { ascending: false })

    if (!error && dbUsers && dbUsers.length > 0) {
      return NextResponse.json({ users: dbUsers })
    }
  } catch {
    // fallback
  }

  return NextResponse.json({ users: memoryUsers })
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, password, role = 'Employee', department = 'Engineering' } = body

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 })
    }

    const cleanEmail = String(email).trim().toLowerCase()

    const newUserObj = {
      name: String(name).trim(),
      email: cleanEmail,
      password_hash: String(password).trim(),
      role: role,
      department: department,
      is_active: true,
      created_at: new Date().toISOString()
    }

    // Insert into Supabase tracker_users table
    try {
      const { data, error } = await supabaseClient
        .from('tracker_users')
        .insert([newUserObj])
        .select('id, name, email, role, department, is_active, created_at')
        .single()

      if (!error && data) {
        // Also keep memory in sync
        memoryUsers.unshift({
          id: data.id,
          ...newUserObj
        })
        return NextResponse.json({ user: data, message: 'User account created successfully in database' })
      }
    } catch {
      // fallback
    }

    // Check duplicate in memory
    if (memoryUsers.some(u => u.email.toLowerCase() === cleanEmail)) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 })
    }

    const localNewUser: AlmUser = {
      id: `usr-${Date.now()}`,
      ...newUserObj
    }

    memoryUsers.unshift(localNewUser)

    return NextResponse.json({
      user: {
        id: localNewUser.id,
        name: localNewUser.name,
        email: localNewUser.email,
        role: localNewUser.role,
        department: localNewUser.department,
        is_active: localNewUser.is_active,
        created_at: localNewUser.created_at
      },
      message: 'User account created successfully'
    })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed to create user' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  try {
    const { userId, is_active, role, department } = await req.json()

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 })
    }

    const updateFields: any = {}
    if (typeof is_active === 'boolean') updateFields.is_active = is_active
    if (role) updateFields.role = role
    if (department) updateFields.department = department

    try {
      const { data, error } = await supabaseClient
        .from('tracker_users')
        .update(updateFields)
        .eq('id', userId)
        .select('id, name, email, role, department, is_active, created_at')
        .single()

      if (!error && data) {
        const memIdx = memoryUsers.findIndex(u => u.id === userId)
        if (memIdx !== -1) {
          memoryUsers[memIdx] = { ...memoryUsers[memIdx], ...updateFields }
        }
        return NextResponse.json({ user: data, message: 'User updated successfully' })
      }
    } catch {
      // fallback
    }

    const memIdx = memoryUsers.findIndex(u => u.id === userId)
    if (memIdx !== -1) {
      memoryUsers[memIdx] = { ...memoryUsers[memIdx], ...updateFields }
      return NextResponse.json({ user: memoryUsers[memIdx], message: 'User updated successfully' })
    }

    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed to update user' }, { status: 500 })
  }
}
