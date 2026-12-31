-- ==========================================
-- ALM Bug & Defect Tracker Database Migration
-- ==========================================

-- Enable pgcrypto extension for UUID generation
create extension if not exists "pgcrypto";

-- 1. Users table for ALM Tracker
create table if not exists tracker_users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  password_hash text not null,
  role text not null default 'Employee', -- 'Admin', 'Lead', 'QA Tester', 'Developer', 'Employee'
  department text default 'Engineering',
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 2. Projects table
create table if not exists tracker_projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text unique not null,
  description text,
  status text default 'Active',
  created_at timestamptz default now()
);

-- 3. ALM Items (Bugs, Defects, RFEs, Tasks, Test Findings, Duplicates, Change Requests)
create table if not exists tracker_items (
  id text primary key, -- e.g. 'ALM-101'
  title text not null,
  description text not null,
  item_type text not null default 'Bug', -- 'Bug', 'Defect', 'Request for Enhancement', 'Test Finding', 'Task', 'Change Request', 'Duplicate'
  status text not null default 'New', -- 'New', 'Assigned', 'In Progress', 'Pending Review', 'Resolved', 'Duplicate', 'Closed', 'Reopened'
  severity text not null default 'Medium', -- 'Low', 'Medium', 'High', 'Critical', 'Blocker'
  priority text not null default 'Medium', -- 'Low', 'Medium', 'High', 'Urgent'
  project_code text default 'CORE',
  module_component text default 'General',
  environment text default 'Production', -- 'Development', 'Staging', 'QA', 'Production'
  steps_to_reproduce text,
  expected_behavior text,
  actual_behavior text,
  test_case_ref text,
  target_release text default 'v1.0.0',
  reported_by text not null,
  reported_by_email text not null,
  assigned_to text default 'Unassigned',
  assigned_to_email text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 4. Comments table
create table if not exists tracker_comments (
  id uuid primary key default gen_random_uuid(),
  item_id text references tracker_items(id) on delete cascade,
  author_name text not null,
  author_email text not null,
  content text not null,
  created_at timestamptz default now()
);

-- 5. Test Cases & Findings
create table if not exists tracker_test_cases (
  id text primary key, -- e.g. 'TC-201'
  title text not null,
  module_component text not null,
  type text default 'Functional', -- 'Functional', 'Regression', 'Integration', 'Performance', 'Security'
  status text default 'Passed', -- 'Passed', 'Failed', 'Blocked', 'Not Executed'
  steps text not null,
  expected_result text not null,
  last_run_by text,
  last_run_at timestamptz default now()
);

-- Initial Seed Data: Primary System Admin User
insert into tracker_users (name, email, password_hash, role, department)
values ('Yuva Admin', 'yuva@ecantech.com', 'eyuva@77', 'Admin', 'Management')
on conflict (email) do update set password_hash = 'eyuva@77', role = 'Admin';

-- Default Projects
insert into tracker_projects (name, code, description)
values ('EcanTech E-Solutions Core App', 'CORE', 'Primary enterprise portal and website platform')
on conflict (code) do nothing;
