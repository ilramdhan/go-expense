# Expense Service

A Go-based microservice for expense tracking, providing CRUD operations for wallets, categories, transactions, and budgets.

## 🚀 Tech Stack

- **Language**: Go 1.22
- **Router**: Chi (go-chi/chi)
- **Database**: PostgreSQL 16
- **ORM**: sqlx
- **Auth**: JWT validation (shared with Auth Service)

## 📁 Project Structure

```
expense/
├── cmd/
│   └── main.go              # Application entry point
├── config/
│   └── config.go            # Environment configuration
├── internal/
│   ├── domain/              # Domain models and interfaces
│   │   ├── wallet.go
│   │   ├── category.go
│   │   ├── transaction.go
│   │   ├── budget.go
│   │   └── repository.go
│   ├── repository/          # Database implementations
│   │   └── pg_repository.go
│   ├── usecase/             # Business logic
│   │   └── expense_usecase.go
│   └── delivery/http/       # HTTP handlers
│       ├── handler.go
│       └── router.go
├── pkg/
│   ├── jwt/                 # JWT validation
│   │   └── jwt.go
│   └── middleware/          # HTTP middleware
│       └── auth.go
├── migrations/
│   └── 000001_init_schema.up.sql
├── .env.example
├── Dockerfile
├── go.mod
└── README.md
```

## 🔧 Getting Started

### Prerequisites

- Go 1.22+
- PostgreSQL 16+

### Installation

```bash
# Navigate to service directory
cd backend/services/expense

# Install dependencies
go mod download

# Copy environment file
cp .env.example .env
# Edit .env with your settings

# Run migrations
psql -h localhost -U postgres -d db_expense -f migrations/000001_init_schema.up.sql

# Start the service
go run cmd/main.go
```

The service will start at `http://localhost:8081`.

### Environment Variables

```env
# Server
PORT=8081
ENV=development

# Database
DATABASE_URL=postgres://postgres:postgres@localhost:5432/db_expense?sslmode=disable

# JWT (same secret as Auth Service)
JWT_SECRET=your-super-secret-jwt-key-min-32-chars

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

## 📡 API Endpoints

All endpoints require authentication via `Authorization: Bearer <token>` header.

### Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/dashboard/summary` | Get financial summary |
| GET | `/api/v1/dashboard/stats` | Get KPI statistics |
| GET | `/api/v1/dashboard/recent-transactions` | Get recent transactions |

### Wallets

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/wallets` | List all wallets |
| POST | `/api/v1/wallets` | Create new wallet |
| GET | `/api/v1/wallets/:id` | Get wallet by ID |
| PUT | `/api/v1/wallets/:id` | Update wallet |
| DELETE | `/api/v1/wallets/:id` | Delete wallet |

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/categories` | List categories |
| GET | `/api/v1/categories?type=EXPENSE` | Filter by type |
| POST | `/api/v1/categories` | Create category |
| PUT | `/api/v1/categories/:id` | Update category |
| DELETE | `/api/v1/categories/:id` | Delete category |
| POST | `/api/v1/categories/initialize` | Create default categories |

### Transactions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/transactions` | List (paginated) |
| GET | `/api/v1/transactions?page=1&limit=20` | With pagination |
| GET | `/api/v1/transactions?type=EXPENSE` | Filter by type |
| GET | `/api/v1/transactions?category_id=uuid` | Filter by category |
| GET | `/api/v1/transactions?search=groceries` | Search |
| POST | `/api/v1/transactions` | Create transaction |
| GET | `/api/v1/transactions/:id` | Get by ID |
| PUT | `/api/v1/transactions/:id` | Update transaction |
| DELETE | `/api/v1/transactions/:id` | Delete transaction |

