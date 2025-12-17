# 🌤️ Guuday

> **Make today a Guuday.**

Guuday is a production-ready AI-powered smart workspace that helps users create professional resumes and cover letters, organize important career and business files, and use AI tools for job-seeking and entrepreneurship.

## ✨ Features

### 🎯 Core Modules
- **Authentication** - Secure OAuth with Google & GitHub via Auth.js
- **Dashboard** - Clean, responsive interface with comprehensive navigation
- **Resume AI** - AI-powered resume builder with ATS optimization
- **Smart Workspace** - File organization with AI-powered actions
- **Guuday Business** - Business planning tools and educational resources
- **Subscriptions & Billing** - RevenueCat integration with Free/Pro tiers

### 🤖 AI Capabilities
- Resume generation and optimization
- Cover letter creation
- Content improvement and summarization
- Business plan generation
- Brand voice development
- Marketing plan creation

### 💳 Subscription Features
- **Free Tier**: 3 resumes, 10 AI requests/month, 5 file uploads, 1 business plan/brand voice/marketing plan
- **Pro Tier**: Unlimited everything
- Feature gating with usage tracking
- RevenueCat payment processing

## Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or later)
- [npm](https://www.npmjs.com/) or yarn
- [Ollama](https://ollama.ai/) installed locally
- PostgreSQL (for production) or SQLite (for development)

### 2. Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-repo/guuday.git
    cd guuday
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root of the project by copying the example file:
    ```bash
    cp .env.example .env
    ```

    Required environment variables:
    - `DATABASE_URL` - Database connection string
    - `NEXTAUTH_SECRET` - Auth.js secret key
    - `NEXTAUTH_URL` - Your app URL (http://localhost:3000 for development)
    - `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` - Google OAuth credentials
    - `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET` - GitHub OAuth credentials
    - `OLLAMA_BASE_URL` - Ollama API endpoint (http://localhost:11434 by default)
    - `REVENUECAT_API_KEY` - RevenueCat API key
    - `REVENUECAT_WEBHOOK_SECRET` - RevenueCat webhook secret

4.  **Set up the database:**

    Generate Prisma client and run migrations:
    ```bash
    npx prisma generate
    npx prisma migrate dev --name init
    ```

5.  **Start Ollama and pull the AI model:**

    ```bash
    # Start Ollama service
    ollama serve

    # In another terminal, pull the required model
    ollama pull qwen2.5-coder:3b
    ```

### 3. Running the Development Server

Once the setup is complete, you can run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - App Router with TypeScript
- **Tailwind CSS** - Utility-first styling with custom fonts (Inter for logo, Satoshi for UI)
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Notifications

### Backend
- **Prisma ORM** - Type-safe database access
- **PostgreSQL** - Production database (SQLite for development)
- **Auth.js (NextAuth)** - Authentication with Google & GitHub OAuth
- **Server Actions** - Type-safe server functions

### AI & External Services
- **Ollama** - Local AI with qwen2.5-coder:3b model
- **RevenueCat** - Subscription management and payment processing
- **File Upload** - Secure file handling with user-specific directories

## 📁 Project Structure

```
guuday/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (AI, subscriptions, webhooks)
│   ├── dashboard/         # Dashboard pages
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components (loading, error boundary)
│   ├── dashboard/        # Dashboard-specific components
│   ├── resume/           # Resume-related components
│   ├── workspace/        # Workspace components
│   ├── business/         # Business tools components
│   └── subscription/     # Subscription and billing components
├── lib/                  # Utility libraries
│   ├── auth.ts          # Authentication configuration
│   ├── db.ts            # Database connection
│   ├── ai.ts            # AI service with usage tracking
│   ├── subscription.ts   # Subscription service with feature gating
│   └── utils.ts         # Utility functions
├── prisma/              # Database schema and migrations
├── public/              # Static assets (logos, images)
└── uploads/             # File uploads directory
```

## 🔧 Configuration

### Authentication
Configure OAuth providers in your `.env` file:
- Google OAuth: Get credentials from [Google Cloud Console](https://console.cloud.google.com/)
- GitHub OAuth: Get credentials from [GitHub Developer Settings](https://github.com/settings/developers)

### AI Model
The app uses Ollama with the `qwen2.5-coder:3b` model by default. You can configure different models in `lib/ai.ts`.

### Subscriptions
RevenueCat handles subscription management:
- Configure your RevenueCat project
- Set up webhook endpoints for subscription events
- Update subscription limits in `lib/subscription.ts`

## 🚀 Deployment

### Environment Setup
Ensure all production environment variables are configured:
- Database connection (PostgreSQL recommended)
- OAuth credentials for production domains
- RevenueCat API keys
- Ollama endpoint or alternative AI service

### Build & Deploy
```bash
# Build for production
npm run build

# Start production server
npm start
```

### Database Migration
```bash
# Deploy database changes to production
npx prisma migrate deploy
```

## 🧪 Development

### File Structure Guidelines
- Keep components small and focused
- Use TypeScript for type safety
- Follow Next.js App Router conventions
- Implement proper error boundaries
- Add loading states for better UX

### Code Quality
- ESLint and Prettier configured
- TypeScript strict mode enabled
- Tailwind CSS for consistent styling
- Server Actions for type-safe API calls

## 📝 License

This project is proprietary software. All rights reserved.

---

**Built with ❤️ for real users and real businesses.**