# Auth Service

A Go-based authentication microservice providing user registration, login, OAuth, and JWT token management.

## 🚀 Tech Stack

- **Language**: Go 1.22
- **Router**: Chi (go-chi/chi)
- **Database**: PostgreSQL 16
- **ORM**: sqlx
- **Auth**: JWT (golang-jwt)
- **OAuth**: Google, GitHub
- **Password**: bcrypt

## 📁 Project Structure

```
auth/
├── cmd/
│   └── main.go              # Application entry point
├── config/
│   └── config.go            # Environment configuration
├── internal/
│   ├── domain/              # Domain models and interfaces
│   │   ├── user.go
│   │   ├── preferences.go
│   │   └── repository.go
│   ├── repository/          # Database implementations
│   │   └── pg_repository.go
│   ├── usecase/             # Business logic
│   │   └── auth_usecase.go
│   └── delivery/http/       # HTTP handlers
│       ├── handler.go
│       └── router.go
├── pkg/
│   ├── jwt/                 # JWT utilities
│   │   └── jwt.go
│   └── validator/           # Request validation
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
cd backend/services/auth

# Install dependencies
go mod download

# Copy environment file
cp .env.example .env
# Edit .env with your settings

# Run migrations
psql -h localhost -U postgres -d db_auth -f migrations/000001_init_schema.up.sql

# Start the service
go run cmd/main.go
```

The service will start at `http://localhost:8080`.

### Environment Variables

```env
# Server
PORT=8080
ENV=development

# Database
DATABASE_URL=postgres://postgres:postgres@localhost:5432/db_auth?sslmode=disable

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=168h

# Frontend URL (for OAuth redirects)
FRONTEND_URL=http://localhost:3000

# OAuth - Google
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URL=http://localhost:8080/api/v1/auth/google/callback

# OAuth - GitHub
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GITHUB_REDIRECT_URL=http://localhost:8080/api/v1/auth/github/callback
```

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/auth/register` | Register new user | No |
| POST | `/api/v1/auth/login` | Login with credentials | No |
| POST | `/api/v1/auth/refresh` | Refresh access token | Cookie |
| POST | `/api/v1/auth/logout` | Logout user | Yes |

### User Profile

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/auth/me` | Get current user | Yes |
| PUT | `/api/v1/auth/profile` | Update profile | Yes |
| PUT | `/api/v1/auth/password` | Change password | Yes |

### Preferences

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/auth/preferences` | Get preferences | Yes |
| PUT | `/api/v1/auth/preferences` | Update preferences | Yes |

### OAuth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/auth/google` | Initiate Google OAuth | No |
| GET | `/api/v1/auth/google/callback` | Google callback | No |
| GET | `/api/v1/auth/github` | Initiate GitHub OAuth | No |
| GET | `/api/v1/auth/github/callback` | GitHub callback | No |

## 📝 Request/Response Examples

### Register

**Request:**
```json
POST /api/v1/auth/register
{
  "email": "user@example.com",
  "password": "securepassword123",
  "full_name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1...",
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "full_name": "John Doe",
      "created_at": "2024-01-01T00:00:00Z"
    }
  }
}
```

### Login

**Request:**
```json
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1...",
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "full_name": "John Doe"
    }
  }
}
```

## 🔐 Authentication Flow

### JWT Authentication
1. User logs in with credentials
2. Server generates access token (15 min) and refresh token (7 days)
3. Access token returned in response body
4. Refresh token set as HTTP-only cookie
5. Client includes access token in `Authorization: Bearer <token>` header

### OAuth Flow
1. Frontend redirects to `/api/v1/auth/google` or `/api/v1/auth/github`
2. Server redirects to OAuth provider with state parameter
3. User authenticates with provider
4. Provider redirects back with authorization code
5. Server exchanges code for tokens and user info
6. Server creates/updates user and generates JWT
7. Server redirects to frontend: `/auth/callback?access_token=...`

## 🗄️ Database Schema

```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    full_name VARCHAR(255),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    bio TEXT,
    avatar_url VARCHAR(500),
    provider VARCHAR(50),
    provider_id VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Refresh tokens
CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User preferences
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    currency CHAR(3) DEFAULT 'USD',
    date_format VARCHAR(20) DEFAULT 'MM/DD/YYYY',
    email_notifications BOOLEAN DEFAULT true,
    budget_alerts BOOLEAN DEFAULT false,
    monthly_reports BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

## 🔒 Security Features

- **Password Hashing**: bcrypt with cost factor of 10
- **JWT Tokens**: Signed with HMAC-SHA256
- **Refresh Tokens**: Hashed before storage
- **Rate Limiting**: 100 requests/minute per IP
- **CORS**: Configured for frontend origin
- **OAuth State**: CSRF protection with random state parameter

## 🧪 Development

### Running Tests

```bash
go test ./...
```

### Building

```bash
go build -o auth-service cmd/main.go
```

### Docker

```bash
docker build -t auth-service .
docker run -p 8080:8080 auth-service
```

## 🛠️ Configuration

### OAuth Setup

#### Google
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Navigate to APIs & Services > Credentials
4. Create OAuth 2.0 Client ID
5. Set redirect URI: `http://localhost:8080/api/v1/auth/google/callback`
6. Copy Client ID and Secret to `.env`

#### GitHub
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set callback URL: `http://localhost:8080/api/v1/auth/github/callback`
4. Copy Client ID and Secret to `.env`

## 📝 License

MIT License
