// =============================================
// Sri Sairam Engineering College - CSE Library
// Application Logic (app.js)
// =============================================

'use strict';

// ===== STATE =====
let state = {
    currentPage: 'dashboard',
    currentUser: null,
    currentRole: null,
    books: [],
    students: [],
    borrows: [],
    returned: [],
    auditLog: [],
    settings: { finePerDay: 2, maxBorrowDays: 14 },
    currentBorrow: null,
    charts: {},
    bookPage: 1,
    booksPerPage: 20,
    filteredBooks: [],
};

// ===== AUTH =====
const USERS = {
    admin: { pass: 'admin123', role: 'Admin' },
    librarian: { pass: 'lib123', role: 'Librarian' }
};

// Auto-login as Admin since login page is removed
document.addEventListener('DOMContentLoaded', () => {
    state.currentUser = 'admin';
    state.currentRole = 'Admin';
    const navRoleEl = document.getElementById('navUserRole');
    if (navRoleEl) navRoleEl.textContent = state.currentRole;
    const settingUserEl = document.getElementById('settingUser');
    if (settingUserEl) settingUserEl.textContent = `${state.currentRole} (admin)`;
    initApp();
});

function doLogout() {
    window.location.reload(); // Since login is removed, logout just resets the session
}

// ===== INIT =====
function initApp() {
    state.books = generateBooks();
    state.students = [...STUDENTS_DATA];

    const demo = makeDemoBorrows(state.books, state.students);
    state.borrows = demo.borrows;
    state.returned = demo.returned;

    // Build demo audit log
    state.auditLog = [
        ...state.borrows.map(b => ({ action: 'Borrowed', book: b.bookTitle, student: b.studentName, date: b.borrowDate, by: 'Librarian' })),
        ...state.returned.map(r => ({ action: 'Returned', book: r.bookTitle, student: r.studentName, date: r.returnDate, by: 'Admin' }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    updateStats();
    showPage('dashboard');
}

// ===== NAVIGATION =====
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('page-' + page).classList.add('active');
    const nb = document.getElementById('nav-' + page);
    if (nb) nb.classList.add('active');
    state.currentPage = page;

    // Close mobile sidebar
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.remove('open');

    switch (page) {
        case 'dashboard': renderDashboard(); break;
        case 'books': renderBooks(); break;
        case 'borrowed': renderBorrowed(); break;
        case 'returned': renderReturned(); break;
        case 'students': renderStudents(); break;
        case 'reports': renderReports(); break;
        case 'settings': renderSettings(); break;
    }
}

function toggleMobileNav() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('open');
}

// ===== STATS =====
function updateStats() {
    const available = state.books.filter(b => b.status === 'Available').length;
    const borrowed = state.borrows.length;
    const today = new Date().toISOString().split('T')[0];
    const overdue = state.borrows.filter(b => b.dueDate < today).length;
    const returnedCount = state.returned.length;

    // Dashboard stats
    setEl('statTotalBooks', state.books.length);
    setEl('statAvailable', available);
    setEl('statBorrowed', borrowed);
    setEl('statOverdue', overdue);
    setEl('statStudents', state.students.length);
    setEl('statReturned', returnedCount);

    // Reports stats
    setEl('rTotalBooks', state.books.length);
    setEl('rStudents', state.students.length);
    setEl('rBorrowed', borrowed);
    const totalFine = state.returned.reduce((s, r) => s + (r.fine || 0), 0);
    setEl('rFines', '₹' + totalFine);

    setEl('settingTotal', `${state.books.length} books, ${state.students.length} students, ${borrowed + returnedCount} transactions`);
}

function setEl(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

// ===== DASHBOARD =====
function renderDashboard() {
    updateStats();
    renderRecentActivity();
    renderBorrowChart();
    renderCategoryChart();
}

function renderRecentActivity() {
    const tbody = document.getElementById('recentBody');
    const today = new Date().toISOString().split('T')[0];
    const allActivity = [
        ...state.borrows.map(b => ({ action: '📤 Borrowed', book: truncate(b.bookTitle, 35), student: b.studentName, date: b.borrowDate, status: b.dueDate < today ? 'Overdue' : 'On Time' })),
        ...state.returned.map(r => ({ action: '📥 Returned', book: truncate(r.bookTitle, 35), student: r.studentName, date: r.returnDate, status: 'Returned' }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 12);

    tbody.innerHTML = allActivity.map(a => `
    <tr>
      <td>${a.action}</td>
      <td>${a.book}</td>
      <td>${a.student}</td>
      <td>${formatDate(a.date)}</td>
      <td><span class="badge ${a.status === 'On Time' ? 'badge-success' : a.status === 'Overdue' ? 'badge-danger' : 'badge-info'}">${a.status}</span></td>
    </tr>
  `).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted)">No recent activity</td></tr>';
}

function renderBorrowChart() {
    const ctx = document.getElementById('borrowChart');
    if (!ctx) return;
    if (state.charts.borrow) state.charts.borrow.destroy();

    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const ds = d.toISOString().split('T')[0];
        labels.push(d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' }));
        data.push(state.borrows.filter(b => b.borrowDate === ds).length +
            state.returned.filter(r => r.returnDate === ds).length +
            Math.floor(Math.random() * 3)); // demo variation
    }

    state.charts.borrow = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Transactions',
                data,
                borderColor: '#f4a700',
                backgroundColor: 'rgba(244,167,0,0.12)',
                borderWidth: 2.5,
                pointBackgroundColor: '#f4a700',
                pointRadius: 4,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#64748b', font: { size: 11 } } },
                y: { grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#64748b', font: { size: 11 }, stepSize: 1 }, beginAtZero: true }
            }
        }
    });
}

