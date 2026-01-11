# 🚀 Production Deployment Guide - Coolify + VPS

Panduan lengkap untuk deploy Expense Tracker App ke VPS menggunakan **Coolify** dengan shared PostgreSQL dan MinIO.

## 📋 Prerequisites

- VPS dengan minimal 4GB RAM, 2 vCPU, 50GB SSD
- Domain yang sudah diarahkan ke VPS (e.g., `api.yourdomain.com`, `app.yourdomain.com`)
- GitHub repository
- Coolify sudah terinstall di VPS

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                           VPS (Coolify)                              │
├─────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                  │
│  │   Frontend  │  │ Auth Service│  │Expense Svc  │  (Your Apps)     │
│  │  (Next.js)  │  │    (Go)     │  │    (Go)     │                  │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘                  │
│         │                │                │                          │
│  ┌──────┴────────────────┴────────────────┴──────┐                  │
│  │            Traefik (Reverse Proxy)            │  (Coolify Built-in)│
│  └──────┬────────────────┬────────────────┬──────┘                  │
│         │                │                │                          │
│  ┌──────┴──────┐  ┌──────┴──────┐  ┌──────┴──────┐                  │
│  │ PostgreSQL  │  │    MinIO    │  │    Redis    │ (Shared Services) │
│  │  (Shared)   │  │  (Shared)   │  │ (Optional)  │                  │
│  └─────────────┘  └─────────────┘  └─────────────┘                  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📦 Step 1: Setup Shared Services di Coolify

### 1.1 PostgreSQL (Shared Database)

1. Di Coolify, buka **Services** → **New Service** → **PostgreSQL**
2. Konfigurasi:
   ```
   Name: shared-postgres
   Version: 16
   Username: postgres
   Password: <STRONG_PASSWORD>
   Default Database: postgres
   ```
3. **Important**: Enable "Make it publicly available" HANYA jika perlu akses dari luar. Untuk internal, gunakan internal network.
4. Catat **Internal URL**: `postgres://postgres:<password>@shared-postgres:5432`

### 1.2 Create Databases untuk Project

Connect ke PostgreSQL dan buat database:
```sql
CREATE DATABASE db_auth;
CREATE DATABASE db_expense;
-- Untuk project lain nanti:
-- CREATE DATABASE db_otherprojlect;
```

### 1.3 MinIO (Shared Object Storage) - Optional

1. **Services** → **New Service** → **MinIO**
2. Konfigurasi:
   ```
   Name: shared-minio
   Root User: minioadmin
   Root Password: <STRONG_PASSWORD>
   ```
3. Buat bucket untuk setiap project via MinIO Console

---

## 📦 Step 2: Deploy Backend Services

### 2.1 Auth Service

1. **Applications** → **New Application** → **GitHub**
2. Pilih repository dan branch
3. Konfigurasi:
   ```yaml
   # Build Settings
   Build Pack: Dockerfile
   Dockerfile Location: /backend/services/auth/Dockerfile
   
   # Port
   Exposed Port: 8080
   
   # Domain
   Domain: auth-api.yourdomain.com
   ```

4. **Environment Variables**:
   ```env
   SERVER_PORT=8080
   DATABASE_URL=postgres://postgres:<password>@shared-postgres:5432/db_auth?sslmode=disable
   JWT_SECRET_KEY=<GENERATE_SECURE_64_CHAR_KEY>
   FRONTEND_URL=https://app.yourdomain.com
   
   # OAuth - Get from providers
   GOOGLE_CLIENT_ID=<your-google-client-id>
   GOOGLE_CLIENT_SECRET=<your-google-client-secret>
   GOOGLE_REDIRECT_URL=https://auth-api.yourdomain.com/api/v1/auth/google/callback
   
   GITHUB_CLIENT_ID=<your-github-client-id>
   GITHUB_CLIENT_SECRET=<your-github-client-secret>
   GITHUB_REDIRECT_URL=https://auth-api.yourdomain.com/api/v1/auth/github/callback
   ```

### 2.2 Expense Service

1. **New Application** → **GitHub**
2. Konfigurasi:
   ```yaml
   Build Pack: Dockerfile
   Dockerfile Location: /backend/services/expense/Dockerfile
   Exposed Port: 8081
   Domain: expense-api.yourdomain.com
   ```

3. **Environment Variables**:
   ```env
   SERVER_PORT=8081
   DATABASE_URL=postgres://postgres:<password>@shared-postgres:5432/db_expense?sslmode=disable
   JWT_SECRET_KEY=<SAME_KEY_AS_AUTH_SERVICE>
   ```

---

## 📦 Step 3: Deploy Frontend

1. **New Application** → **GitHub**
2. Konfigurasi:
   ```yaml
   Build Pack: Nixpacks (atau Dockerfile)
   Base Directory: /frontend
   Exposed Port: 3000
   Domain: app.yourdomain.com
   ```

3. **Environment Variables**:
   ```env
   NEXT_PUBLIC_AUTH_API_URL=https://auth-api.yourdomain.com/api/v1
   NEXT_PUBLIC_EXPENSE_API_URL=https://expense-api.yourdomain.com/api/v1
   ```

4. **Build Command** (jika menggunakan Nixpacks):
   ```bash
   npm run build
   ```

