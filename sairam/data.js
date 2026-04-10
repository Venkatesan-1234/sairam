// =============================================
// Sri Sairam Engineering College - CSE Library
// Data: Books & Students (from Excel records)
// =============================================

'use strict';

// ============ BOOK CATEGORIES ============
function categorizeBook(title) {
  title = (title || '').toUpperCase();
  if (/DATA STRUCTURE|LINKED LIST|STACK|QUEUE|TREE|HEAP/.test(title)) return 'Data Structures';
  if (/ALGORITHM|DESIGN AND ANALYSIS|DAA|SORTING|SEARCHING/.test(title)) return 'Algorithms';
  if (/JAVA|J2EE|JSP|SERVLET|SPRING|HIBERNATE|CORE JAVA/.test(title)) return 'Java';
  if (/ANSI C\+\+|C\+\+|VISUAL C|OBJECT ORIENT|OOPS|OOP/.test(title)) return 'C / C++ / OOP';
  if (/PROGRAMMING IN C|ANSI C|C AND D|PROGRAMMING WITH C/.test(title)) return 'C Programming';
  if (/PYTHON/.test(title)) return 'Python';
  if (/MACHINE LEARNING|NEURAL NETWORK|DEEP LEARNING|ARTIFICIAL INTELLIGENCE|AI |NLP/.test(title)) return 'Artificial Intelligence';
  if (/DATABASE|SQL|ORACLE|MYSQL|RDBMS|DBMS|DB SYSTEM/.test(title)) return 'Database / DBMS';
  if (/NETWORK|TCP|IP|PROTOCOL|COMMUNICATION|INTERNET|ROUTING/.test(title)) return 'Computer Networks';
  if (/OPERATING SYSTEM|UNIX|LINUX|WINDOWS NT|PROCESS MANAGEMENT/.test(title)) return 'Operating Systems';
  if (/SOFTWARE ENGINEER|DESIGN PATTERN|UML|AGILE|SCRUM|SDLC|SOFTWARE QUALITY/.test(title)) return 'Software Engineering';
  if (/WEB|HTML|CSS|JAVASCRIPT|PHP|ASP|JSP|REACT|ANGULAR|XML/.test(title)) return 'Web Technology';
  if (/CRYPTO|SECURITY|NETWORK SECURITY|FIREWALL|HACKING/.test(title)) return 'Cybersecurity';
  if (/COMPILER|AUTOMATA|THEORY OF COMPUTATION|FORMAL LANGUAGE|PARSING/.test(title)) return 'Compiler Design';
  if (/DIGITAL|MICROPROCESSOR|EMBEDDED|VLSI|CIRCUIT|LOGIC DESIGN|8086|8085/.test(title)) return 'Microprocessors & Architecture';
  if (/COMPUTER ARCHITECTURE|COMPUTER ORGANISATION|COMPUTER ORGANIZATION/.test(title)) return 'Computer Architecture';
  if (/MATH|DISCRETE|NUMERICAL|PROBABILITY|STATISTICS|CALCULUS|TRANSFORM/.test(title)) return 'Mathematics';
  if (/DIGITAL DESIGN|DIGITAL SIGNAL|DIGITAL PRINCIPLE|DIGITAL CIRCUIT/.test(title)) return 'Digital Design';
  if (/COMMUNICATION|ELECTRONIC COMM|ANALOG|SIGNAL SYSTEM/.test(title)) return 'Communication Systems';
  if (/ETHICS|PROFESSIONAL|HUMAN VALUES|MANAGEMENT|TQM|QUALITY/.test(title)) return 'Ethics & Management';
  if (/MOBILE|GRID COMPUTING|CLOUD|IOT|BIG DATA/.test(title)) return 'Emerging Technologies';
  if (/GRAPHICS|MULTIMEDIA|IMAGE/.test(title)) return 'Computer Graphics';
  if (/ENVIRON|ENGINEERING DRAWING|ENGLISH/.test(title)) return 'General';
  return 'Computer Science';
}

