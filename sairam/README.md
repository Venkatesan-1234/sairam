# Sri Sairam Engineering College
## CSE Department Library Management System

### 🌐 How to Run

**Option 1: Python server (Recommended)**
```bash
python -m http.server 8080
```
Then open: http://localhost:8080

**Option 2: Direct file (may have limitations)**
Open `index.html` directly in Chrome/Edge

---

### 🔐 Login Credentials

| Role      | Username  | Password   |
|-----------|-----------|------------|
| Admin     | admin     | admin123   |
| Librarian | librarian | lib123     |

---

### 📋 Features

- **Dashboard** — Stats, borrow trends chart, category distribution, recent activity
- **Books** — 103 CSE books from department records, search/filter/sort/paginate, borrow flow
- **Borrowed Books** — Active borrows, overdue detection, fine calculation, return button
- **Returned Books** — Return history with fines, CSV export
- **Add Student** — Form with validation
- **Students List** — 95+ real CSE students from batch records (2022–2028), view history, block/delete
- **Reports & Analytics** — Charts, export CSV/print, audit log
- **Admin Settings** — Fine rate, max borrow days, reset demo data

### 📁 Files
- `index.html` — Main application
- `style.css` — Styles (dark navy + gold theme)
- `data.js` — Book & student data from Excel
- `app.js` — Application logic
- `logo.png` — College logo
- `saibaba.png` — Sai Baba outline (background)
- `campus.png` — Campus photo (background)
