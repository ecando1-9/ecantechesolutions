-- Create editable homepage content table for admin panel.
CREATE TABLE IF NOT EXISTS public.site_content (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  hero_kicker text,
  hero_title text,
  hero_description text,
  about_kicker text,
  about_title text,
  about_description text,
  contact_kicker text,
  contact_title text,
  contact_description text,
  trust_metrics text,
  client_signals text,
  process_steps text,
  pricing_cards text,
  featured_client_name text,
  featured_client_url text,
  featured_client_contact_url text,
  featured_client_summary text,
  featured_client_outcomes text,
  capability_message text
);

-- Ensure new columns exist for older tables as well.
ALTER TABLE public.site_content ADD COLUMN IF NOT EXISTS featured_client_name text;
ALTER TABLE public.site_content ADD COLUMN IF NOT EXISTS featured_client_url text;
ALTER TABLE public.site_content ADD COLUMN IF NOT EXISTS featured_client_contact_url text;
ALTER TABLE public.site_content ADD COLUMN IF NOT EXISTS featured_client_summary text;
ALTER TABLE public.site_content ADD COLUMN IF NOT EXISTS featured_client_outcomes text;
ALTER TABLE public.site_content ADD COLUMN IF NOT EXISTS capability_message text;

-- Seed one default row if table is empty.
INSERT INTO public.site_content (
  hero_kicker,
  hero_title,
  hero_description,
  about_kicker,
  about_title,
  about_description,
  contact_kicker,
  contact_title,
  contact_description,
  trust_metrics,
  client_signals,
  process_steps,
  pricing_cards,
  featured_client_name,
  featured_client_url,
  featured_client_contact_url,
  featured_client_summary,
  featured_client_outcomes,
  capability_message
)
SELECT
  'INDUSTRY-GRADE WEB DEVELOPMENT',
  'Premium websites that make your business look serious and trusted.',
  'We design and build structured, conversion-focused websites for companies that want stronger brand credibility. From starter launches to 40+ page delivery scope, we execute with clean process and measurable outcomes.',
  'WHY CLIENTS CHOOSE US',
  'We build credibility-first websites, not just pages.',
  'Most agencies stop at design delivery. We focus on business communication, trust architecture, and conversion clarity. Every section is planned to help visitors understand your value and contact you faster.',
  'START A CONVERSATION',
  'Tell us what you want to build next.',
  'If your current site feels generic, we can redesign it with stronger clarity, better structure, and premium presentation that helps you close clients.',
  E'40+|Pages delivered in a recent rollout\nINR 5K|Starter package entry point\n12+|Builds and modules shipped',
  E'Business Website Revamps\nLead Generation Platforms\nInternal Operations Dashboards',
  E'Discovery and Scope|We audit your business model, target audience, and goals before writing an execution plan.\nUI Direction and Structure|We define layout, content hierarchy, and design language to create a confident first impression.\nDevelopment and QA|We build in modern stack standards, test responsive behavior, and fix edge-case issues early.\nLaunch and Improvement|After go-live, we optimize pages based on user behavior and business feedback.',
  E'Starter Website|From INR 5,000|Ideal for early-stage business presence with clear messaging and lead capture.|5-8 sections;Responsive layout;Contact form and basic SEO\nGrowth Website|From INR 18,000|For brands that need stronger authority, more pages, and conversion-focused flow.|10-20 pages;Custom components;Analytics and speed optimization\nScale Platform|Custom Quote|For larger delivery scope, including 40+ page builds and product-style experiences.|40+ pages;Admin workflows;Maintenance support plan',
  'Charan Organics',
  'https://www.charanorganics.com/',
  'https://api.whatsapp.com/send/?phone=918247838125&text&type=phone_number&app_absent=0',
  'We delivered a clean, trustworthy website experience for Charan Organics with better business presentation and smoother customer communication.',
  E'Professional and premium brand presentation\nClear product and business information structure\nMobile-friendly performance and responsive layout',
  'Need any kind of software or website for your business? We build fully custom solutions at affordable pricing with the exact features you need.'
WHERE NOT EXISTS (SELECT 1 FROM public.site_content);