function randomISBN() {
  const g = () => Math.floor(Math.random() * 9000000 + 1000000);
  return `978-${Math.floor(Math.random() * 90 + 10)}-${g()}-${Math.floor(Math.random() * 9)}`;
}

// ============ GENERATE BOOKS from ALL_BOOKS_RAW ============
function generateBooks() {
  return ALL_BOOKS_RAW.map((b) => ({
    id: b[0],
    title: b[1],
    author: b[2] || '—',
    publisher: b[3] || '—',
    year: b[4] || '',
    isbn: randomISBN(),
    category: categorizeBook(b[1]),
    status: 'Available',
    quantity: Math.floor(Math.random() * 3) + 1
  }));
}

// ============ STUDENTS FROM EXCEL ============
const RAW_STUDENTS = [
  // II YEAR (2024-2028 Batch)
  { id: 'SEC24CS038', reg: '2403412510421002', name: 'ABISHEIK D', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS218', reg: '2403412510421012', name: 'AVUDAIAPPAN G', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS033', reg: '2403412510421018', name: 'DHAMOOTHARAN M', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS094', reg: '2403412510421027', name: 'HARIHARAN P', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS237', reg: '2403412510421029', name: 'HARUNEASH N L', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS216', reg: '2403412510421032', name: 'JAGANATHAN S S', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS037', reg: '2403412510421035', name: 'JEBIN M', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS032', reg: '2403412510421040', name: 'JOHN BICKIN R', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS110', reg: '2403412510421047', name: 'KARTHIKEYAN S', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS049', reg: '2403412510421053', name: 'LAKSHMAN S', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS178', reg: '2403412510421056', name: 'LOGESHWARAN M', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS125', reg: '2403412510421060', name: 'MANIKANDAN S', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS062', reg: '2403412510421062', name: 'MITHUN R', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS106', reg: '2403412510421063', name: 'MOHAMED UMAR H', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS083', reg: '2403412510421066', name: 'MOHAMMED FAYAS K', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS029', reg: '2403412510421069', name: 'MOSES EMERSON S', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS080', reg: '2403412510421074', name: 'NAVEEN KATHIRVEL', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS010', reg: '2403412510421077', name: 'NIRMAL E', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS086', reg: '2403412510421081', name: 'PRAJAN T', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS123', reg: '2403412510421083', name: 'PRASANNARAJ M', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS066', reg: '2403412510421086', name: 'PRAVEEN R', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS229', reg: '2403412510421090', name: 'RAGHAV SRIVATSAV R', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS234', reg: '2403412510421093', name: 'RAKESH M', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS127', reg: '2403412510421094', name: 'RENITTO JAMES AALLEN M', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS174', reg: '2403412510421102', name: 'SANJAY SABARISH V', year: 'II', sec: 'A', batch: '2024-2028' },
  { id: 'SEC24CS001', reg: '2403412510421110', name: 'AAKASH R', year: 'II', sec: 'B', batch: '2024-2028' },
  { id: 'SEC24CS015', reg: '2403412510421115', name: 'BHARATH S', year: 'II', sec: 'B', batch: '2024-2028' },
  { id: 'SEC24CS022', reg: '2403412510421118', name: 'CHIRANJEEVI T', year: 'II', sec: 'B', batch: '2024-2028' },
  { id: 'SEC24CS044', reg: '2403412510421122', name: 'DINESH KUMAR R', year: 'II', sec: 'B', batch: '2024-2028' },
  { id: 'SEC24CS057', reg: '2403412510421127', name: 'ELUMALAI S', year: 'II', sec: 'B', batch: '2024-2028' },
  // III YEAR (2023-2027 Batch)
  { id: 'SEC23CS013', reg: '2303412510422003', name: 'AFRIN BANU S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS035', reg: '2303412510422004', name: 'AISHWARYA S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS061', reg: '2303412510422009', name: 'AKSHYA J', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS159', reg: '2303412510422010', name: 'ANJALI E', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS059', reg: '2303412510422011', name: 'ANU S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS146', reg: '2303412510422017', name: 'ASWINI R', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS199', reg: '2303412510422022', name: 'BHARATHY NIRANJANA B', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS125', reg: '2303412510422024', name: 'DAKSHATA S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS073', reg: '2303412510422028', name: 'DEVI LAKSHMI T', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS085', reg: '2303412510422033', name: 'DIKSHA K V', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS222', reg: '2303412510422037', name: 'DURGADEVI S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS123', reg: '2303412510422062', name: 'HEMAAPRIYAA S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS230', reg: '2303412510422065', name: 'JAI KRITHIKA R', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS166', reg: '2303412510422089', name: 'KEERTHI K S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS086', reg: '2303412510422091', name: 'KHADEEJA SHAHIN S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS198', reg: '2303412510422102', name: 'LOOGAPRIYA S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS020', reg: '2303412510422106', name: 'MADHUMITHA G', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS195', reg: '2303412510422128', name: 'NIKITHA VARSHINI S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS042', reg: '2303412510422131', name: 'NISHANTHINI T', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS232', reg: '2303412510422133', name: 'NITHIKA O M', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS138', reg: '2303412510422153', name: 'PRIYANKA S', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS023', reg: '2303412510422154', name: 'PRIYANKA V', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS201', reg: '2303412510422184', name: 'SATHYA T', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS194', reg: '2303412510422189', name: 'SHANMATHI K', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS028', reg: '2303412510422228', name: 'VISHALINI V', year: 'III', sec: 'A', batch: '2023-2027' },
  { id: 'SEC23CS004', reg: '2303412510422250', name: 'ARAVIND S', year: 'III', sec: 'B', batch: '2023-2027' },
  { id: 'SEC23CS017', reg: '2303412510422255', name: 'BALAJI T', year: 'III', sec: 'B', batch: '2023-2027' },
  { id: 'SEC23CS031', reg: '2303412510422260', name: 'CHANDRU M', year: 'III', sec: 'B', batch: '2023-2027' },
  { id: 'SEC23CS052', reg: '2303412510422265', name: 'DIVYA K', year: 'III', sec: 'B', batch: '2023-2027' },
  { id: 'SEC23CS068', reg: '2303412510422270', name: 'EZHILARASAN R', year: 'III', sec: 'B', batch: '2023-2027' },
  // IV YEAR (2022-2026 Batch)
  { id: 'SEC22CS033', reg: '412522104001', name: 'AAKASH RAJ R', year: 'IV', sec: 'A', batch: '2022-2026' },
  { id: 'SEC22CS149', reg: '412522104002', name: 'AARTHI M', year: 'IV', sec: 'B', batch: '2022-2026' },
  { id: 'SEC22CS074', reg: '412522104003', name: 'ABINAYA R', year: 'IV', sec: 'C', batch: '2022-2026' },
  { id: 'SEC22CS038', reg: '412522104004', name: 'ABINESH M', year: 'IV', sec: 'A', batch: '2022-2026' },
  { id: 'SEC22CS141', reg: '412522104005', name: 'ABIRAMI S R', year: 'IV', sec: 'C', batch: '2022-2026' },
  { id: 'SEC22CS169', reg: '412522104006', name: 'AJAY RAHUL R', year: 'IV', sec: 'B', batch: '2022-2026' },
  { id: 'SEC22CS065', reg: '412522104007', name: 'AJITHA GLORIA A', year: 'IV', sec: 'C', batch: '2022-2026' },
  { id: 'SEC22CS176', reg: '412522104008', name: 'AKSHAYA I', year: 'IV', sec: 'C', batch: '2022-2026' },
  { id: 'SEC22CS025', reg: '412522104009', name: 'ALFRUD ALWIN S', year: 'IV', sec: 'C', batch: '2022-2026' },
  { id: 'SEC22CS173', reg: '412522104010', name: 'ANANDHI M', year: 'IV', sec: 'C', batch: '2022-2026' },
  { id: 'SEC22CS066', reg: '412522104011', name: 'ANNIHAREN A R', year: 'IV', sec: 'A', batch: '2022-2026' },
  { id: 'SEC22CS026', reg: '412522104012', name: 'AROKE JEEVITH T', year: 'IV', sec: 'C', batch: '2022-2026' },
  { id: 'SEC22CS178', reg: '412522104013', name: 'ARUN BALAJI S K', year: 'IV', sec: 'C', batch: '2022-2026' },
  { id: 'SEC22CS014', reg: '412522104014', name: 'ARUN MURUGAN S K', year: 'IV', sec: 'B', batch: '2022-2026' },
  { id: 'SEC22CS080', reg: '412522104016', name: 'ARUNKUMAR R', year: 'IV', sec: 'B', batch: '2022-2026' },
  { id: 'SEC22CS090', reg: '412522104017', name: 'ASMITHA S J', year: 'IV', sec: 'A', batch: '2022-2026' },
  { id: 'SEC22CS062', reg: '412522104019', name: 'AYSHA THUHFA M', year: 'IV', sec: 'A', batch: '2022-2026' },
  { id: 'SEC22CS092', reg: '412522104020', name: 'BHARATH KUMAR A', year: 'IV', sec: 'A', batch: '2022-2026' },
  // Passed out 2021-2025
  { id: 'SEC21CS149', reg: '412521104001', name: 'ABIRAME S', year: 'IV', sec: 'C', batch: '2021-2025' },
  { id: 'SEC21CS172', reg: '412521104002', name: 'ADRIN NEVILLE V', year: 'IV', sec: 'C', batch: '2021-2025' },
  { id: 'SEC21CS075', reg: '412521104003', name: 'AISHVARYA R', year: 'IV', sec: 'A', batch: '2021-2025' },
  { id: 'SEC21CS022', reg: '412521104004', name: 'AISHWARYA V', year: 'IV', sec: 'A', batch: '2021-2025' },
  { id: 'SEC21CS120', reg: '412521104005', name: 'AKARSHIKA RAJESH', year: 'IV', sec: 'C', batch: '2021-2025' },
  { id: 'SEC21CS017', reg: '412521104006', name: 'AKASH SRI', year: 'IV', sec: 'C', batch: '2021-2025' },
  { id: 'SEC21CS162', reg: '412521104007', name: 'AMINA AFREEN M', year: 'IV', sec: 'A', batch: '2021-2025' },
  { id: 'SEC21CS078', reg: '412521104008', name: 'AMRUTHA K', year: 'IV', sec: 'C', batch: '2021-2025' },
  { id: 'SEC21CS164', reg: '412521104009', name: 'ANNAMALAI N', year: 'IV', sec: 'A', batch: '2021-2025' },
  { id: 'SEC21CS094', reg: '412521104010', name: 'APARNA S', year: 'IV', sec: 'C', batch: '2021-2025' },
  { id: 'SEC21CS013', reg: '412521104011', name: 'ARAVIND SUBRAMANIAN S', year: 'IV', sec: 'B', batch: '2021-2025' },
  { id: 'SEC21CS138', reg: '412521104012', name: 'ARJUN V R', year: 'IV', sec: 'A', batch: '2021-2025' },
  { id: 'SEC21CS080', reg: '412521104014', name: 'ARUN MOZHI S', year: 'IV', sec: 'A', batch: '2021-2025' },
  { id: 'SEC21CS070', reg: '412521104015', name: 'ASHA R', year: 'IV', sec: 'B', batch: '2021-2025' },
];