5. **Start Command**:
   ```bash
   npm start
   ```

---

## 🔧 Step 4: Modify Code for Production

### 4.1 Update Frontend API Config

Edit `frontend/src/lib/api.ts`:
```typescript
// Change from hardcoded localhost to environment variables
const AUTH_API_URL = process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8080/api/v1';
const EXPENSE_API_URL = process.env.NEXT_PUBLIC_EXPENSE_API_URL || 'http://localhost:8081/api/v1';
```

### 4.2 Update OAuth Redirect URLs

Di Google Cloud Console dan GitHub OAuth App, tambahkan production redirect URLs:
- `https://auth-api.yourdomain.com/api/v1/auth/google/callback`
- `https://auth-api.yourdomain.com/api/v1/auth/github/callback`

### 4.3 CORS Configuration (Backend)

Pastikan backend mengizinkan domain frontend:
```go
// auth service & expense service main.go
e.Use(middleware.CORSWithConfig(middleware.CORSConfig{
    AllowOrigins: []string{
        "https://app.yourdomain.com",
        "http://localhost:3000", // for development
    },
    AllowCredentials: true,
}))
```

---

## 🗂️ Production docker-compose.yml (Alternative)

Jika ingin deploy dengan docker-compose langsung di VPS:

```yaml
version: "3.8"

services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_AUTH_API_URL=https://auth-api.yourdomain.com/api/v1
      - NEXT_PUBLIC_EXPENSE_API_URL=https://expense-api.yourdomain.com/api/v1
    depends_on:
      - auth-service
      - expense-service

  auth-service:
    build:
      context: ./backend/services/auth
      dockerfile: Dockerfile
    ports:
      - "8080:8080"
    environment:
      - DATABASE_URL=postgres://postgres:password@shared-postgres:5432/db_auth?sslmode=disable
      - JWT_SECRET_KEY=${JWT_SECRET_KEY}
      - FRONTEND_URL=https://app.yourdomain.com
      # OAuth env vars...
    networks:
      - app-network
      - coolify  # Connect to Coolify's shared network

  expense-service:
    build:
      context: ./backend/services/expense
      dockerfile: Dockerfile
    ports:
      - "8081:8081"
    environment:
      - DATABASE_URL=postgres://postgres:password@shared-postgres:5432/db_expense?sslmode=disable
      - JWT_SECRET_KEY=${JWT_SECRET_KEY}
    networks:
      - app-network
      - coolify

networks:
  app-network:
    driver: bridge
  coolify:
    external: true  # Shared Coolify network
```

---

## ✅ Deployment Checklist

- [ ] PostgreSQL shared service running di Coolify
- [ ] Databases `db_auth` dan `db_expense` sudah dibuat
- [ ] Auth Service deployed dengan environment variables
- [ ] Expense Service deployed dengan environment variables
- [ ] Frontend deployed dengan API URLs
- [ ] SSL/HTTPS enabled (otomatis oleh Coolify via Let's Encrypt)
- [ ] OAuth redirect URLs updated di Google/GitHub
- [ ] Run database migrations
- [ ] Test login/register flow
- [ ] Test all CRUD operations

---

## 🔐 Security Best Practices

1. **JWT Secret**: Gunakan minimal 64 karakter random
   ```bash
   openssl rand -base64 64
   ```

2. **Database Password**: Gunakan password yang kuat
   ```bash
   openssl rand -base64 32
   ```

3. **Environment Variables**: JANGAN commit ke Git, gunakan Coolify's secret management

4. **HTTPS**: Wajib untuk production (Coolify auto-configure Let's Encrypt)

5. **Firewall**: Tutup semua port kecuali 80, 443, dan 22 (SSH)

---

## 🔄 CI/CD dengan GitHub

Coolify otomatis mendukung GitHub integration:
1. Connect GitHub repository
2. Set branch untuk deploy (e.g., `main`)
3. Enable auto-deploy on push
4. Setiap push ke `main` akan trigger rebuild & redeploy

---

## ❓ FAQ

**Q: Apakah perlu ubah docker-compose.yml yang ada?**
A: Tidak. Docker-compose yang ada untuk **development**. Production menggunakan Coolify yang manage containers secara terpisah.

**Q: Bagaimana dengan database migrations?**
A: Jalankan sekali setelah deploy pertama:
```bash
# SSH ke VPS, masuk ke container
docker exec -it <auth-container-id> /bin/sh
# Run migration (jika ada CLI)
```

**Q: Cost estimation untuk VPS?**
A: 
- **Small** (2GB RAM): $10-15/bulan - Cukup untuk 1-2 project
- **Medium** (4GB RAM): $20-30/bulan - Recommended untuk 3-5 projects
- **Large** (8GB+ RAM): $40+/bulan - Untuk banyak project + traffic tinggi

---

## 🎯 Summary

Project ini **SUDAH SIAP** untuk deploy production dengan Coolify karena:
- ✅ Dockerized services
- ✅ Environment-based configuration
- ✅ Stateless services (database terpisah)
- ✅ Microservice architecture

Yang perlu dilakukan:
1. Setup shared PostgreSQL di Coolify
2. Deploy setiap service secara terpisah
3. Configure environment variables
4. Update OAuth redirect URLs
