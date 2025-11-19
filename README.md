# JobBoardAPI

**JobBoardAPI** — ish e'lonlarini boshqarish uchun mo'ljallangan backend API. Ish e'lonlari, kompaniyalar, foydalanuvchilar, arizalar va sharhlarni CRUD operatsiyalari orqali boshqarish imkoniyatini beradi.

## 🚀 Loyiha Setup

### 1. Dependencies O'rnatish

```bash
npm install
```

### 2. Database Configuration

`.env` faylida PostgreSQL ulanish sozlamalarini qo'ygan. Misal:

```
NODE_ENV=development
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=1234
DB_NAME=jobboard_db
JWT_ACCESS_SECRET=your_access_secret_key_change_this
JWT_REFRESH_SECRET=your_refresh_secret_key_change_this
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
SALT_ROUNDS=10
```

### 3. Database Migrations

```bash
npx knex migrate:latest --env development
```

### 4. Serverni Ishga Tushirish

**Development Mode (nodemon bilan):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

Server `http://localhost:3000` da ishga tushadi.

---

## 📚 API Endpoints

### Auth API (`/api/auth`)

| Method | Endpoint | Ta'rifi |
|--------|----------|---------|
| POST | `/signup` | Yangi foydalanuvchi ro'yxatdan o'tkazish |
| POST | `/signin` | Tizimga kirish |
| POST | `/verify-otp` | OTP ni tasdiqlash |
| POST | `/refresh-token` | Access tokenni yangilash |
| GET | `/me` | Hozirgi foydalanuvchi ma'lumotlarini olish |
| GET | `/logout` | Tizimdan chiqish |

**Example: Signup**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "testuser",
    "password": "password123",
    "confirmPassword": "password123",
    "role": "job_seeker",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

**Example: Signin**
```bash
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

---

### Jobs API (`/api/jobs`)

| Method | Endpoint | Ta'rifi | Auth |
|--------|----------|---------|------|
| POST | `/` | Yangi ish e'loni yaratish | ✅ |
| GET | `/` | Barcha ish e'lonlarini olish | ❌ |
| GET | `/:id` | ID bo'yicha ish e'lonini olish | ❌ |
| PUT | `/:id` | Ish e'lonini yangilash | ✅ |
| DELETE | `/:id` | Ish e'lonini o'chirish | ✅ |

**Example: Create Job**
```bash
curl -X POST http://localhost:3000/api/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Senior Developer",
    "description": "We are looking for experienced developers",
    "companyId": "company-uuid",
    "location": "Tashkent",
    "salaryRange": {"min": 1000, "max": 2000},
    "employmentType": "full_time",
    "requirements": {
      "education": "Bachelor",
      "skills": ["JavaScript", "Node.js", "React"]
    },
    "status": "open"
  }'
```

---

### Companies API (`/api/companies`)

| Method | Endpoint | Ta'rifi | Auth |
|--------|----------|---------|------|
| POST | `/` | Yangi kompaniya yaratish | ✅ |
| GET | `/` | Barcha kompaniyalarni olish | ❌ |
| GET | `/:id` | ID bo'yicha kompaniyani olish | ❌ |
| PUT | `/:id` | Kompaniyani yangilash | ✅ |
| DELETE | `/:id` | Kompaniyani o'chirish | ✅ |

**Example: Create Company**
```bash
curl -X POST http://localhost:3000/api/companies \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Tech Company Inc",
    "description": "Leading tech company",
    "website": "https://techcompany.com",
    "location": "Tashkent",
    "industry": "Technology",
    "size": 150
  }'
```

---

### Applications API (`/api/applications`)

| Method | Endpoint | Ta'rifi | Auth |
|--------|----------|---------|------|
| POST | `/` | Yangi ariza qo'shish | ✅ |
| GET | `/` | Barcha arizalarni olish | ✅ |
| GET | `/:id` | ID bo'yicha arizani olish | ✅ |
| PUT | `/:id` | Arizani yangilash | ✅ |
| DELETE | `/:id` | Arizani o'chirish | ✅ |

**Example: Create Application**
```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "jobId": "job-uuid",
    "resumeUrl": "https://example.com/resume.pdf",
    "coverLetter": "I am interested in this position..."
  }'
