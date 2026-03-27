# Heritage Africa — Ghanaian Culture & Empowerment 🇬🇭

A modern, dynamic platform for **Heritage Africa**, built to preserve Ghanaian cultural heritage and empower local communities through education and humanitarian projects.

## 🚀 Features

- **Dynamic Hero Carousel**: Managed via Supabase for high-impact visual storytelling.
- **Admin Dashboard**: Real-time stats on donations, active programs, and visitor messages.
- **Support & Donations**: Integrated with **Paystack** for seamless GHS contributions.
- **Program Management**: Live updates for community projects and impact stats.
- **Contact System**: Persistent visitor inquiry management.
- **Responsive Design**: Built with React, Vite, Tailwind CSS, and Framer Motion.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), TypeScript, Tailwind CSS, Lucide Icons.
- **Backend/Database**: Supabase (PostgreSQL).
- **Payments**: Paystack (via `react-paystack`).
- **Deployment**: Optimized for Vercel/Netlify.

## 📦 Getting Started

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd africa_heritage
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🗄️ Database Setup

Run the contents of [supabase_schema.sql](supabase_schema.sql) in the **Supabase SQL Editor** to initialize the tables and RLS policies.

---
© 2026 Heritage Africa Foundation. All rights reserved.