### Budgets

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/budgets` | List all budgets |
| POST | `/api/v1/budgets` | Create budget |
| GET | `/api/v1/budgets/:id` | Get budget by ID |
| PUT | `/api/v1/budgets/:id` | Update budget |
| DELETE | `/api/v1/budgets/:id` | Delete budget |

## 📝 Request/Response Examples

### Create Wallet

**Request:**
```json
POST /api/v1/wallets
{
  "name": "Main Bank Account",
  "currency": "USD",
  "balance": 5000.00,
  "wallet_type": "BANK"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Main Bank Account",
    "currency": "USD",
    "balance": 5000.00,
    "wallet_type": "BANK",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### Create Transaction

**Request:**
```json
POST /api/v1/transactions
{
  "wallet_id": "wallet-uuid",
  "category_id": "category-uuid",
  "amount": 50.00,
  "type": "EXPENSE",
  "description": "Grocery shopping",
  "transaction_date": "2024-01-15T10:30:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "wallet_id": "wallet-uuid",
    "category_id": "category-uuid",
    "amount": 50.00,
    "type": "EXPENSE",
    "description": "Grocery shopping",
    "transaction_date": "2024-01-15T10:30:00Z",
    "category_name": "Groceries",
    "wallet_name": "Main Bank Account"
  }
}
```

### List Transactions (Paginated)

**Request:**
```
GET /api/v1/transactions?page=1&limit=20&type=EXPENSE
```

**Response:**
```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": "uuid",
        "amount": 50.00,
        "type": "EXPENSE",
        "description": "Grocery shopping",
        "category_name": "Groceries",
        "wallet_name": "Main Bank"
      }
    ],
    "total": 150,
    "page": 1,
    "limit": 20,
    "total_pages": 8
  }
}
```

### Create Budget

**Request:**
```json
POST /api/v1/budgets
{
  "category_id": "category-uuid",
  "amount_limit": 500.00,
  "period": "MONTHLY",
  "color_hex": "#10b981"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "category_id": "category-uuid",
    "amount_limit": 500.00,
    "period": "MONTHLY",
    "color_hex": "#10b981",
    "spent_amount": 0,
    "remaining_amount": 500.00,
    "spent_percentage": 0,
    "category_name": "Groceries"
  }
}
```

## 🗄️ Database Schema

```sql
-- Wallets
CREATE TABLE wallets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    currency CHAR(3) DEFAULT 'USD',
    balance DECIMAL(15, 2) DEFAULT 0,
    card_number VARCHAR(20),
    expiry VARCHAR(7),
    provider VARCHAR(50),
    icon VARCHAR(50),
    wallet_type VARCHAR(50) DEFAULT 'BANK',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(10) CHECK (type IN ('INCOME', 'EXPENSE')),
    icon VARCHAR(50),
    color_hex VARCHAR(7),
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Transactions
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    wallet_id UUID REFERENCES wallets(id) ON DELETE SET NULL,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    amount DECIMAL(15, 2) NOT NULL,
    type VARCHAR(10) CHECK (type IN ('INCOME', 'EXPENSE')),
    description TEXT,
    transaction_date TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Budgets
CREATE TABLE budgets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
    amount_limit DECIMAL(15, 2) NOT NULL,
    period VARCHAR(10) CHECK (period IN ('MONTHLY', 'WEEKLY')),
    color_hex VARCHAR(7),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

## 💼 Business Logic

### Wallet Types
- `BANK` - Bank account
- `CASH` - Cash wallet
- `CREDIT_CARD` - Credit card
- `DEBIT_CARD` - Debit card
- `E_WALLET` - E-wallet (GoPay, OVO, etc.)
- `INVESTMENT` - Investment account

### Transaction Types
- `INCOME` - Money coming in
- `EXPENSE` - Money going out

### Budget Periods
- `MONTHLY` - Monthly budget
- `WEEKLY` - Weekly budget

### Budget Calculation
When fetching budgets, the service calculates:
- `spent_amount`: Sum of transactions for the category in current period
- `remaining_amount`: `amount_limit - spent_amount`
- `spent_percentage`: `(spent_amount / amount_limit) * 100`

### Dashboard Stats
The dashboard provides:
- **Total Balance**: Sum of all wallet balances
- **Total Income**: Sum of income transactions (current/last month)
- **Total Expenses**: Sum of expense transactions (current/last month)
- **Spending Trend**: Daily spending for the past 30 days
- **Expense Breakdown**: Spending by category with percentages

## 🧪 Development

### Running Tests

```bash
go test ./...
```

### Building

```bash
go build -o expense-service cmd/main.go
```

### Docker

```bash
docker build -t expense-service .
docker run -p 8081:8081 expense-service
```

## 🔒 Security

- All endpoints require valid JWT token
- User can only access their own data
- Rate limiting: 100 requests/minute per IP
- CORS configured for frontend origin

## 📝 License

MIT License