function renderCategoryChart() {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;
    if (state.charts.category) state.charts.category.destroy();

    const catMap = {};
    state.books.forEach(b => { catMap[b.category] = (catMap[b.category] || 0) + 1; });
    const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]).slice(0, 8);

    state.charts.category = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: sorted.map(e => e[0]),
            datasets: [{
                data: sorted.map(e => e[1]),
                backgroundColor: ['#1a3a6b', '#2a5298', '#f4a700', '#10b981', '#3b82f6', '#8b5cf6', '#06b6d4', '#ef4444'],
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: {
                legend: { position: 'right', labels: { color: '#475569', font: { size: 11 }, boxWidth: 12, padding: 8 } }
            }
        }
    });
}

// ===== BOOKS =====
function renderBooks() {
    filterBooks();
}

function filterBooks() {
    const q = (document.getElementById('bookSearch')?.value || '').toLowerCase();
    const cat = (document.getElementById('categoryFilter')?.value || '');
    const avail = (document.getElementById('availFilter')?.value || '');
    const sort = (document.getElementById('sortBooks')?.value || 'id');

    let filtered = state.books.filter(b => {
        const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.publisher.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
        const matchCat = !cat || b.category.includes(cat);
        const matchAvail = !avail || b.status === avail;
        return matchQ && matchCat && matchAvail;
    });

    filtered.sort((a, b) => {
        if (sort === 'title') return a.title.localeCompare(b.title);
        if (sort === 'author') return a.author.localeCompare(b.author);
        return a.id.localeCompare(b.id, undefined, { numeric: true });
    });

    state.filteredBooks = filtered;
    state.bookPage = 1;
    renderBooksPage();
}

