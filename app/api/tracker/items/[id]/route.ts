import { NextResponse } from 'next/server'
import { supabaseClient, INITIAL_ITEMS, AlmItem } from '@/lib/alm-store'

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const itemId = params.id

  try {
    const { data: dbItem, error } = await supabaseClient
      .from('tracker_items')
      .select('*')
      .eq('id', itemId)
      .single()

    if (!error && dbItem) {
      return NextResponse.json({ item: dbItem })
    }
  } catch {
    // fallback
  }

  const localItem = INITIAL_ITEMS.find(i => i.id === itemId)
  if (localItem) {
    return NextResponse.json({ item: localItem })
  }

  return NextResponse.json({ error: 'Item not found' }, { status: 404 })
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const itemId = params.id
  try {
    const body = await req.json()
    const now = new Date().toISOString()
    const updatePayload = {
      ...body,
      updated_at: now
    }

    // Try Supabase update
    try {
      const { data, error } = await supabaseClient
        .from('tracker_items')
        .update(updatePayload)
        .eq('id', itemId)
        .select('*')
        .single()

      if (!error && data) {
        return NextResponse.json({ item: data, message: 'Item updated in database' })
      }
    } catch {
      // fallback
    }

    const localIndex = INITIAL_ITEMS.findIndex(i => i.id === itemId)
    if (localIndex !== -1) {
      INITIAL_ITEMS[localIndex] = {
        ...INITIAL_ITEMS[localIndex],
        ...updatePayload
      }
      return NextResponse.json({ item: INITIAL_ITEMS[localIndex], message: 'Item updated successfully' })
    }

    return NextResponse.json({ error: 'Item not found' }, { status: 404 })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Update failed' }, { status: 500 })
  }
}
