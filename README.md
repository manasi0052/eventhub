# EventHub – Event Management System

A full-stack Java + React event management application with JWT security, role-based access, and real-time seat tracking.

---

## 📁 Project Structure

```
Innovation Project/
├── eventhub-backend/     ← Spring Boot 3 REST API
└── eventhub-frontend/    ← React + Vite + Tailwind CSS UI
```

---

## ⚙️ Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Backend    | Java 17, Spring Boot 3.2, Spring Security, JWT |
| Database   | MySQL (auto-schema via Hibernate `update`)    |
| ORM        | Spring Data JPA + Hibernate                  |
| Auth       | JWT (jjwt 0.11.5) + BCrypt                   |
| Docs       | SpringDoc OpenAPI (Swagger UI)               |
| Frontend   | React 18, Vite, Tailwind CSS, Axios          |
| Charts     | Chart.js + react-chartjs-2                   |
| Forms      | React Hook Form                              |
| Toasts     | React Toastify                               |

---

## 🚀 Running Locally

### Prerequisites
- Java 17+ (JDK 23 works)
- MySQL running on `localhost:3306`
- Node.js 18+

### Backend

```bash
# From project root:
cd eventhub-backend

# Set your MySQL password if needed (or edit application.properties)
set DB_PASSWORD=yourpassword

# Run using the local Maven binary:
..\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run
```

The API starts on **http://localhost:8080**  
Swagger UI: **http://localhost:8080/swagger-ui.html**

> **MySQL setup**: The database `eventhub_db` is created automatically on first run.  
> Default connection: `root` / empty password on `localhost:3306`.

### Frontend

```bash
cd eventhub-frontend
npm install
npm run dev
```

The UI starts on **http://localhost:5173**

---

## 🔐 Default Roles

Register via `POST /api/auth/register` with `"role": "ADMIN"` to create an admin account.  
All other registrations default to `ROLE_USER`.

---

## 📡 Key API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, returns JWT |
| GET | `/api/events` | Public | List/search events |
| GET | `/api/events/{id}` | Public | Event details |
| POST | `/api/registrations/{eventId}` | User | Register for event |
| DELETE | `/api/registrations/{id}` | User | Cancel registration |
| GET | `/api/users/profile` | User/Admin | Get own profile |
| PUT | `/api/users/profile` | User/Admin | Update profile |
| GET | `/api/users/my-events` | User | My registrations |
| GET | `/api/admin/dashboard` | Admin | Stats + chart data |
| POST | `/api/admin/events` | Admin | Create event |
| PUT | `/api/admin/events/{id}` | Admin | Edit event |
| DELETE | `/api/admin/events/{id}` | Admin | Delete event |
| GET | `/api/admin/users` | Admin | All users |
| GET | `/api/admin/registrations` | Admin | All registrations |

---

## 🌐 Frontend Pages

| Route | Role | Page |
|-------|------|------|
| `/` | Public | Home (hero + featured events) |
| `/events` | Public | Browse + search + filter |
| `/events/:id` | Public | Details + Register/Cancel |
| `/login` | Public | Login form |
| `/register` | Public | Register form |
| `/dashboard` | User | User dashboard |
| `/my-events` | User | My bookings |
| `/profile` | User/Admin | Edit profile |
| `/admin/dashboard` | Admin | Stats + charts |
| `/admin/events` | Admin | Manage events table |
| `/admin/events/new` | Admin | Create event form |
| `/admin/events/edit/:id` | Admin | Edit event form |
| `/admin/users` | Admin | Users list |
| `/admin/registrations` | Admin | All registrations |

---

## 🔧 Environment Variables

### Backend (`application.properties`)
```properties
spring.datasource.password=${DB_PASSWORD:}
eventhub.app.jwtSecret=<your-secret>
eventhub.app.jwtExpirationMs=86400000
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:8080/api
```

---

## 📦 Build for Production

```bash
# Backend JAR
cd eventhub-backend
..\apache-maven-3.9.6\bin\mvn.cmd package -DskipTests

# Frontend bundle
cd eventhub-frontend
npm run build
```
