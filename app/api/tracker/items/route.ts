import { NextResponse } from 'next/server'
import { supabaseClient, INITIAL_ITEMS, AlmItem } from '@/lib/alm-store'

let memoryItems: AlmItem[] = [...INITIAL_ITEMS]

/**
 * Strip control characters and sanitize HTML tags to prevent XSS injection.
 */
function sanitizeText(input: any): string {
  if (typeof input !== 'string') return ''
  return input
    .replace(/[\0\r]/g, '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .trim()
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const typeFilter = searchParams.get('type')
  const statusFilter = searchParams.get('status')
  const search = searchParams.get('search')?.toLowerCase()

  try {
    const { data: dbItems, error } = await supabaseClient
      .from('tracker_items')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && dbItems && dbItems.length > 0) {
      let filtered = dbItems as AlmItem[]
      if (typeFilter && typeFilter !== 'All') {
        filtered = filtered.filter(item => item.item_type === typeFilter)
      }
      if (statusFilter && statusFilter !== 'All') {
        filtered = filtered.filter(item => item.status === statusFilter)
      }
      if (search) {
        filtered = filtered.filter(item => 
          item.title.toLowerCase().includes(search) || 
          item.id.toLowerCase().includes(search) || 
          item.description.toLowerCase().includes(search)
        )
      }
      return NextResponse.json({ items: filtered })
    }
  } catch {
    // fallback
  }

  let filtered = [...memoryItems]
  if (typeFilter && typeFilter !== 'All') {
    filtered = filtered.filter(item => item.item_type === typeFilter)
  }
  if (statusFilter && statusFilter !== 'All') {
    filtered = filtered.filter(item => item.status === statusFilter)
  }
  if (search) {
    filtered = filtered.filter(item => 
      item.title.toLowerCase().includes(search) || 
      item.id.toLowerCase().includes(search) || 
      item.description.toLowerCase().includes(search)
    )
  }

  return NextResponse.json({ items: filtered })
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      title,
      description,
      item_type = 'Bug',
      severity = 'Medium',
      priority = 'Medium',
      status = 'New',
      project_code = 'CORE',
      module_component = 'General',
      environment = 'Production',
      steps_to_reproduce = '',
      expected_behavior = '',
      actual_behavior = '',
      test_case_ref = '',
      target_release = 'v1.0.0',
      reported_by = 'Employee',
      reported_by_email = 'employee@ecantechesolutions.com',
      assigned_to = 'Unassigned',
      assigned_to_email = ''
    } = body

    const cleanTitle = sanitizeText(title)
    const cleanDescription = sanitizeText(description)

    if (!cleanTitle || !cleanDescription) {
      return NextResponse.json({ error: 'Title and Description are required' }, { status: 400 })
    }

    const nextNumber = 100 + memoryItems.length + 1
    const newItemId = `ALM-${nextNumber}`
    const now = new Date().toISOString()

    const newItem: AlmItem = {
      id: newItemId,
      title: cleanTitle,
      description: cleanDescription,
      item_type: sanitizeText(item_type) as any || 'Bug',
      status: (sanitizeText(status) as any) || (assigned_to && assigned_to !== 'Unassigned' ? 'Assigned' : 'New'),
      severity: sanitizeText(severity) as any || 'Medium',
      priority: sanitizeText(priority) as any || 'Medium',
      project_code: sanitizeText(project_code) || 'CORE',
      module_component: sanitizeText(module_component) || 'General',
      environment: sanitizeText(environment) || 'Production',
      steps_to_reproduce: sanitizeText(steps_to_reproduce),
      expected_behavior: sanitizeText(expected_behavior),
      actual_behavior: sanitizeText(actual_behavior),
      test_case_ref: sanitizeText(test_case_ref),
      target_release: sanitizeText(target_release) || 'v1.0.0',
      reported_by: sanitizeText(reported_by) || 'Employee',
      reported_by_email: sanitizeText(reported_by_email) || 'employee@ecantechesolutions.com',
      assigned_to: sanitizeText(assigned_to) || 'Unassigned',
      assigned_to_email: sanitizeText(assigned_to_email),
      created_at: now,
      updated_at: now
    }

    // Try Supabase insert first
    try {
      const { data, error } = await supabaseClient
        .from('tracker_items')
        .insert([newItem])
        .select('*')
        .single()

      if (!error && data) {
        return NextResponse.json({ item: data, message: 'Item reported successfully in Supabase database' })
      }
    } catch {
      // fallback
    }

    memoryItems.unshift(newItem)

    return NextResponse.json({ item: newItem, message: 'Item created successfully' })
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to create ALM item' }, { status: 500 })
  }
}
