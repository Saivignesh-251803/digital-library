# 📚 Digital Library

A full-stack digital library management system with role-based access, cloud storage (Cloudinary), and cloud MySQL database.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 3, Java 17, Maven |
| Database | MySQL 8 (PlanetScale / Railway / Aiven) |
| Auth | JWT (JSON Web Tokens) |
| File Storage | Cloudinary (images + PDFs) |
| Frontend | React 18, Tailwind CSS |
| Containers | Docker + Docker Compose |

---

## 📁 Project Structure

```
digital-library/
├── backend/               ← Spring Boot API
│   ├── src/main/java/com/digitallibrary/
│   │   ├── config/        ← Security, Cloudinary, Exception handling
│   │   ├── controller/    ← REST endpoints
│   │   ├── dto/           ← Request/Response objects
│   │   ├── entity/        ← JPA entities (User, Book, BorrowRecord)
│   │   ├── repository/    ← Spring Data JPA repositories
│   │   ├── security/      ← JWT filter, UserDetailsService
│   │   └── service/       ← Business logic
│   ├── Dockerfile
│   └── pom.xml
├── frontend/              ← React app
│   ├── src/
│   │   ├── components/    ← Navbar, BookCard
│   │   ├── context/       ← AuthContext (JWT state)
│   │   ├── pages/         ← Home, Books, BookDetail, Login, Register
│   │   │   └── admin/     ← AdminDashboard, AdminBooks, AdminUsers
│   │   └── services/      ← Axios API calls
│   ├── Dockerfile
│   └── nginx.conf
├── database/
│   └── schema.sql         ← MySQL schema + seed data
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Maven 3.9+
- Node.js 20+
- MySQL 8 (local or cloud)
- Cloudinary account (free tier works)

---

### 1. Set Up Cloud Database

**Option A — PlanetScale (recommended, free tier)**
1. Go to https://planetscale.com → create a database named `digital_library`
2. Get your connection string from Dashboard → Connect → Java

**Option B — Railway**
1. Go to https://railway.app → New Project → MySQL
2. Copy the `DATABASE_URL` from Variables tab

**Option C — Local MySQL**
```bash
mysql -u root -p
source database/schema.sql
```

---

### 2. Set Up Cloudinary (Cloud File Storage)

1. Sign up at https://cloudinary.com (free tier: 25GB storage)
2. Copy your **Cloud Name**, **API Key**, **API Secret** from the dashboard

---

### 3. Configure Environment

```bash
cp .env.example .env
# Edit .env with your database and cloudinary credentials
```

---

### 4. Run with Docker (Recommended)

```bash
# Build and start all services
docker-compose up --build

# Frontend → http://localhost:3000
# Backend API → http://localhost:8080/api
# Swagger UI → http://localhost:8080/api/swagger-ui/index.html
```

---

### 5. Run Manually

**Backend:**
```bash
cd backend

# Set environment variables (or edit application.properties)
export DATABASE_URL="jdbc:mysql://localhost:3306/digital_library"
export DATABASE_USERNAME="root"
export DATABASE_PASSWORD="yourpassword"
export CLOUDINARY_CLOUD_NAME="your_cloud_name"
export CLOUDINARY_API_KEY="your_api_key"
export CLOUDINARY_API_SECRET="your_api_secret"

mvn spring-boot:run
# API runs on http://localhost:8080/api
```

**Frontend:**
```bash
cd frontend
npm install
REACT_APP_API_URL=http://localhost:8080/api npm start
# App runs on http://localhost:3000
```

---

## 🔑 Admin Login

| Field | Value |
|---|---|
| Email | `jasmithaattili@gmail.com` |
| Password | `jasmitha@24` |

> The admin account is **auto-created on first startup** via `CommandLineRunner`.

---

## 📖 API Endpoints

### Auth (Public)
```
POST /api/auth/login       → Login with email/password
POST /api/auth/register    → Register new user
```

### Books (Public GET, Admin POST/PUT/DELETE)
```
GET    /api/books                  → List all books (paginated)
GET    /api/books/{id}             → Book details
GET    /api/books/search?q=query   → Search books
GET    /api/books/categories        → List categories
GET    /api/books/category/{cat}   → Filter by category
POST   /api/books                  → Add book (Admin)
PUT    /api/books/{id}             → Update book (Admin)
DELETE /api/books/{id}             → Delete book (Admin)
```

### Admin Users (Admin only)
```
GET    /api/admin/users           → List all users
GET    /api/admin/users/{id}      → User details
POST   /api/admin/users           → Create user
PUT    /api/admin/users/{id}      → Update user
DELETE /api/admin/users/{id}      → Deactivate user
GET    /api/admin/users/stats     → Dashboard statistics
```

---

## 🌩️ Cloud Deployment

### Backend → Railway / Render / Fly.io
1. Push code to GitHub
2. Connect repo to Railway/Render
3. Set all environment variables from `.env.example`
4. Deploy

### Frontend → Vercel / Netlify
1. Connect GitHub repo
2. Set build command: `npm run build`
3. Set `REACT_APP_API_URL` to your deployed backend URL
4. Deploy

---

## 🎯 Features

### Public
- Browse all books with cover images
- Search by title, author, ISBN, category
- Filter by category
- View book details with PDF read option

### Authenticated Users
- Register/Login with JWT
- View personal profile

### Admin
- **Books**: Add, edit, remove books; upload cover images & PDFs to Cloudinary
- **Users**: Create, edit, deactivate user accounts; assign admin role
- **Dashboard**: Stats — total books, users, borrows

---

## 🔒 Security

- Passwords hashed with BCrypt
- JWT authentication (24h expiry)
- Role-based access control (ADMIN / USER)
- CORS configured per environment
- Input validation on all endpoints
