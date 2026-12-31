import { NextResponse } from 'next/server'
import { supabaseClient, INITIAL_TEST_CASES, AlmTestCase } from '@/lib/alm-store'

let memoryTestCases: AlmTestCase[] = [...INITIAL_TEST_CASES]

export async function GET() {
  try {
    const { data, error } = await supabaseClient
      .from('tracker_test_cases')
      .select('*')
      .order('id', { ascending: true })

    if (!error && data && data.length > 0) {
      return NextResponse.json({ testCases: data })
    }
  } catch {
    // fallback
  }

  return NextResponse.json({ testCases: memoryTestCases })
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { title, module_component, type = 'Functional', steps, expected_result, status = 'Not Executed', last_run_by = 'QA Tester' } = body

    if (!title || !steps || !expected_result) {
      return NextResponse.json({ error: 'Title, steps, and expected result are required' }, { status: 400 })
    }

    const nextId = `TC-${100 + memoryTestCases.length + 1}`
    const newTC: AlmTestCase = {
      id: nextId,
      title,
      module_component: module_component || 'General',
      type,
      status,
      steps,
      expected_result,
      last_run_by,
      last_run_at: new Date().toISOString()
    }

    try {
      const { data, error } = await supabaseClient
        .from('tracker_test_cases')
        .insert([newTC])
        .select('*')
        .single()

      if (!error && data) {
        return NextResponse.json({ testCase: data })
      }
    } catch {
      // fallback
    }

    memoryTestCases.unshift(newTC)
    return NextResponse.json({ testCase: newTC })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed to create test case' }, { status: 500 })
  }
}
