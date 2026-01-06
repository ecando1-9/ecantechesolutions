# Ecan Technologies E-Solutions

A comprehensive Next.js web application featuring a company website, admin panel for content management, and secure password reset functionality using Supabase Auth.

## Features

- **Company Website**: Modern, responsive homepage with sections for services, products, careers, and contact
- **Admin Panel**: Secure login with full CRUD operations for managing company content (products, services, jobs)
- **Password Reset**: Secure password reset page for desktop app users
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Dynamic Content**: Real-time data fetching from Supabase database
- **Modal Interactions**: Service details and job application modals
- **Contact Forms**: Integrated contact and job application forms

## Project Structure

```
├── app/
│   ├── admin/          # Admin panel with CRUD operations
│   ├── contact/        # Simple contact page
│   ├── reset-password/ # Password reset page
│   ├── globals.css     # Global styles for admin and main site
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Main company website
├── lib/
│   └── supabase.ts     # Supabase client configuration
├── .env.local          # Environment variables
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Create a `.env.local` file in the root directory.
   - Add your Supabase credentials:
     ```
     NEXT_PUBLIC_SUPABASE_URL=https://your-project-url.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
     ```

   **Note**: Two separate Supabase projects are used:
   - One for password reset (desktop app database)
   - One for company content (admin panel and website data)

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the company website.

## Usage

### Public Website
- **Home**: Hero section, company overview, services, products, careers, contact
- **Services**: Click "Read More" to view detailed service information in modals
- **Products**: View product portfolio with features and links
- **Careers**: Browse job openings and apply via modal forms
- **Contact**: Send messages through the contact form

### Admin Panel
- Navigate to `/admin`
- Login with admin credentials
- Manage Products, Services, and Jobs with full CRUD operations
- Data changes reflect immediately on the public website

### Password Reset
- Navigate to `/reset-password`
- Use the reset link from your desktop app
- Securely update your password

## Technologies Used

- **Next.js 14+**: App Router, TypeScript, Server/Client Components
- **Supabase**: Authentication and database
- **Tailwind CSS**: Utility-first styling
- **React**: State management with hooks
- **Vercel**: Deployment platform

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

### Build for Production

```bash
npm run build
npm start
```

## Database Schema

The application uses Supabase with the following tables:

- `products`: Company products with title, description, image, features
- `services`: Services offered with title, description, details
- `jobs`: Job openings with title, description, type, location

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary to Ecan Technologies E-Solutions.