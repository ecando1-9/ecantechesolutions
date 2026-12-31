import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://udqjtjknqofraonzffgc.supabase.co'
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkcWp0amtucW9mcmFvbnpmZmdjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNzgyNzUsImV4cCI6MjA3Nzg1NDI3NX0.BNQ7fcdnCusCn6iQ0_I-g0SaVuQzpO_VX_xrF5hysXo'

export const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export interface AlmUser {
  id: string
  name: string
  email: string
  password_hash: string
  role: 'Admin' | 'Lead' | 'QA Tester' | 'Developer' | 'Employee'
  department: string
  is_active: boolean
  created_at: string
}

export interface AlmItem {
  id: string // e.g. ALM-101
  title: string
  description: string
  item_type: 'Bug' | 'Defect' | 'Request for Enhancement' | 'Test Finding' | 'Task' | 'Change Request' | 'Duplicate'
  status: 'New' | 'Assigned' | 'In Progress' | 'Pending Review' | 'Resolved' | 'Duplicate' | 'Closed' | 'Reopened'
  severity: 'Low' | 'Medium' | 'High' | 'Critical' | 'Blocker'
  priority: 'Low' | 'Medium' | 'High' | 'Urgent'
  project_code: string
  module_component: string
  environment: string
  steps_to_reproduce?: string
  expected_behavior?: string
  actual_behavior?: string
  test_case_ref?: string
  target_release?: string
  reported_by: string
  reported_by_email: string
  assigned_to: string
  assigned_to_email?: string
  created_at: string
  updated_at: string
}

export interface AlmComment {
  id: string
  item_id: string
  author_name: string
  author_email: string
  content: string
  created_at: string
}

export interface AlmTestCase {
  id: string
  title: string
  module_component: string
  type: string
  status: 'Passed' | 'Failed' | 'Blocked' | 'Not Executed'
  steps: string
  expected_result: string
  last_run_by?: string
  last_run_at?: string
}

export const ALM_ADMIN_EMAIL = process.env.ALM_ADMIN_EMAIL || process.env.NEXT_PUBLIC_ALM_ADMIN_EMAIL || 'yuva@ecantech.com'
export const ALM_ADMIN_PASSWORD = process.env.ALM_ADMIN_PASSWORD || 'eyuva@77'

// System Admin & Initial Users (loaded from secure environment variables)
export const INITIAL_USERS: AlmUser[] = [
  {
    id: 'usr-admin-primary',
    name: 'Yuva Admin',
    email: ALM_ADMIN_EMAIL,
    password_hash: ALM_ADMIN_PASSWORD,
    role: 'Admin',
    department: 'Management',
    is_active: true,
    created_at: new Date().toISOString()
  }
]

export const INITIAL_ITEMS: AlmItem[] = [
  {
    id: 'ALM-101',
    title: 'Payment Gateway API timeout on checkout retry',
    description: 'Intermittent 504 Gateway Timeout when user retries failed credit card payment in staging environment.',
    item_type: 'Defect',
    status: 'Assigned',
    severity: 'High',
    priority: 'Urgent',
    project_code: 'CORE',
    module_component: 'Billing & Payments',
    environment: 'Staging',
    steps_to_reproduce: '1. Add item to cart\n2. Trigger payment failure\n3. Click Retry Payment within 5 seconds',
    expected_behavior: 'Payment should retry smoothly with exponential backoff.',
    actual_behavior: 'Server hangs for 30s and throws 504 Gateway Timeout.',
    test_case_ref: 'TC-104',
    target_release: 'v1.4.0',
    reported_by: 'Yuva Admin',
    reported_by_email: ALM_ADMIN_EMAIL,
    assigned_to: 'Yuva Admin',
    assigned_to_email: ALM_ADMIN_EMAIL,
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'ALM-102',
    title: 'Add dark mode theme toggle for customer dashboard',
    description: 'Request for enhancement to support seamless automatic and manual dark theme switching.',
    item_type: 'Request for Enhancement',
    status: 'New',
    severity: 'Low',
    priority: 'Medium',
    project_code: 'CORE',
    module_component: 'UI Components',
    environment: 'Development',
    steps_to_reproduce: 'N/A - Feature Request',
    expected_behavior: 'Theme toggle should save preference in browser localStorage.',
    actual_behavior: 'Current UI only supports default light layout.',
    test_case_ref: 'TC-208',
    target_release: 'v1.5.0',
    reported_by: 'Yuva Admin',
    reported_by_email: ALM_ADMIN_EMAIL,
    assigned_to: 'Unassigned',
    assigned_to_email: '',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 5).toISOString()
  }
]

export const INITIAL_TEST_CASES: AlmTestCase[] = [
  {
    id: 'TC-104',
    title: 'Verify Payment Gateway Retry Logic under Network Throttling',
    module_component: 'Billing & Payments',
    type: 'Integration',
    status: 'Failed',
    steps: '1. Enable 3G network mode\n2. Trigger payment submit\n3. Click Retry',
    expected_result: 'Retry executes without socket hangup.',
    last_run_by: 'Yuva Admin',
    last_run_at: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 'TC-208',
    title: 'Verify Color Contrast & Theme Switcher Accessibility (WCAG 2.1)',
    module_component: 'UI Components',
    type: 'Functional',
    status: 'Passed',
    steps: '1. Switch theme toggle\n2. Measure contrast ratio of text elements',
    expected_result: 'Contrast ratio >= 4.5:1 on all text.',
    last_run_by: 'Yuva Admin',
    last_run_at: new Date(Date.now() - 86400000 * 4).toISOString()
  }
]