function makePhone() {
  const p = ['98', '97', '96', '95', '94', '93', '91', '90', '88', '87'];
  return p[Math.floor(Math.random() * p.length)] + String(Math.floor(Math.random() * 90000000 + 10000000));
}
function makeEmail(name, id) {
  const nm = name.toLowerCase().replace(/\s+/g, '.').substring(0, 15);
  return `${nm}_${id.toLowerCase()}@srisairam.edu.in`;
}

const STUDENTS_DATA = RAW_STUDENTS.map(s => ({
  ...s, dept: 'Computer Science and Engineering',
  email: makeEmail(s.name, s.id),
  phone: makePhone(), status: 'Active'
}));

// ============ DEMO BORROW RECORDS ============
function makeDemoBorrows(books, students) {
  const borrows = [], returned = [];
  const today = new Date();

  const borrowedDate = (daysAgo) => {
    const d = new Date(today); d.setDate(d.getDate() - daysAgo);
    return d.toISOString().split('T')[0];
  };
  const dueDate = (bd, maxDays) => {
    const d = new Date(bd); d.setDate(d.getDate() + maxDays);
    return d.toISOString().split('T')[0];
  };

  const activePairs = [
    { bIdx: 0, sIdx: 0, daysAgo: 5 }, { bIdx: 2, sIdx: 3, daysAgo: 2 },
    { bIdx: 5, sIdx: 7, daysAgo: 20 }, { bIdx: 8, sIdx: 12, daysAgo: 3 },
    { bIdx: 10, sIdx: 15, daysAgo: 18 }, { bIdx: 15, sIdx: 20, daysAgo: 1 },
    { bIdx: 20, sIdx: 1, daysAgo: 7 }, { bIdx: 25, sIdx: 8, daysAgo: 10 },
    { bIdx: 30, sIdx: 4, daysAgo: 16 }, { bIdx: 35, sIdx: 22, daysAgo: 4 },
    { bIdx: 40, sIdx: 9, daysAgo: 12 }, { bIdx: 45, sIdx: 11, daysAgo: 6 },
  ];

  activePairs.forEach(({ bIdx, sIdx, daysAgo }) => {
    if (bIdx < books.length && sIdx < students.length) {
      const bd = borrowedDate(daysAgo);
      borrows.push({
        id: 'TXN' + Date.now() + Math.random().toString(36).substr(2, 4),
        bookId: books[bIdx].id, bookTitle: books[bIdx].title,
        studentId: students[sIdx].id, studentName: students[sIdx].name,
        borrowDate: bd, dueDate: dueDate(bd, 14), returnDate: null, fine: 0
      });
      books[bIdx].status = 'Borrowed';
    }
  });

  const returnedPairs = [
    { bIdx: 1, sIdx: 5, daysAgo: 12, ret: 3 }, { bIdx: 3, sIdx: 6, daysAgo: 10, ret: 1 },
    { bIdx: 6, sIdx: 2, daysAgo: 15, ret: 5 }, { bIdx: 9, sIdx: 13, daysAgo: 8, ret: 0 },
    { bIdx: 12, sIdx: 17, daysAgo: 30, ret: 16 }, { bIdx: 18, sIdx: 21, daysAgo: 20, ret: 8 },
  ];

  returnedPairs.forEach(({ bIdx, sIdx, daysAgo, ret }) => {
    if (bIdx < books.length && sIdx < students.length) {
      const bd = borrowedDate(daysAgo);
      const dd = dueDate(bd, 14);
      const rd = borrowedDate(ret);
      const overdue = Math.max(0, Math.floor((new Date(rd) - new Date(dd)) / (1000 * 60 * 60 * 24)));
      returned.push({
        id: 'TXN' + Date.now() + Math.random().toString(36).substr(2, 4),
        bookId: books[bIdx].id, bookTitle: books[bIdx].title,
        studentId: students[sIdx].id, studentName: students[sIdx].name,
        borrowDate: bd, dueDate: dd, returnDate: rd, fine: overdue * 2
      });
    }
  });

  return { borrows, returned };
}
