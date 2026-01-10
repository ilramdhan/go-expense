# Modern Expense Tracker - Monorepo

A full-stack expense tracking application built with a microservices architecture. This monorepo contains a Next.js frontend and two Go backend services for authentication and expense management.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                             Frontend                            │
│                       Next.js 16 (Port 3000)                    │
│    ┌─────────┐ ┌──────────────┐ ┌────────┐ ┌──────────────┐     │
│    │Dashboard│ │ Transactions │ │ Budget │ │ Wallets/Cards│     │
│    └─────────┘ └──────────────┘ └────────┘ └──────────────┘     │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP/REST
         ┌───────────────────┼───────────────────┐
         ▼                                       ▼
┌─────────────────────┐             ┌──────────────────────┐
│   Auth Service      │             │   Expense Service    │
│   Go (Port 8080)    │             │   Go (Port 8081)     │
│   ───────────────   │             │   ────────────────   │
│   • Registration    │             │   • Wallets CRUD     │
│   • Login/Logout    │             │   • Categories CRUD  │
│   • OAuth (Google,  │             │   • Transactions     │
│     GitHub)         │             │   • Budgets CRUD     │
│   • JWT Tokens      │             │   • Dashboard Stats  │
│   • Password Change │             │                      │
└──────────┬──────────┘             └──────────┬───────────┘
           │                                   │
           ▼                                   ▼
    ┌──────────────┐                    ┌──────────────┐
    │   db_auth    │                    │  db_expense  │
    │  PostgreSQL  │                    │  PostgreSQL  │
    └──────────────┘                    └──────────────┘
```

## 📁 Project Structure

```
expense-tracker-app/
├── README.md                 # This file
├── frontend/                 # Next.js frontend application
│   ├── README.md
│   ├── src/
│   │   ├── app/             # Next.js App Router pages
│   │   ├── components/      # React components
│   │   ├── contexts/        # React contexts (Auth, Toast)
│   │   └── lib/             # Utilities and API client
│   └── package.json
│
├── backend/                  # Backend services
│   ├── docker-compose.yml   # Docker setup for PostgreSQL
│   ├── init-db.sql          # Database initialization
│   │
│   └── services/
│       ├── auth/            # Authentication service
│       │   ├── README.md
│       │   ├── cmd/main.go
│       │   ├── config/
│       │   ├── internal/
│       │   └── migrations/
│       │
│       └── expense/         # Expense management service
│           ├── README.md
│           ├── cmd/main.go
│           ├── config/
│           ├── internal/
│           └── migrations/
│
└── docs/                     # Additional documentation
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **Go** 1.22+
- **PostgreSQL** 16+ (or Docker)
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/expense-tracker-app.git
cd expense-tracker-app
```

### 2. Start PostgreSQL Database

Using Docker (recommended):
```bash
cd backend
docker-compose up -d postgres
```

Or use an existing PostgreSQL instance and update connection strings.

### 3. Run Database Migrations

```bash
# Auth service database
psql -h localhost -U postgres -d db_auth -f backend/services/auth/migrations/000001_init_schema.up.sql

# Expense service database
psql -h localhost -U postgres -d db_expense -f backend/services/expense/migrations/000001_init_schema.up.sql
```

### 4. Configure Environment Variables

```bash
# Auth service
cp backend/services/auth/.env.example backend/services/auth/.env
# Edit with your settings

# Expense service
cp backend/services/expense/.env.example backend/services/expense/.env
# Edit with your settings
```

### 5. Start Backend Services

Terminal 1 - Auth Service:
```bash
cd backend/services/auth
go run cmd/main.go
# Server starts at http://localhost:8080
```

Terminal 2 - Expense Service:
```bash
cd backend/services/expense
go run cmd/main.go
# Server starts at http://localhost:8081
```

### 6. Start Frontend

Terminal 3:
```bash
cd frontend
npm install
npm run dev
# Application available at http://localhost:3000
```

### 7. Seed Sample Data (Optional)

The app provides a data seeder to populate your account with sample data (categories, wallets, budgets, and transactions).

> **Note:** The seeder is idempotent - running it multiple times will first clean up existing data, then insert fresh sample data. This is useful for resetting to a known state.

**Step 1: Register a new user** via the frontend at http://localhost:3000/register

**Step 2: Get your user ID** from the database:
```bash
docker exec -it expense-tracker-db psql -U postgres -d db_auth -c "SELECT id, email FROM users;"
```

**Step 3: Run the seeder** with your user ID:
```bash
cd backend/services/expense
go run cmd/seeder/main.go --user-id=<YOUR_USER_UUID>
```

**What gets seeded:**
| Data | Count | Description |
|------|-------|-------------|
| Expense Categories | 10 | Food, Transport, Shopping, Entertainment, etc. |
| Income Categories | 5 | Salary, Freelance, Investments, etc. |
| Wallets | 3 | Cash ($5k), Bank Account ($15k), Credit Card ($2.5k) |
| Budgets | 5 | Monthly limits for expense categories |
| Transactions | 20 | Mix of income/expense over last 30 days |

**Verify seeded data:**
```bash
# Check categories
docker exec -it expense-tracker-db psql -U postgres -d db_expense \
  -c "SELECT name, type FROM categories WHERE user_id='<YOUR_USER_UUID>';"

