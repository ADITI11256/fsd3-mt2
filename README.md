# Campus Lost and Found Portal

Full Stack Development (FSD3) — MT2 Practical Examination Project

| Field | Details |
| :--- | :--- |
| **Student Name** | Aditi Tiwari |
| **Roll Number** | `2500320100076` |
| **Repository Name** | `fsd3-mt2` |
| **Database** | MongoDB (`CampusLostFoundDB` / collection: `items`) |
| **Stack** | React.js (Vite) · Node.js · Express.js · MongoDB · Mongoose |

---

## 1. Project Overview

The **Campus Lost and Found Portal** is a full-stack web application that enables students to report lost or found items on campus, search and filter submitted reports, and track item status transitions from **Open** to **Claimed** or **Returned**.

### Core Modules
1. **Item Management** — Submit lost or found item reports with validation, view complete item details, edit report entries, and delete reports.
2. **Item Status Management** — Track and update every report's status (`Open` → `Claimed` → `Returned`) with live dashboard statistics backed directly by MongoDB.

---

## 2. Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   ├── _redirects              # SPA routing fallback for Render Static Site
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Responsive navigation bar
│   │   │   ├── Footer.jsx          # Student name & roll number footer on all pages
│   │   │   ├── ItemForm.jsx        # Reusable create/edit report form with validation
│   │   │   ├── ItemList.jsx        # Responsive report cards, loading & empty states
│   │   │   └── StatusBadge.jsx     # Status, report type & category badges
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx       # KPI summary, category breakdown & recent items
│   │   │   ├── ReportItem.jsx      # Report lost/found item page
│   │   │   ├── BrowseItems.jsx     # Search, filter by type/category/status & delete
│   │   │   └── ItemDetails.jsx     # Complete record view, status updates & edit mode
│   │   ├── services/
│   │   │   ├── item.service.js     # Fetch API wrapper for /api/items
│   │   │   └── dashboard.service.js# Fetch API wrapper for /api/dashboard
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css               # Design system & responsive Vanilla CSS
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js                   # Mongoose connection (enforces CampusLostFoundDB)
│   ├── models/
│   │   └── Item.js                 # Mongoose schema (collection: items, timestamps)
│   ├── controllers/
│   │   ├── item.controller.js      # CRUD, search, filter & validation logic
│   │   └── dashboard.controller.js # Live MongoDB aggregation statistics
│   ├── routes/
│   │   ├── item.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── seed.js                     # Optional sample data seeder script
│   └── server.js                   # Express app, CORS, health check & error handler
│
├── .gitignore
├── render.yaml                     # Render deployment blueprint (optional 1-click)
└── README.md
```

---

## 3. Database Schema (`CampusLostFoundDB.items`)

| Field | Type | Validation / Rules |
| :--- | :--- | :--- |
| `itemName` | `String` | Required, trimmed, 2–120 chars |
| `description` | `String` | Required, trimmed, 5–1000 chars |
| `reportType` | `String` | Required, enum: `Lost`, `Found` |
| `category` | `String` | Required, enum: `Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other` |
| `location` | `String` | Required, trimmed, 2–150 chars |
| `reportDate` | `Date` | Required, defaults to current date |
| `studentName` | `String` | Required, trimmed, 2–100 chars |
| `rollNumber` | `String` | Required, trimmed, 2–40 chars |
| `contactEmail` | `String` | Required, trimmed, lowercase, email format |
| `status` | `String` | Enum: `Open`, `Claimed`, `Returned` (forced to `Open` on creation) |
| `createdAt` / `updatedAt` | `Date` | Automatically managed via `timestamps: true` |

---

## 4. REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check with MongoDB connection status |
| `GET` | `/api/dashboard` | Returns `totalReports`, `lostItems`, `foundItems`, `openReports`, `claimedItems`, `returnedItems`, `categoryBreakdown`, and `recentItems` |
| `POST` | `/api/items` | Create a new lost/found item report (`201 Created`; status forced to `Open`) |
| `GET` | `/api/items` | Get all item reports; supports query filters `?search=&reportType=&category=&status=&sort=` |
| `GET` | `/api/items/:id` | Get full details of a single item report (`400` invalid ID, `404` missing) |
| `PUT` | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) with schema validation |
| `DELETE` | `/api/items/:id` | Delete an item report by ID |

### Sample `POST /api/items` Request Body
```json
{
  "itemName": "Sony WH-1000XM4 Headphones",
  "description": "Black wireless headphones inside a grey zip case.",
  "reportType": "Lost",
  "category": "Electronics",
  "location": "Central Library, 2nd Floor",
  "reportDate": "2026-12-28",
  "studentName": "Aditi Tiwari",
  "rollNumber": "2500320100076",
  "contactEmail": "aditi.tiwari@campus.edu"
}
```

---

## 5. Local Setup & Execution

### Prerequisites
- **Node.js** `>= 18` and **npm**
- **MongoDB** (local MongoDB Community Server or free **MongoDB Atlas** cluster)

### Step 1 — Start the Backend API
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set your MONGO_URI (local or Atlas)
npm run dev
```
The API will run at `http://localhost:5000`. Verify with `http://localhost:5000/api/health`.

*(Optional)* Load realistic campus sample items into MongoDB:
```bash
npm run seed          # Inserts 8 sample reports if collection is empty
node seed.js --reset  # Clears items collection and re-seeds fresh samples
```

### Step 2 — Start the Frontend App
Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
# Keep VITE_API_BASE_URL=http://localhost:5000/api
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 6. Deployment Guide (Render + MongoDB Atlas)

### A. Database — MongoDB Atlas
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a database user with read/write access.
3. Under **Network Access**, add `0.0.0.0/0` (required for Render outbound IPs).
4. Copy the connection string:
   ```text
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusLostFoundDB?retryWrites=true&w=majority
   ```

### B. Backend — Render Web Service
1. Go to **Render Dashboard → New → Web Service** and connect the `fsd3-mt2` GitHub repo.
2. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Add Environment Variables:
   - `MONGO_URI`: your MongoDB Atlas URI
   - `DB_NAME`: `CampusLostFoundDB`
   - `CORS_ORIGIN`: your deployed frontend URL (e.g., `https://campus-lost-found-web.onrender.com`) — use `*` temporarily until the frontend URL is created, then lock it down.
4. Deploy and copy your live backend URL (e.g., `https://campus-lost-found-api.onrender.com`).

### C. Frontend — Render Static Site
1. Go to **Render Dashboard → New → Static Site** and connect the same `fsd3-mt2` repo.
2. Configure:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Add Environment Variable:
   - `VITE_API_BASE_URL`: `https://<your-backend-service>.onrender.com/api`
4. Add a Rewrite Rule (also pre-configured via `frontend/public/_redirects` and `render.yaml`):
   - **Source:** `/*` → **Destination:** `/index.html` → **Action:** `Rewrite`
5. Deploy, then update `CORS_ORIGIN` on the backend service to match your live frontend URL.

---

## 7. Security Checklist
- `node_modules/`, `.env`, `frontend/.env`, `backend/.env`, and `dist/` are excluded via `.gitignore`.
- No database credentials or secrets are hardcoded in the repository.
- Search regex input is escaped to avoid ReDoS/regex injection.
- Item creation explicitly enforces initial status `Open` server-side.
- Roll number and name (`Aditi Tiwari` · `2500320100076`) are displayed in the footer on every page.
BACKEND DEPLOYED LINK ---- https://fsd3-mt2-aida.onrender.com
FRONTEND DEPLOYED LINK--- https://campus-lost-found-web-5o1r.onrender.com
