# SIMPELQ - Project Planning Document

Based on your product requirements, here is the initial technical planning for SIMPELQ. Please review these documents and let me know if you approve or if we need to adjust anything before generating the code.

## 1. System Architecture Diagram

```mermaid
graph TD
    Client[PWA / Mobile Native UI] -->|HTTPS/REST| API_Gateway[Nginx API Gateway]
    
    API_Gateway --> Auth[Auth Service]
    API_Gateway --> Student[Student Service]
    API_Gateway --> Attendance[Attendance Service]
    API_Gateway --> Memorization[Memorization Service]
    API_Gateway --> Finance[Finance Service]
    API_Gateway --> Learning[Learning Service]
    
    Auth --> DB_Auth[(PostgreSQL)]
    Student --> DB_Student[(PostgreSQL)]
    Attendance --> DB_Attendance[(PostgreSQL)]
    Memorization --> DB_Memorization[(PostgreSQL)]
    Finance --> DB_Finance[(PostgreSQL)]
    Learning --> DB_Learning[(PostgreSQL)]
    
    Auth --> Redis[(Redis Cache)]
    
    Auth -.->|Async Events| RMQ[RabbitMQ Event Bus]
    Student -.->|Async Events| RMQ
    Attendance -.->|Async Events| RMQ
    Memorization -.->|Async Events| RMQ
    Finance -.->|Async Events| RMQ
    
    RMQ -.-> Notification[Notification Service]
    RMQ -.-> Report[Report Service]
    
    Notification --> FCM[Firebase Cloud Messaging]
    Notification --> WA[WhatsApp API Engine]
```

## 2. Microservice Breakdown

We will use a loose microservices or modular monolith architecture.
1. **auth-service**: JWT issuing, RBAC validation, user accounts management.
2. **student-service**: Central repository for Santri profiles, parents, and classes.
3. **attendance-service**: Daily QR/manual presence logs.
4. **memorization-service**: Tracks daily setoran, murajaah, tajwid/fluency scores.
5. **finance-service**: Manages SPP, donations, cash ledger, and payment tracking.
6. **learning-service**: E-Learning materials, quiz engines, and task submissions.
7. **notification-service**: Consumes RabbitMQ events to send push notifications via FCM or WhatsApp.
8. **report-service**: Aggregates data for exporting comprehensive PDFs/Excels.

## 3. Database ERD (High-Level overlay)

```mermaid
erDiagram
    USERS ||--o{ ROLES : has
    USERS {
        uuid id
        string email
        string password_hash
        string role
    }
    STUDENTS ||--o{ ATTENDANCE : records
    STUDENTS ||--o{ MEMORIZATION : performs
    STUDENTS ||--o{ FINANCE : pays
    STUDENTS {
        string nis
        string name
        string gender
        date birth_date
        string parent_name
        string phone
        string class
        string status
    }
    MEMORIZATION {
        uuid id
        string student_nis
        string surah
        int ayah
        int juz
        int tajwid_score
        int fluency_score
        string notes
        string status
        date submission_date
    }
    FINANCE {
        uuid id
        string student_nis
        string type
        decimal amount
        string status
        date transaction_date
    }
```

## 4. API Contract (Sample Core Endpoints)

- `POST /api/v1/auth/login` - Authenticate and get JWT
- `GET /api/v1/students?class=A` - List students with filters
- `POST /api/v1/students/:nis/attendance` - Submit attendance via QR or manual
- `GET /api/v1/memorization/today` - Today's hafalan backlog
- `POST /api/v1/memorization/:nis` - Submit tajwid/fluency scores
- `GET /api/v1/finance/spp/summary` - Overview of paid/unpaid SPP

## 5. Event Contract (RabbitMQ Events)

- `STUDENT_CREATED`: Trigger setup in other microservices.
- `ATTENDANCE_CREATED`: Trigger notification to parent if absent.
- `MEMORIZATION_SUBMITTED`: Log audit and potentially notify parent on milestone.
- `SPP_PAID`: Trigger digital receipt logic via WhatsApp.
- `ANNOUNCEMENT_PUBLISHED`: Broadcast to FCM push notifications.

## 6. Repository Structure

**Backend (Go/Echo):** Clean Hexagonal Architecture
```text
simpelq-backend/
├── cmd/
│   ├── auth-service/main.go
│   └── student-service/main.go
├── internal/
│   ├── auth/
│   │   ├── domain/       # Entities
│   │   ├── repository/   # DB implementations
│   │   ├── usecase/      # Business logic
│   │   └── handler/      # Echo HTTP routing
│   └── student/
└── pkg/                  # Shared libraries (JWT, Logger, RMQ client)
```

**Frontend (Vue 3 / Vue Router / Pinia):** 
```text
simpelq-frontend/
├── src/
│   ├── assets/       # Icons, Images
│   ├── components/   # UI elements (BottomNav, Cards)
│   ├── layouts/      # Default, Mobile, Desktop layouts
│   ├── pages/        # Dashboard, Santri, Keuangan, Hafalan, Profil
│   ├── router/       # Vue Router routes
│   ├── stores/       # Pinia global states
│   ├── core/         # Axios interceptors, PWA setup
│   └── App.vue
```

## 7. Frontend Route Structure

- `/` -> Splash/Redirect
- `/login` -> Authentication
- `/dashboard` -> `pages/Dashboard.vue`
- `/santri` -> `pages/SantriList.vue`
- `/santri/:nis` -> `pages/SantriDetail.vue`
- `/keuangan` -> `pages/Keuangan.vue` (Tabs: Transaksi, SPP, Laporan)
- `/hafalan` -> `pages/Hafalan.vue` (Tabs: Setoran, Murajaah, Statistik)
- `/profil` -> `pages/Profil.vue` (Logout, Settings)

## 8. Development Roadmap

1. **Phase 1: Foundation (Week 1)** - Scaffolding backend & frontend, PWA configuration, PostgreSQL setup.
2. **Phase 2: Core Domain (Week 2)** - RBAC, Auth, and Student CRUD integrations.
3. **Phase 3: Operational Features (Week 3)** - Hafalan scoring, Attendance mapping, UI/UX refinement (Bottom Nav, Dark Mode).
4. **Phase 4: Finance & E-Learning (Week 4)** - Invoicing, payments tracking, simple learning modules.
5. **Phase 5: Messaging & Exporting (Week 5)** - RabbitMQ events for WhatsApp/Push, PDF Report generators.
6. **Phase 6: QA & Handover (Week 6)** - Testing, Lighthouse optimization for 100 PWA score.

---

**Important Note regarding the requested Tech Stack:** 
Your current AI Studio environment is scaffolded with **React 19 & Vite**. If you wish to strictly adhere to **Vue 3, Pinia, and Vue Router**, I will rewrite the frontend build configuration and dependencies from scratch to convert the sandbox into a Vue environment. Alternatively, we can proceed with React while perfectly matching your mobile-first PWA design system (using TailwindCSS, React Router, Zustand/Redux).

Please confirm how you would like to proceed:
1. Are you happy with this Architectural Plan?
2. Shall I rebuild the workspace configuration for **Vue 3**, or continue with **React**?
