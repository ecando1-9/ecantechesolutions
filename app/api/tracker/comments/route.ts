import { NextResponse } from 'next/server'
import { supabaseClient, AlmComment } from '@/lib/alm-store'

let memoryComments: AlmComment[] = [
  {
    id: 'cmt-1',
    item_id: 'ALM-101',
    author_name: 'Sarah Jenkins (Dev Lead)',
    author_email: 'sarah@ecantechesolutions.com',
    content: 'Investigated backend logs. The socket connection to stripe/razorpay sandbox endpoint times out after 15s. Adding connection pool retry wrapper.',
    created_at: new Date(Date.now() - 3600000 * 5).toISOString()
  },
  {
    id: 'cmt-2',
    item_id: 'ALM-101',
    author_name: 'Alex Rivera (QA Lead)',
    author_email: 'alex@ecantechesolutions.com',
    content: 'Great. Please let me know once hotfix is deployed to staging so I can re-run regression TC-104.',
    created_at: new Date(Date.now() - 3600000 * 2).toISOString()
  }
]

function sanitizeText(input: any): string {
  if (typeof input !== 'string') return ''
  return input
    .replace(/[\0\r]/g, '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .trim()
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const itemId = searchParams.get('item_id')

  if (!itemId) {
    return NextResponse.json({ comments: [] })
  }

  try {
    const { data: dbComments, error } = await supabaseClient
      .from('tracker_comments')
      .select('*')
      .eq('item_id', itemId)
      .order('created_at', { ascending: true })

    if (!error && dbComments && dbComments.length > 0) {
      return NextResponse.json({ comments: dbComments })
    }
  } catch {
    // fallback
  }

  const itemComments = memoryComments.filter(c => c.item_id === itemId)
  return NextResponse.json({ comments: itemComments })
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { item_id, author_name, author_email, content } = body

    const cleanContent = sanitizeText(content)
    const cleanItemId = sanitizeText(item_id)

    if (!cleanItemId || !cleanContent) {
      return NextResponse.json({ error: 'Item ID and comment text are required' }, { status: 400 })
    }

    const newCommentObj: AlmComment = {
      id: `cmt-${Date.now()}`,
      item_id: cleanItemId,
      author_name: sanitizeText(author_name) || 'Team Member',
      author_email: sanitizeText(author_email) || 'employee@ecantechesolutions.com',
      content: cleanContent,
      created_at: new Date().toISOString()
    }

    try {
      const { data, error } = await supabaseClient
        .from('tracker_comments')
        .insert([newCommentObj])
        .select('*')
        .single()

      if (!error && data) {
        return NextResponse.json({ comment: data })
      }
    } catch {
      // fallback
    }

    memoryComments.push(newCommentObj)
    return NextResponse.json({ comment: newCommentObj })
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to post comment' }, { status: 500 })
  }
}
