# 🚗 DriveElite — Car Rental Management System

**Enterprise-grade Full Stack Application**  
**Backend:** Java 21 + Spring Boot 3.2.3 | **Frontend:** React.js 18 | **Database:** MySQL 8.0

---

## 📁 Project Structure

```
SPRING BOOT PRJCT/
├── backend/                  # Spring Boot 3.2.3 Maven Project
│   ├── src/main/java/com/carrental/
│   │   ├── config/           # SecurityConfig, SwaggerConfig, WebMvcConfig, AdminInitializer
│   │   ├── constant/         # Role, FuelType, AcOption, VehicleStatus, BookingStatus, PaymentStatus
│   │   ├── controller/       # Auth, Public, Customer, Admin, Company, Variant, Vehicle, Booking, Payment
│   │   ├── dto/              # All Request/Response DTOs
│   │   ├── entity/           # Admin, Customer, DrivingLicense, Company, Variant, Vehicle, Booking, Payment
│   │   ├── exception/        # GlobalExceptionHandler + Custom Exceptions
│   │   ├── interceptor/      # RequestInterceptor
│   │   ├── repository/       # All Spring Data JPA Repositories
│   │   ├── security/         # JwtUtils, JwtAuthenticationFilter, CustomUserDetails, CustomUserDetailsService
│   │   └── service/          # Service interfaces + Impl (Auth, Customer, Company, Variant, Vehicle, Booking, Payment, Dashboard, FileStorage)
│   └── src/main/resources/
│       └── application.properties
│
├── frontend/                 # React.js 18 Application
│   ├── public/               # index.html, manifest.json
│   └── src/
│       ├── components/       # Navbar, Footer, ProtectedRoute, LoadingSpinner
│       ├── context/          # AuthContext (JWT session state)
│       ├── pages/            # HomePage, VariantDetailsPage, LoginPage, RegisterPage,
│       │                       CustomerProfilePage, CustomerBookingsPage, PaymentPage, BookingDetailPage
│       ├── pages/admin/      # AdminDashboardPage, AdminCompaniesPage, AdminVariantsPage,
│       │                       AdminVehiclesPage, AdminBookingsPage, AdminCustomersPage
│       ├── services/         # api.js (axios instance), authService, publicService, companyService,
│       │                       variantService, vehicleService, bookingService, paymentService, customerService, adminService
│       ├── App.js            # Root component with all routes
│       └── index.js          # React entry point
│
└── database/
    └── car_rental_schema.sql  # Complete MySQL DDL Script
```

---

## ⚙️ Prerequisites

- **Java 21 JDK** installed
- **MySQL 8.0+** running locally
- **Node.js 18+** with npm
- **Maven 3.8+**
- **IntelliJ IDEA** (Backend) + **VS Code** (Frontend)

---

## 🛠️ Setup & Run Instructions

### 1. Database Setup

```sql
-- Open MySQL Workbench and run:
CREATE DATABASE IF NOT EXISTS car_rental_db;
-- The tables will be auto-created by JPA on first run (spring.jpa.hibernate.ddl-auto=update)
-- OR run the SQL file manually:
-- SOURCE path/to/database/car_rental_schema.sql;
```

### 2. Configure Backend Database Credentials

Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/car_rental_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 3. Run Backend (Spring Boot)

```powershell
cd "SPRING BOOT PRJCT/backend"
mvn spring-boot:run
```

- Backend starts at: **http://localhost:8080**
- Swagger UI: **http://localhost:8080/swagger-ui.html**
- On first start: **Default Admin auto-created** (`admin@gmail.com` / `admin123`)

### 4. Run Frontend (React)

```powershell
cd "SPRING BOOT PRJCT/frontend"
npm install
npm start
```

- Frontend starts at: **http://localhost:3000**

---

## 🔑 Default Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@gmail.com | admin123 |
| **Customer** | Register via `/register` | (your choice) |

---

## 🌐 API Endpoints Summary

| Module | Base URL | Role |
|--------|----------|------|
| Authentication | `/api/auth/**` | Public |
| Public Browse | `/api/public/**` | Public |
| Customer Profile & License | `/api/customer/**` | CUSTOMER |
| Admin Dashboard | `/api/admin/dashboard/**` | ADMIN |
| Company Management | `/api/admin/companies/**` | ADMIN |
| Variant Management | `/api/admin/variants/**` | ADMIN |
| Vehicle Management | `/api/admin/vehicles/**` | ADMIN |
| Booking Management | `/api/admin/bookings/**` or `/api/customer/bookings/**` | ADMIN / CUSTOMER |
| Payment Processing | `/api/customer/payments/**` | CUSTOMER |

---

## 📖 Module Workflow

```
Customer Registration → Profile Setup (Upload DL) → Browse Variants → Book Variant
    ↓
Admin Reviews Booking → Assigns Physical Vehicle → Approves/Rejects
    ↓
Customer Pays (Dummy Gateway) → Booking CONFIRMED
```

---

## 🔐 Security

- **JWT Tokens**: Stateless Bearer token authentication (HMAC SHA-256)
- **BCrypt Passwords**: All passwords encrypted using BCryptPasswordEncoder
- **Role Guards**: `@PreAuthorize("hasRole('ADMIN')")` / `hasRole('CUSTOMER')`
- **CORS**: Configured for `http://localhost:3000` and `http://localhost:5173`

---

## 📊 Booking Status Lifecycle

```
PENDING → APPROVED (Admin approves + assigns vehicle)
PENDING → REJECTED (Admin rejects)
APPROVED → PAID_AND_CONFIRMED (Customer pays)
PENDING/APPROVED → DEACTIVATED (Customer cancels before payment)
```

---

## 🏗️ Technologies Used

| Layer | Technology |
|-------|-----------|
| Language | Java 21 |
| Framework | Spring Boot 3.2.3 |
| Security | Spring Security 6 + JJWT 0.12.5 |
| ORM | Spring Data JPA (Hibernate) |
| Database | MySQL 8.0 |
| API Docs | Springdoc OpenAPI 2.3.0 |
| Frontend | React.js 18 |
| Routing | React Router DOM 6 |
| HTTP Client | Axios 1.6 |
| UI Framework | Bootstrap 5.3 |
| Alerts | SweetAlert2 |