function renderBooksPage() {
    const filtered = state.filteredBooks;
    const total = filtered.length;
    const perPage = state.booksPerPage;
    const totalPages = Math.ceil(total / perPage);
    const page = state.bookPage;
    const slice = filtered.slice((page - 1) * perPage, page * perPage);
    const today = new Date().toISOString().split('T')[0];

    setEl('bookCount', `Showing ${(page - 1) * perPage + 1}–${Math.min(page * perPage, total)} of ${total} books`);

    const tbody = document.getElementById('booksBody');
    tbody.innerHTML = slice.map(b => `
    <tr>
      <td><span class="badge badge-info">${b.id}</span></td>
      <td><b>${truncate(b.title, 50)}</b></td>
      <td>${truncate(b.author, 30)}</td>
      <td>${truncate(b.publisher, 20)}</td>
      <td style="font-size:0.72rem; color:var(--text-muted)">${b.isbn}</td>
      <td><span class="badge badge-purple">${b.category}</span></td>
      <td>${b.year || '—'}</td>
      <td><span class="badge ${b.status === 'Available' ? 'badge-success' : 'badge-warning'}">${b.status}</span></td>
      <td>
        <button class="btn-borrow" onclick="openBorrowModal('${b.id}')" ${b.status !== 'Available' ? 'disabled' : ''}>
          ${b.status === 'Available' ? '📤 Borrow' : 'Borrowed'}
        </button>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:2rem">No books found</td></tr>';

    // Pagination
    const pagEl = document.getElementById('bookPagination');
    if (!pagEl) return;
    let btns = '';
    if (page > 1) btns += `<button class="page-btn" onclick="goBooksPage(${page - 1})">‹</button>`;
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let i = start; i <= end; i++) {
        btns += `<button class="page-btn ${i === page ? 'active' : ''}" onclick="goBooksPage(${i})">${i}</button>`;
    }
    if (page < totalPages) btns += `<button class="page-btn" onclick="goBooksPage(${page + 1})">›</button>`;
    pagEl.innerHTML = btns;
}

function goBooksPage(p) {
    state.bookPage = p;
    renderBooksPage();
}

// ===== BORROW MODAL =====
function openBorrowModal(bookId) {
    const book = state.books.find(b => b.id === bookId);
    if (!book || book.status !== 'Available') {
        showToast('This book is currently not available.', 'error'); return;
    }
    state.currentBorrow = { bookId };

    document.getElementById('borrowBookInfo').innerHTML = `
    <b>${book.title}</b>
    <span style="color:var(--text-muted);font-size:0.8rem">${book.id} · ${book.author} · ${book.publisher}</span>
  `;

    const today = new Date().toISOString().split('T')[0];
    const due = new Date();
    due.setDate(due.getDate() + state.settings.maxBorrowDays);

    document.getElementById('borrowDate').value = today;
    document.getElementById('dueDate').value = due.toISOString().split('T')[0];
    document.getElementById('maxDaysLabel').textContent = state.settings.maxBorrowDays;
    document.getElementById('selectedStudentDisplay').value = '';
    document.getElementById('selectedStudentId').value = '';
    document.getElementById('borrowStudentSearch').value = '';
    document.getElementById('borrowStudentList').innerHTML = '';
    document.getElementById('borrowError').textContent = '';

    document.getElementById('borrowModal').classList.remove('hidden');
}

function searchStudentForBorrow() {
    const q = document.getElementById('borrowStudentSearch').value.toLowerCase();
    const list = document.getElementById('borrowStudentList');
    if (!q) { list.innerHTML = ''; return; }

    const results = state.students.filter(s =>
        s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.reg.toLowerCase().includes(q)
    ).slice(0, 8);

    list.innerHTML = results.map(s => `
    <div class="student-dropdown-item" onclick="selectStudentForBorrow('${s.id}','${s.name.replace(/'/g, "\\'")}')">
      <b>${s.name}</b> <span style="color:var(--text-muted);font-size:0.75rem">${s.id} · ${s.year} Year Sec-${s.sec}</span>
    </div>
  `).join('') || '<div class="student-dropdown-item" style="color:var(--text-muted)">No students found</div>';
}

function selectStudentForBorrow(id, name) {
    document.getElementById('selectedStudentDisplay').value = `${name} (${id})`;
    document.getElementById('selectedStudentId').value = id;
    document.getElementById('borrowStudentList').innerHTML = '';
    document.getElementById('borrowStudentSearch').value = '';
}

function confirmBorrow() {
    const studentId = document.getElementById('selectedStudentId').value;
    const borrowDate = document.getElementById('borrowDate').value;
    const dueDate = document.getElementById('dueDate').value;
    const errEl = document.getElementById('borrowError');

    if (!studentId) { errEl.textContent = 'Please select a student.'; return; }
    if (!borrowDate) { errEl.textContent = 'Please select a borrow date.'; return; }

    const student = state.students.find(s => s.id === studentId);
    if (!student) { errEl.textContent = 'Student not found.'; return; }
    if (student.status === 'Blocked') { errEl.textContent = 'This student is blocked from borrowing.'; return; }

    // Check if student already has this book
    const already = state.borrows.find(b => b.studentId === studentId && b.bookId === state.currentBorrow.bookId);
    if (already) { errEl.textContent = 'Student already has this book borrowed.'; return; }

    const book = state.books.find(b => b.id === state.currentBorrow.bookId);
    book.status = 'Borrowed';

    const txn = {
        id: 'TXN' + Date.now(),
        bookId: book.id,
        bookTitle: book.title,
        studentId: student.id,
        studentName: student.name,
        borrowDate,
        dueDate,
        returnDate: null,
        fine: 0
    };
    state.borrows.push(txn);
    state.auditLog.unshift({ action: 'Borrowed', book: book.title, student: student.name, date: borrowDate, by: state.currentUser });

    updateStats();
    closeModal('borrowModal');
    showToast(`✅ "${truncate(book.title, 40)}" borrowed by ${student.name}`, 'success');

    if (state.currentPage === 'books') filterBooks();
    if (state.currentPage === 'borrowed') renderBorrowed();
}

// ===== BORROWED =====
function renderBorrowed() {
    filterBorrowed();
}

function filterBorrowed() {
    const q = (document.getElementById('borrowSearch')?.value || '').toLowerCase();
    const statusF = (document.getElementById('borrowStatusFilter')?.value || '');
    const today = new Date().toISOString().split('T')[0];

    const filtered = state.borrows.filter(b => {
        const isOverdue = b.dueDate < today;
        const status = isOverdue ? 'Overdue' : 'On Time';
        const matchQ = !q || b.bookTitle.toLowerCase().includes(q) || b.studentName.toLowerCase().includes(q) || b.studentId.toLowerCase().includes(q);
        const matchS = !statusF || status === statusF;
        return matchQ && matchS;
    });

    const tbody = document.getElementById('borrowedBody');
    tbody.innerHTML = filtered.map(b => {
        const isOverdue = b.dueDate < today;
        const overdueDays = isOverdue ? Math.floor((new Date(today) - new Date(b.dueDate)) / (1000 * 60 * 60 * 24)) : 0;
        const fine = overdueDays * state.settings.finePerDay;
        return `
      <tr class="${isOverdue ? 'row-overdue' : ''}">
        <td><b>${truncate(b.bookTitle, 45)}</b></td>
        <td>${b.studentName}</td>
        <td><span class="badge badge-info">${b.studentId}</span></td>
        <td>${formatDate(b.borrowDate)}</td>
        <td>${formatDate(b.dueDate)}</td>
        <td><span class="badge ${isOverdue ? 'badge-danger' : 'badge-success'}">${isOverdue ? '⚠ Overdue' : 'On Time'}</span></td>
        <td>${fine > 0 ? `<span class="badge badge-danger">₹${fine}</span>` : '—'}</td>
        <td>
          <button class="btn-return btn-sm" onclick="returnBook('${b.id}')">📥 Return</button>
        </td>
      </tr>
    `;
    }).join('') || '<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:2rem">No borrowed books</td></tr>';
}

function returnBook(txnId) {
    const idx = state.borrows.findIndex(b => b.id === txnId);
    if (idx === -1) return;
    const txn = state.borrows[idx];
    const today = new Date().toISOString().split('T')[0];

    const overdueDays = txn.dueDate < today ? Math.floor((new Date(today) - new Date(txn.dueDate)) / (1000 * 60 * 60 * 24)) : 0;
    txn.fine = overdueDays * state.settings.finePerDay;
    txn.returnDate = today;

    // Update book status
    const book = state.books.find(b => b.id === txn.bookId);
    if (book) book.status = 'Available';

    state.returned.push({ ...txn });
    state.borrows.splice(idx, 1);
    state.auditLog.unshift({ action: 'Returned', book: txn.bookTitle, student: txn.studentName, date: today, by: state.currentUser });

    updateStats();
    renderBorrowed();
    if (state.currentPage === 'books') filterBooks();
    showToast(`📥 "${truncate(txn.bookTitle, 35)}" returned. Fine: ₹${txn.fine}`, 'success');
}

// ===== RETURNED =====
function renderReturned() {
    filterReturned();
}

function filterReturned() {
    const q = (document.getElementById('returnSearch')?.value || '').toLowerCase();
    const filtered = state.returned.filter(r =>
        !q || r.bookTitle.toLowerCase().includes(q) || r.studentName.toLowerCase().includes(q)
    );
    const tbody = document.getElementById('returnedBody');
    tbody.innerHTML = filtered.map(r => `
    <tr>
      <td><b>${truncate(r.bookTitle, 45)}</b></td>
      <td>${r.studentName}</td>
      <td>${formatDate(r.borrowDate)}</td>
      <td>${formatDate(r.returnDate)}</td>
      <td>${r.fine > 0 ? `<span class="badge badge-danger">₹${r.fine}</span>` : '<span class="badge badge-success">₹0</span>'}</td>
    </tr>
  `).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:2rem">No returned books</td></tr>';
}

// ===== ADD STUDENT =====
function addStudent() {
    const name = document.getElementById('sName').value.trim();
    const id = document.getElementById('sId').value.trim().toUpperCase();
    const reg = document.getElementById('sReg').value.trim();
    const year = document.getElementById('sYear').value;
    const sec = document.getElementById('sSec').value;
    const email = document.getElementById('sEmail').value.trim();
    const phone = document.getElementById('sPhone').value.trim();
    const batch = document.getElementById('sBatch').value.trim();
    const status = document.getElementById('sStatus').value;
    const errEl = document.getElementById('studentFormError');
    errEl.textContent = '';

    if (!name) { errEl.textContent = 'Name is required.'; return; }
    if (!id) { errEl.textContent = 'Student ID is required.'; return; }
    if (!reg) { errEl.textContent = 'Register Number is required.'; return; }
    if (!year) { errEl.textContent = 'Year is required.'; return; }
    if (!sec) { errEl.textContent = 'Section is required.'; return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errEl.textContent = 'Valid email is required.'; return; }
    if (!phone || !/^\d{10}$/.test(phone)) { errEl.textContent = 'Valid 10-digit phone number is required.'; return; }

    if (state.students.find(s => s.id === id)) { errEl.textContent = 'Student ID already exists.'; return; }

    state.students.push({ id, reg, name, year, sec, batch, dept: 'Computer Science and Engineering', email, phone, status });
    state.auditLog.unshift({ action: 'Student Added', book: '—', student: name, date: new Date().toISOString().split('T')[0], by: state.currentUser });
    updateStats();
    clearStudentForm();
    showToast(`✅ Student "${name}" added successfully!`, 'success');
}

function clearStudentForm() {
    ['sName', 'sId', 'sReg', 'sYear', 'sSec', 'sEmail', 'sPhone', 'sBatch'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = el.id === 'sDept' ? el.value : '';
    });
    document.getElementById('sStatus').value = 'Active';
    document.getElementById('studentFormError').textContent = '';
}

// ===== STUDENTS LIST =====
function renderStudents() {
    filterStudents();
}

function filterStudents() {
    const q = (document.getElementById('studentSearch')?.value || '').toLowerCase();
    const yr = (document.getElementById('yearFilter')?.value || '');
    const sc = (document.getElementById('secFilter')?.value || '');
    const st = (document.getElementById('statusFilter')?.value || '');

    const filtered = state.students.filter(s => {
        const matchQ = !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.reg.toLowerCase().includes(q);
        const matchY = !yr || s.year === yr;
        const matchS = !sc || s.sec === sc;
        const matchSt = !st || s.status === st;
        return matchQ && matchY && matchS && matchSt;
    });

    setEl('studentCount', `Showing ${filtered.length} students`);

    const tbody = document.getElementById('studentsBody');
    tbody.innerHTML = filtered.map(s => {
        const borrows = state.borrows.filter(b => b.studentId === s.id).length;
        return `
      <tr>
        <td><span class="badge badge-info">${s.id}</span></td>
        <td><b>${s.name}</b></td>
        <td style="font-size:0.78rem;color:var(--text-muted)">${s.reg}</td>
        <td>${s.year} Year</td>
        <td>Sec-${s.sec}</td>
        <td>${s.batch || '—'}</td>
        <td style="font-size:0.75rem">${s.email}</td>
        <td>${s.phone}</td>
        <td><span class="badge ${s.status === 'Active' ? 'badge-success' : 'badge-danger'}">${s.status}</span></td>
        <td style="display:flex;gap:5px;flex-wrap:wrap">
          <button class="btn-sm btn-secondary" onclick="viewHistory('${s.id}')">📖 History(${borrows})</button>
          <button class="btn-sm btn-danger" onclick="toggleBlock('${s.id}')">${s.status === 'Active' ? '🔒 Block' : '🔓 Unblock'}</button>
          <button class="btn-sm btn-danger" onclick="deleteStudent('${s.id}')">🗑</button>
        </td>
      </tr>
    `;
    }).join('') || '<tr><td colspan="10" style="text-align:center;color:var(--text-muted);padding:2rem">No students found</td></tr>';
}

function toggleBlock(id) {
    const s = state.students.find(s => s.id === id);
    if (!s) return;
    s.status = s.status === 'Active' ? 'Blocked' : 'Active';
    renderStudents();
    showToast(`Student ${s.name} is now ${s.status}`, s.status === 'Active' ? 'success' : 'error');
}

function deleteStudent(id) {
    const idx = state.students.findIndex(s => s.id === id);
    if (idx === -1) return;
    const active = state.borrows.find(b => b.studentId === id);
    if (active) { showToast('Cannot delete: student has active borrows.', 'error'); return; }
    const name = state.students[idx].name;
    state.students.splice(idx, 1);
    renderStudents();
    updateStats();
    showToast(`Student "${name}" deleted.`, 'success');
}

function viewHistory(studentId) {
    const s = state.students.find(s => s.id === studentId);
    if (!s) return;
    document.getElementById('historyTitle').textContent = `Borrow History – ${s.name} (${s.id})`;
    const tbody = document.getElementById('historyBody');
    const today = new Date().toISOString().split('T')[0];
    const active = state.borrows.filter(b => b.studentId === studentId).map(b => ({ ...b, isActive: true }));
    const past = state.returned.filter(r => r.studentId === studentId).map(r => ({ ...r, isActive: false }));
    const all = [...active, ...past].sort((a, b) => new Date(b.borrowDate) - new Date(a.borrowDate));
    tbody.innerHTML = all.map(t => `
    <tr>
      <td>${truncate(t.bookTitle, 40)}</td>
      <td>${formatDate(t.borrowDate)}</td>
      <td>${t.returnDate ? formatDate(t.returnDate) : '—'}</td>
      <td><span class="badge ${t.isActive ? (t.dueDate < today ? 'badge-danger' : 'badge-warning') : 'badge-success'}">${t.isActive ? (t.dueDate < today ? 'Overdue' : 'Active') : 'Returned'}</span></td>
      <td>${t.fine > 0 ? `₹${t.fine}` : '—'}</td>
    </tr>
  `).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted)">No borrow history</td></tr>';
    document.getElementById('historyModal').classList.remove('hidden');
}

// ===== REPORTS =====
function renderReports() {
    updateStats();
    renderTopBooksChart();
    renderYearBorrowChart();
    renderAuditLog();
}

function renderTopBooksChart() {
    const ctx = document.getElementById('topBooksChart');
    if (!ctx) return;
    if (state.charts.topBooks) state.charts.topBooks.destroy();

    const bookCount = {};
    [...state.borrows, ...state.returned].forEach(t => {
        bookCount[t.bookTitle] = (bookCount[t.bookTitle] || 0) + 1;
    });
    const top = Object.entries(bookCount).sort((a, b) => b[1] - a[1]).slice(0, 10);

    state.charts.topBooks = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: top.map(e => truncate(e[0], 30)),
            datasets: [{ label: 'Times Borrowed', data: top.map(e => e[1]), backgroundColor: 'rgba(42,82,152,0.7)', borderColor: '#2a5298', borderWidth: 1, borderRadius: 6 }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#64748b', font: { size: 10 } }, beginAtZero: true },
                y: { grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#334155', font: { size: 10 } } }
            }
        }
    });
}

function renderYearBorrowChart() {
    const ctx = document.getElementById('yearBorrowChart');
    if (!ctx) return;
    if (state.charts.yearBorrow) state.charts.yearBorrow.destroy();

    const years = { I: 0, II: 0, III: 0, IV: 0 };
    [...state.borrows, ...state.returned].forEach(t => {
        const s = state.students.find(s => s.id === t.studentId);
        if (s && years[s.year] !== undefined) years[s.year]++;
    });

    state.charts.yearBorrow = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['I Year', 'II Year', 'III Year', 'IV Year'],
            datasets: [{
                data: Object.values(years),
                backgroundColor: ['#1a3a6b', '#2a5298', '#f4a700', '#10b981'],
                borderColor: 'rgba(255,255,255,0.1)', borderWidth: 2
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { position: 'right', labels: { color: '#475569', font: { size: 11 }, boxWidth: 12 } } }
        }
    });
}

function renderAuditLog() {
    const tbody = document.getElementById('auditBody');
    tbody.innerHTML = state.auditLog.slice(0, 30).map(a => `
    <tr>
      <td><span class="badge ${a.action === 'Borrowed' ? 'badge-warning' : a.action === 'Returned' ? 'badge-success' : 'badge-info'}">${a.action}</span></td>
      <td>${truncate(a.book, 40)}</td>
      <td>${a.student}</td>
      <td>${formatDate(a.date)}</td>
      <td>${a.by}</td>
    </tr>
  `).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted)">No logs</td></tr>';
}

// ===== SETTINGS =====
function renderSettings() {
    document.getElementById('finePerDay').value = state.settings.finePerDay;
    document.getElementById('maxBorrowDays').value = state.settings.maxBorrowDays;
    updateStats();
}

function saveSettings() {
    state.settings.finePerDay = parseInt(document.getElementById('finePerDay').value) || 2;
    state.settings.maxBorrowDays = parseInt(document.getElementById('maxBorrowDays').value) || 14;
    showToast('✅ Settings saved!', 'success');
}

function resetDemoData() {
    state.books.forEach(b => b.status = 'Available');
    state.borrows = [];
    state.returned = [];
    state.auditLog = [];
    const demo = makeDemoBorrows(state.books, state.students);
    state.borrows = demo.borrows;
    state.returned = demo.returned;
    updateStats();
    showToast('Demo data reset successfully.', 'success');
}

// ===== EXPORT =====
function exportBooksCSV() {
    const rows = [['ID', 'Title', 'Author', 'Publisher', 'ISBN', 'Category', 'Year', 'Status']];
    state.books.forEach(b => rows.push([b.id, b.title, b.author, b.publisher, b.isbn, b.category, b.year || '', b.status]));
    downloadCSV(rows, 'sairam_cse_books.csv');
}
function exportStudentsCSV() {
    const rows = [['Student ID', 'Reg No', 'Name', 'Year', 'Section', 'Batch', 'Email', 'Phone', 'Status']];
    state.students.forEach(s => rows.push([s.id, s.reg, s.name, s.year, s.sec, s.batch || '', s.email, s.phone, s.status]));
    downloadCSV(rows, 'sairam_cse_students.csv');
}
function exportTransCSV() {
    const rows = [['TxnID', 'Book', 'Student', 'Borrow Date', 'Due Date', 'Return Date', 'Fine']];
    [...state.borrows, ...state.returned].forEach(t => rows.push([t.id, t.bookTitle, t.studentName, t.borrowDate, t.dueDate, t.returnDate || '', t.fine || 0]));
    downloadCSV(rows, 'sairam_transactions.csv');
}
function exportReturned() {
    const rows = [['Book', 'Student', 'Borrow Date', 'Return Date', 'Fine']];
    state.returned.forEach(r => rows.push([r.bookTitle, r.studentName, r.borrowDate, r.returnDate, r.fine || 0]));
    downloadCSV(rows, 'sairam_returned.csv');
}
function downloadCSV(rows, filename) {
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    showToast('📥 CSV exported!', 'success');
}
function printReport() {
    window.print();
}

// ===== UTILITIES =====
function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

function showToast(msg, type = '') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = `toast ${type}`;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 3500);
}

function truncate(str, n) {
    if (!str) return '';
    return str.length > n ? str.substring(0, n) + '…' : str;
}

function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ===== KEYBOARD =====
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
    }
    if (e.key === 'Enter' && document.getElementById('loginScreen') && !document.getElementById('loginScreen').classList.contains('hidden')) {
        doLogin();
    }
});

// ===== BORROW DATE WATCHER =====
document.getElementById('borrowDate')?.addEventListener('change', function () {
    const d = new Date(this.value);
    d.setDate(d.getDate() + state.settings.maxBorrowDays);
    document.getElementById('dueDate').value = d.toISOString().split('T')[0];
});

// ===== CLICK OUTSIDE MODAL =====
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function (e) {
        if (e.target === this) this.classList.add('hidden');
    });
});
