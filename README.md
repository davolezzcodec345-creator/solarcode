# KiloCode - AI-Powered Code Generation Platform

Transform your ideas into production-ready code in minutes, not weeks. KiloCode is an AI-powered workspace that generates frontend, backend, and database schemas from natural language descriptions.

## 🚀 Features

- **AI-Powered Generation**: Generate complete React/Next.js applications from natural language
- **Real-Time Collaboration**: See cursors, leave comments, make changes together
- **Instant Deployment**: One-click deploy to production with SSL and CDN
- **Interactive Demo**: Live code generation preview in the browser
- **Responsive Design**: Mobile-first, performance-optimized UI

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, Framer Motion animations
- **Backend**: Supabase (PostgreSQL + Auth)
- **Deployment**: Vercel (Edge Runtime)
- **Icons**: Lucide React
- **State**: Zustand

## 📁 Project Structure

```
kilocode/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   │   ├── signup/              # Signup page
│   │   ├── callback/            # OAuth callback
│   │   └── error/               # Auth error page
│   ├── dashboard/               # Protected dashboard
│   └── layout.tsx               # Root layout
├── src/                         # Source code
│   ├── components/              # React components
│   │   ├── Modals/             # Modal components
│   │   └── ui/                 # UI components
│   ├── data/                   # Static data files
│   ├── hooks/                  # Custom React hooks
│   ├── pages/                  # Page components
│   └── utils/                  # Utility functions
├── lib/                        # Library configurations
│   └── supabase/               # Supabase client setup
├── public/                     # Static assets
└── supabase-setup.sql          # Database schema
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Vercel account (for deployment)

### 1. Clone and Install

```bash
git clone <repository-url>
cd kilocode
npm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# AI Integration (Optional)
VITE_OPENAI_API_KEY=your_openai_api_key

# Vercel Deployment (Optional)
VERCEL_TOKEN=your_vercel_token
```

### 3. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `supabase-setup.sql`
3. Configure Google OAuth:
   - Go to Authentication → Providers
   - Enable Google provider
   - Add your Google OAuth credentials
   - Set redirect URL: `https://your-domain.com/auth/callback`

### 4. Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Deployment to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

## 🗄️ Database Schema

The application uses 7 core tables:

- **`users`** - User profiles and subscription data
- **`projects`** - Project management with design/code storage
- **`project_collaborators`** - Real-time collaboration
- **`ai_generations`** - Usage tracking and cost management
- **`comments`** - Design feedback system
- **`subscriptions`** - Stripe billing integration
- **`analytics_events`** - User behavior tracking

All tables include Row-Level Security (RLS) policies for data protection.

## 🔐 Authentication Flow

1. **Signup**: Google OAuth or magic link
2. **Callback**: Session creation and user profile setup
3. **Dashboard**: Protected routes with middleware
4. **Auto-redirect**: Seamless post-authentication experience

## 🎯 Key Features

### Landing Page
- Interactive hero with live code demo
- Animated pricing with comparison modal
- Social proof with testimonials
- AI chatbot for instant answers
- Mobile-responsive design

### Dashboard
- Usage tracking (AI generations)
- Project management
- Subscription status
- Onboarding flow

### Authentication
- Google OAuth (primary)
- Magic link email (fallback)
- Session management
- Route protection

## 📊 Analytics & Monitoring

Track user behavior with built-in analytics:
- Signup conversion rates
- Feature usage patterns
- AI generation metrics
- User retention analysis

## 🔒 Security

- Row-Level Security on all database tables
- OAuth 2.0 authentication
- HTTPS everywhere
- Input validation and sanitization
- Rate limiting ready

## 🚀 Performance

- Next.js App Router for optimal loading
- Edge Runtime deployment
- Optimized images and assets
- Lazy loading components
- Minimal bundle size

## 📱 Responsive Design

- Mobile-first approach
- Touch-optimized interactions
- Adaptive layouts
- High-DPI display support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

- **Email**: support@kilocode.com
- **Discord**: [Join our community](https://discord.gg/kilocode)
- **Twitter**: [@kilocode](https://twitter.com/kilocode)

## 🎉 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Supabase](https://supabase.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Icons by [Lucide](https://lucide.dev/)

---

**Ready to build something amazing?** Start with KiloCode today! 🚀
