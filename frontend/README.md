# Modern Expense Tracker - Frontend

A modern, responsive expense tracking web application built with Next.js 16 and TypeScript.

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Icons**: Material Symbols (Google Fonts)

## 📦 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth group (login, register)
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/              # Protected dashboard routes
│   │   ├── layout.tsx            # Dashboard layout with sidebar
│   │   ├── dashboard/page.tsx    # Main overview
│   │   ├── transactions/page.tsx
│   │   ├── budget/page.tsx
│   │   ├── cards/page.tsx
│   │   └── settings/page.tsx
│   ├── (marketing)/              # Public marketing pages
│   │   ├── page.tsx              # Landing page
│   │   ├── features/page.tsx
│   │   ├── pricing/page.tsx
│   │   └── about/page.tsx
│   ├── auth/callback/page.tsx    # OAuth callback handler
│   └── layout.tsx                # Root layout
│
├── components/
│   ├── features/                 # Feature-specific components
│   │   ├── transactions/
│   │   ├── budget/
│   │   ├── cards/
│   │   └── settings/
│   ├── shared/                   # Shared layout components
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── ui/                       # Reusable UI components
│       ├── Input.tsx
│       ├── Label.tsx
│       ├── Select.tsx
│       └── ConfirmModal.tsx
│
├── contexts/                     # React Context providers
│   ├── AuthContext.tsx           # Authentication state
│   └── ToastContext.tsx          # Toast notifications
│
├── lib/
│   ├── api.ts                    # API client with Axios
│   └── utils.ts                  # Utility functions
│
└── types/
    └── dashboard.ts              # TypeScript type definitions
```

## 🔧 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`.

### Environment Variables

```env
# API URLs (optional, defaults shown)
NEXT_PUBLIC_AUTH_API_URL=http://localhost:8080
NEXT_PUBLIC_EXPENSE_API_URL=http://localhost:8081
```

## 📱 Pages and Features

### Public Pages
- **Landing Page** (`/`) - Marketing homepage
- **Features** (`/features`) - Feature showcase
- **Pricing** (`/pricing`) - Pricing plans
- **About** (`/about`) - About page

### Authentication
- **Login** (`/login`) - Email/password and OAuth
- **Register** (`/register`) - New account creation
- **OAuth Callback** (`/auth/callback`) - OAuth redirect handler

### Dashboard (Protected)
- **Overview** (`/dashboard`) - Financial summary with charts
- **Transactions** (`/transactions`) - Transaction management with CRUD
- **Budget** (`/budget`) - Budget tracking and management
- **Cards/Wallets** (`/cards`) - Wallet/card management
- **Settings** (`/settings`) - Profile, categories, security, preferences

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#137fec)
- **Success**: Emerald (#10b981)
- **Warning**: Amber (#fbbf24)
- **Error**: Rose (#f43f5e)
- **Neutral**: Zinc shades

### Dark Mode
Full dark mode support with automatic system preference detection.

## 🔐 Authentication

The application uses JWT-based authentication:

1. **Access Token**: Short-lived (15 min), stored in localStorage
2. **Refresh Token**: Long-lived (7 days), stored as HTTP-only cookie
3. **Auto Refresh**: Axios interceptor automatically refreshes expired tokens

### OAuth Providers
- Google OAuth
- GitHub OAuth

## 📡 API Integration

The API client (`src/lib/api.ts`) provides:

- Automatic token injection via Axios interceptors
- Token refresh on 401 responses
- Type-safe API functions for all endpoints
- Error handling with toast notifications

Example usage:
```typescript
import { getTransactions, createTransaction } from '@/lib/api';

// Fetch transactions with filters
const result = await getTransactions({
  page: 1,
  limit: 20,
  type: 'EXPENSE'
});

// Create a new transaction
await createTransaction({
  amount: 50.00,
  type: 'EXPENSE',
  description: 'Groceries',
  category_id: 'category-uuid',
  wallet_id: 'wallet-uuid',
  transaction_date: new Date().toISOString()
});
```

## 🧪 Development

### Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

### Code Style

- ESLint for linting
- Prettier for formatting
- TypeScript strict mode enabled

## 📦 Building for Production

```bash
# Create production build
npm run build

# The build output is in .next/
```

## 🤝 Contributing

1. Follow the established component patterns
2. Use TypeScript for all new files
3. Ensure dark mode compatibility
4. Add proper error handling
5. Include toast notifications for user feedback

## 📝 License

MIT License
