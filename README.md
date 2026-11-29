# EAM CMMS® — Enterprise Asset Management & Lubrication Software

**EAM CMMS®** is an enterprise-grade Computerized Maintenance Management System (CMMS), Lubrication Management Route Engine, and Field Safety & Heavy Asset Tracking platform built for industrial plants, mining, manufacturing, fleet operations, and data center facility maintenance.

---

## 🌟 Key Features

- **Lubrication Route & Asset Health Telemetry Engine**: Vibration analysis, oil purity monitoring, temperature spectrums, and real-time MTBF tracking.
- **Interactive 2D Equipment Telemetry Canvas**: Live visualization of industrial pumps, gearboxes, conveyor drives, and PM compliance gauges.
- **Production REST API Backend (Django ORM + SQLite + MongoDB Cloud Atlas Sync)**:
  - Strict User Registration & Authentication (`POST /api/v1/auth/register/`, `POST /api/v1/auth/login/`).
  - Stripe Subscription Billing & Single Monthly Payment Protection (`POST /api/v1/checkout/subscribe/`).
  - Priority Onsite Asset Engineer Dispatch & Paid Service Portal (`POST /api/v1/services/request/`).
  - Executive Telemetry & System Analytics Portal (`GET /api/v1/admin/analytics/`).
- **Fully Responsive Enterprise UI**: Mobile-optimized work orders, field JSA checklists, and executive dashboards.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), Lucide Icons, Canvas API, Glassmorphic CSS.
- **Backend**: Python 3.12, Django REST Framework.
- **Databases**: SQLite (Relational ORM) + MongoDB Atlas Cloud Dual Sync.

---

## 🚀 Quick Start & Installation

### 1. Project Folder
`d:\Batch new\1 -15 websites\eamcmms`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Backend Setup
```bash
cd ../backend
pip install django djangorestframework django-cors-headers pymongo
python manage.py migrate
python manage.py runserver 8000
```

---

## 🔒 Security & Admin

- Executive Admin Passcode Header: `X-Admin-Passcode: aliabbas1234578!`
- Django Admin Portal: `http://127.0.0.1:8000/admin/`
- Support Email: `support@eamcmms.com`
- Info Email: `info@eamcmms.com`