# Check wallets
docker exec -it expense-tracker-db psql -U postgres -d db_expense \
  -c "SELECT name, balance FROM wallets WHERE user_id='<YOUR_USER_UUID>';"
```

## 🌟 Features

### User Management
- Email/password registration and login
- OAuth integration (Google, GitHub)
- JWT-based authentication with refresh tokens
- Profile management
- Password change

### Expense Tracking
- **Wallets**: Manage multiple wallets (bank, cash, e-wallet, cards)
- **Categories**: Customizable income/expense categories with colors and icons
- **Transactions**: Full CRUD with filtering, search, and pagination
- **Budgets**: Set spending limits per category

### Dashboard
- Real-time financial overview
- KPI stats (total balance, income, expenses)
- Spending trend charts
- Expense breakdown by category
- Recent transactions

### Settings
- Profile editing
- Category management
- Security settings (password change)
- Preferences (currency, date format, notifications)
- Data export (CSV)

## 🔒 Security Features

- **JWT Access Tokens**: Short-lived (15 min) for API authentication
- **Refresh Tokens**: Long-lived (7 days) in HTTP-only cookies
- **Password Hashing**: bcrypt with secure cost factor
- **CORS Protection**: Configured for frontend origin
- **Rate Limiting**: 100 requests/minute per IP
- **OAuth State**: CSRF protection for OAuth flows

## 📚 API Documentation

### Auth Service (localhost:8080)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login with email/password |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| POST | `/api/v1/auth/logout` | Logout and invalidate tokens |
| GET | `/api/v1/auth/me` | Get current user |
| PUT | `/api/v1/auth/profile` | Update profile |
| PUT | `/api/v1/auth/password` | Change password |
| GET | `/api/v1/auth/google` | Initiate Google OAuth |
| GET | `/api/v1/auth/github` | Initiate GitHub OAuth |

### Expense Service (localhost:8081)

| Method | Endpoint | Description |
|--------|----------|-------------|
| **Dashboard** |
| GET | `/api/v1/dashboard/summary` | Summary stats |
| GET | `/api/v1/dashboard/stats` | KPI statistics |
| GET | `/api/v1/dashboard/recent-transactions` | Recent activity |
| **Wallets** |
| GET | `/api/v1/wallets` | List wallets |
| POST | `/api/v1/wallets` | Create wallet |
| PUT | `/api/v1/wallets/:id` | Update wallet |
| DELETE | `/api/v1/wallets/:id` | Delete wallet |
| **Categories** |
| GET | `/api/v1/categories` | List categories |
| POST | `/api/v1/categories` | Create category |
| PUT | `/api/v1/categories/:id` | Update category |
| DELETE | `/api/v1/categories/:id` | Delete category |
| **Transactions** |
| GET | `/api/v1/transactions` | List (paginated) |
| POST | `/api/v1/transactions` | Create transaction |
| PUT | `/api/v1/transactions/:id` | Update transaction |
| DELETE | `/api/v1/transactions/:id` | Delete transaction |
| **Budgets** |
| GET | `/api/v1/budgets` | List budgets |
| POST | `/api/v1/budgets` | Create budget |
| PUT | `/api/v1/budgets/:id` | Update budget |
| DELETE | `/api/v1/budgets/:id` | Delete budget |

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Context API
- **HTTP Client**: Axios
- **Icons**: Material Symbols

### Backend
- **Language**: Go 1.22
- **Router**: Chi
- **Database**: PostgreSQL 16
- **ORM**: sqlx
- **Auth**: JWT (golang-jwt)
- **OAuth**: Google, GitHub

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Chi Router](https://go-chi.io/) - Go HTTP router
- [Material Symbols](https://fonts.google.com/icons) - Icons