```

---

### Reviews API (`/api/reviews`)

| Method | Endpoint | Ta'rifi | Auth |
|--------|----------|---------|------|
| POST | `/` | Yangi sharh qo'shish | ✅ |
| GET | `/` | Barcha sharhlarni olish | ❌ |
| GET | `/:id` | ID bo'yicha sharhni olish | ❌ |
| PUT | `/:id` | Sharhni yangilash | ✅ |
| DELETE | `/:id` | Sharhni o'chirish | ✅ |

**Example: Create Review**
```bash
curl -X POST http://localhost:3000/api/reviews \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "companyId": "company-uuid",
    "rating": 4,
    "comment": "Great company to work for!"
  }'
```

---

### Users API (`/api/users`)

| Method | Endpoint | Ta'rifi | Auth |
|--------|----------|---------|------|
| GET | `/profile` | Foydalanuvchi profilini olish | ✅ |

---

## 🔐 Authentication

API JWT (JSON Web Token) asosida autentifikatsiyani qo'llaydi.

### Token Qo'llash

Har bir ishchi requestni `Authorization` sarlavhasiga token qo'yish kerak:

```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Token Yangilash

Access token muddati tugaganda, refresh token orqali yangi token olish:

```bash
curl -X POST http://localhost:3000/api/auth/refresh-token \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "YOUR_REFRESH_TOKEN"
  }'
```

---

## 🛡️ Role-based Authorization

API uchta rolni qo'llaydi:

- **job_seeker**: O'z arizalarni va sharhlarni boshqarish
- **recruiter**: Ish e'lonlari va kompaniyalarni boshqarish
- **admin**: Barcha resurslarni boshqarish

---

## 📦 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  username VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  first_name VARCHAR,
  last_name VARCHAR,
  role ENUM('job_seeker', 'recruiter', 'admin'),
  status ENUM('active', 'inactive'),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Jobs Table
```sql
CREATE TABLE jobs (
  id UUID PRIMARY KEY,
  title VARCHAR NOT NULL,
  description TEXT,
  company_id UUID REFERENCES companies(id),
  location VARCHAR,
  salary_range JSONB,
  employment_type VARCHAR,
  requirements JSONB,
  status ENUM('open', 'closed'),
  posted_by UUID REFERENCES users(id),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Companies Table
```sql
CREATE TABLE companies (
  id UUID PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  website VARCHAR,
  location VARCHAR,
  industry VARCHAR,
  size INTEGER,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Applications Table
```sql
CREATE TABLE applications (
  id UUID PRIMARY KEY,
  job_id UUID REFERENCES jobs(id),
  user_id UUID REFERENCES users(id),
  resume_url VARCHAR,
  cover_letter TEXT,
  status ENUM('submitted', 'reviewed', 'interviewing', 'hired', 'rejected'),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Reviews Table
```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY,
  company_id UUID REFERENCES companies(id),
  user_id UUID REFERENCES users(id),
  rating INTEGER,
  comment TEXT,
  status ENUM('approved', 'pending', 'rejected'),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

---

## 🧪 Testing

### Postman Collection

`imtihon3.postman_collection.json` faylini Postman'ga import qilib, barcha endpoint'larni test qilish mumkin.

### cURL Examples

Yuqorida API endpoints bo'limida cURL misollar bilan berilgan.

---

## 📝 Error Handling

API quyidagi error formatida javob beradi:

```json
{
  "message": "Error description here"
}
```

### Common Status Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
- **500**: Internal Server Error

---

## 🔧 Technology Stack

- **Backend**: Node.js + Express.js
- **Database**: PostgreSQL + Knex.js
- **Authentication**: JWT
- **Password Hashing**: bcrypt
- **ID Generation**: UUID v4

---

## 📄 License

ISC

---

## 👥 Contributing

Issues va pull requests taklif qilinadi!
