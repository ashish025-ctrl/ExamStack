/**
 * ExamStack - Government Job Notification Portal
 * Main JavaScript File (Dec 2026 — Google Sheets Auto-Update + Interactive Tools)
 */

// Paste your published Google Sheet CSV URL here so ALL live site visitors auto-sync:
// Example: 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv'
const DEFAULT_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQEulhkLHdkShGtDpRQ05EujWSmJ7-YeBL6Yn4L19GMd_ymVrdrHsgAr7S98tllDQNn5wpNvZEXd5iC/pub?output=csv';

// Optional: Add your Engineering Notes/PYQs Google Sheet tab CSV URL here so all visitors see live engineering notes:
const DEFAULT_ENG_SHEET_CSV_URL = '';

// Optional: Add your Amazon Associates Store ID (e.g., 'examstack-21') to earn commission on book links
const AMAZON_AFFILIATE_TAG = '';

const fallbackEngineeringData = [
  {
    id: 1,
    title: 'DBMS Complete Handwritten Notes & SQL Cheat Sheet',
    subject: 'Database Management Systems',
    branch: 'cse',
    resourceType: 'Notes',
    semesterOrExam: 'B.Tech / GATE / IBPS SO IT',
    description: 'ER diagrams, Normalization (1NF-BCNF), Transactions, ACID properties, Indexing & B+ Trees, and top SQL interview queries.',
    link: 'https://drive.google.com/',
    isNew: true
  },
  {
    id: 2,
    title: 'Operating Systems (OS) & Computer Networks (CN) Revision Pack',
    subject: 'OS & Networking',
    branch: 'cse',
    resourceType: 'Notes',
    semesterOrExam: 'GATE / IBPS SO IT / Placement',
    description: 'Process scheduling, Deadlocks, Virtual Memory, Paging, OSI/TCP-IP layers, Subnetting & Routing protocols.',
    link: 'https://drive.google.com/',
    isNew: true
  },
  {
    id: 3,
    title: 'DSA Most Asked Coding Questions & Patterns Sheet',
    subject: 'Data Structures & Algorithms',
    branch: 'cse',
    resourceType: 'PYQ',
    semesterOrExam: 'Placements / Tech Interviews',
    description: 'Arrays, Linked Lists, Trees, Graphs, Dynamic Programming & Sliding Window problems with time/space complexity notes.',
    link: 'https://drive.google.com/',
    isNew: true
  },
  {
    id: 4,
    title: 'GATE CSE / ECE / ME / EE Previous Year Papers (2015–2026)',
    subject: 'All Core Engineering Branches',
    branch: 'gate',
    resourceType: 'PYQ',
    semesterOrExam: 'GATE 2027 & PSU Exams',
    description: 'Topic-wise & year-wise GATE solved question papers with official answer keys and formula handbook.',
    link: 'https://gate2026.iitg.ac.in/',
    isNew: true
  },
  {
    id: 5,
    title: 'SSC JE & RRB JE Technical Notes + PYQ Bank (CE / ME / EE)',
    subject: 'Junior Engineer Technical Prep',
    branch: 'je',
    resourceType: 'PYQ',
    semesterOrExam: 'SSC JE / RRB JE 2026-27',
    description: 'Strength of Materials, Thermodynamics, Electrical Machines, Power Systems & Surveying solved PYQ sets.',
    link: 'https://ssc.gov.in/',
    isNew: false
  },
  {
    id: 6,
    title: 'B.Tech Semester Notes, Lab Manuals & University PYQs',
    subject: 'Core Engineering Subjects',
    branch: 'btech',
    resourceType: 'Notes',
    semesterOrExam: 'B.Tech All Semesters (1st–8th)',
    description: 'Unit-wise clean semester notes, practical viva questions, and previous year university exam papers.',
    link: 'https://drive.google.com/',
    isNew: false
  }
];

let engineeringData = [...fallbackEngineeringData];
let currentEngBranch = 'all';

const recommendedResources = [
  {
    id: 'res-1',
    category: 'ssc',
    tag: 'SSC CGL / CHSL',
    title: 'Lucent General Knowledge + SSC PYQ Chapterwise Solved Papers',
    desc: 'Essential static GK + Maths/Reasoning previous year solved sets trusted by SSC toppers.',
    priceLabel: 'Best Seller',
    url: 'https://www.amazon.in/s?k=SSC+CGL+CHSL+PYQ+Lucent+GK+books',
    cta: 'Check on Amazon →'
  },
  {
    id: 'res-2',
    category: 'bank',
    tag: 'Banking / RBI',
    title: 'Quantitative Aptitude & Data Interpretation for IBPS PO / SBI / RBI',
    desc: 'Topic-wise Banking Prelims + Mains DI, Puzzles & Banking Awareness preparation books.',
    priceLabel: 'Top Rated',
    url: 'https://www.amazon.in/s?k=IBPS+PO+SBI+PO+RBI+Grade+preparation+books',
    cta: 'Check on Amazon →'
  },
  {
    id: 'res-3',
    category: 'railway',
    tag: 'Railway / Apprentice',
    title: 'RRB NTPC, ALP & Technician CBT Science + General Awareness Guide',
    desc: 'Complete NCERT-based General Science, Trade Theory & Railway PYQ practice sets.',
    priceLabel: 'Popular',
    url: 'https://www.amazon.in/s?k=RRB+NTPC+ALP+Science+preparation+books',
    cta: 'Check on Amazon →'
  },
  {
    id: 'res-4',
    category: 'railway',
    tag: 'UPSC / NDA / CDS',
    title: 'UPSC NDA, CDS & Indian Polity (M. Laxmikanth) Pathfinder Series',
    desc: 'Complete coverage of GS, Mathematics, English & SSB Interview preparation.',
    priceLabel: 'Recommended',
    url: 'https://www.amazon.in/s?k=UPSC+NDA+CDS+Laxmikanth+Pathfinder+books',
    cta: 'Check on Amazon →'
  },
  {
    id: 'res-5',
    category: 'mock',
    tag: 'Online Test Series',
    title: 'All-in-One Govt Exam Pass — Mock Tests (SSC, Bank, Railway, State)',
    desc: 'Practice full-length CBT mock tests with real-time All-India rank and detailed solutions.',
    priceLabel: 'High Value',
    url: 'https://testbook.com/',
    cta: 'Explore Test Series →'
  },
  {
    id: 'res-6',
    category: 'mock',
    tag: 'ExamStack Notes',
    title: 'Monthly Current Affairs & Computer Awareness Digest (PDF)',
    desc: 'Curated exam-oriented monthly PDF capsules for Bank, SSC & State PSC mains.',
    priceLabel: 'Partner / Digital',
    url: '#guides',
    cta: 'View Study Guides →'
  }
];

// 1. Built-in Fallback Data (December 2026) — Used when no Sheet URL is set or offline
const fallbackJobsData = [
  {
    id: 32,
    title: 'IOCL Panipat Refinery Apprentice 2026 (Advt. PR/P/Apprentice/61)',
    organization: 'Indian Oil Corporation Limited (IOCL)',
    category: 'ssc',
    vacancies: 324,
    lastDate: '2026-12-20',
    postedDate: '2026-12-04',
    examDate: 'Merit Based (DV: Jan 11-14, 2027)',
    ageLimit: '18-24 years (as on Nov 30, 2026)',
    qualification: '10th + ITI / 12th / Diploma / B.Sc / B.A / B.Com (varies by trade)',
    fee: 'All Categories: Rs. 0 (No Fee)',
    selectionProcess: 'Merit Based -> Document Verification -> Medical',
    applyLink: 'https://www.iocl.com/apprenticeships',
    notificationLink: 'https://www.iocl.com/apprenticeships',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 1,
    title: 'RBI Grade A Officers 2026 (Advt. RBISB/BA/03/2026-27)',
    organization: 'Reserve Bank of India (RBI)',
    category: 'bank',
    vacancies: 40,
    lastDate: '2026-12-24',
    postedDate: '2026-12-04',
    examDate: '2027-01-18',
    ageLimit: '21-28 years (as on Dec 1, 2026)',
    qualification: 'Graduation with 55% marks (45% for SC/ST/PwBD)',
    fee: 'Gen/OBC/EWS: Rs. 850 | SC/ST/PwBD: Rs. 100',
    selectionProcess: 'Online CBT Exam -> Interview',
    applyLink: 'https://opportunities.rbi.org.in/',
    notificationLink: 'https://opportunities.rbi.org.in/Scripts/vacancies.aspx',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 2,
    title: 'UPSC NDA & NA (I) Examination 2027',
    organization: 'Union Public Service Commission (UPSC)',
    category: 'defence',
    vacancies: 394,
    lastDate: '2026-12-22',
    postedDate: '2026-12-02',
    examDate: '2027-04-11',
    ageLimit: '16.5-19.5 years',
    qualification: '12th Pass / Appearing (PCM for Air Force & Navy)',
    fee: 'Gen/OBC: Rs. 100 | SC/ST/Female: Rs. 0',
    selectionProcess: 'Written Exam (900 Marks) -> SSB Interview (900 Marks)',
    applyLink: 'https://upsconline.nic.in/',
    notificationLink: 'https://upsc.gov.in/examinations/active-exams',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 3,
    title: 'UPSC CDS (I) Examination 2027',
    organization: 'Union Public Service Commission (UPSC)',
    category: 'defence',
    vacancies: 451,
    lastDate: '2026-12-22',
    postedDate: '2026-12-02',
    examDate: '2027-04-11',
    ageLimit: '19-25 years (varies by academy)',
    qualification: 'Graduation (Engineering for INA; Physics/Maths for AFA)',
    fee: 'Gen/OBC: Rs. 200 | SC/ST/Female: Rs. 0',
    selectionProcess: 'Written Exam -> SSB Interview -> Medical',
    applyLink: 'https://upsconline.nic.in/',
    notificationLink: 'https://upsc.gov.in/examinations/active-exams',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 4,
    title: 'UP Police SI & Platoon Commander Recruitment 2026',
    organization: 'UP Police Recruitment & Promotion Board (UPPRPB)',
    category: 'state',
    vacancies: 1668,
    lastDate: '2027-01-04',
    postedDate: '2026-12-01',
    examDate: 'To Be Announced',
    ageLimit: '21-28 years (relaxation as per rules)',
    qualification: 'Graduation in any discipline',
    fee: 'All Categories: Rs. 400',
    selectionProcess: 'Written Exam -> DV/PST -> PET -> Medical',
    applyLink: 'https://uppbpb.gov.in/',
    notificationLink: 'https://uppbpb.gov.in/',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 5,
    title: 'Gujarat Police Constable & PSI Recruitment 2026 (GPRB)',
    organization: 'Gujarat Police Recruitment Board (GPRB)',
    category: 'state',
    vacancies: 13152,
    lastDate: '2026-12-16',
    postedDate: '2026-11-22',
    examDate: 'To Be Announced',
    ageLimit: '18-33 years (Constable), 21-35 years (PSI)',
    qualification: '12th Pass (Constable) / Graduation (PSI)',
    fee: 'Gen: Rs. 100 | Reserved/Female: Rs. 0',
    selectionProcess: 'Physical Test (PET/PST) -> Written Exam -> DV',
    applyLink: 'https://ojas.gujarat.gov.in/',
    notificationLink: 'https://ojas.gujarat.gov.in/',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 6,
    title: 'RRC Northern Railway Act Apprentice 2026',
    organization: 'Railway Recruitment Cell (RRC Northern Railway)',
    category: 'railway',
    vacancies: 4651,
    lastDate: '2026-12-11',
    postedDate: '2026-11-12',
    examDate: 'Merit Based',
    ageLimit: '15-24 years',
    qualification: '10th Pass (50% marks) + ITI in relevant trade',
    fee: 'Gen/OBC/EWS: Rs. 100 | SC/ST/PwBD/Female: Rs. 0',
    selectionProcess: '10th + ITI Merit List -> Document Verification',
    applyLink: 'https://www.rrcnr.org/',
    notificationLink: 'https://www.rrcnr.org/',
    type: 'job',
    isNew: true,
    status: 'closing-soon'
  },
  {
    id: 7,
    title: 'DSSSB Combined Exam 2026 — MTS & JE (Advt. 06/2026)',
    organization: 'Delhi Subordinate Services Selection Board (DSSSB)',
    category: 'ssc',
    vacancies: 1260,
    lastDate: '2026-12-11',
    postedDate: '2026-11-12',
    examDate: 'To Be Announced',
    ageLimit: '18-27 years (MTS), up to 30 years (JE)',
    qualification: '10th Pass (MTS) / Engineering Diploma or Degree (JE)',
    fee: 'Gen/OBC/EWS: Rs. 100 | SC/ST/PwBD/Female: Rs. 0',
    selectionProcess: 'One-Tier / Two-Tier CBT -> Document Verification',
    applyLink: 'https://dsssbonline.nic.in/',
    notificationLink: 'https://dsssb.delhi.gov.in/',
    type: 'job',
    isNew: true,
    status: 'closing-soon'
  },
  {
    id: 8,
    title: 'SIDBI Grade A & B Officers Recruitment 2026',
    organization: 'Small Industries Development Bank of India (SIDBI)',
    category: 'bank',
    vacancies: 68,
    lastDate: '2026-12-11',
    postedDate: '2026-11-20',
    examDate: 'To Be Announced',
    ageLimit: '21-30 years',
    qualification: 'Graduation / Post Graduation / CA / MBA (varies by post)',
    fee: 'Gen/OBC/EWS: Rs. 1100 | SC/ST/PwBD: Rs. 175',
    selectionProcess: 'Online Exam -> Personal Interview',
    applyLink: 'https://www.sidbi.in/en/careers',
    notificationLink: 'https://www.sidbi.in/en/careers',
    type: 'job',
    isNew: true,
    status: 'closing-soon'
  },
  {
    id: 9,
    title: 'BHEL Engineer & Supervisor Trainee Recruitment 2026',
    organization: 'Bharat Heavy Electricals Limited (BHEL)',
    category: 'ssc',
    vacancies: 415,
    lastDate: '2026-12-28',
    postedDate: '2026-12-01',
    examDate: 'To Be Announced',
    ageLimit: 'Up to 27 years',
    qualification: 'B.E. / B.Tech / Engineering Diploma',
    fee: 'Gen/OBC/EWS: Rs. 500-795 | SC/ST/PwBD: Processing Fee Only',
    selectionProcess: 'Computer Based Exam -> Interview',
    applyLink: 'https://careers.bhel.in/',
    notificationLink: 'https://careers.bhel.in/',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 10,
    title: 'BPSC Assistant Education Development Officer (AEDO) 2026',
    organization: 'Bihar Public Service Commission (BPSC)',
    category: 'state',
    vacancies: 935,
    lastDate: '2026-12-31',
    postedDate: '2026-11-28',
    examDate: 'To Be Announced',
    ageLimit: '21-37 years (relaxation for reserved categories)',
    qualification: 'Graduation from recognized university',
    fee: 'Gen/OBC/Other: Rs. 600 | SC/ST/Bihar Female: Rs. 150',
    selectionProcess: 'Written Examination -> Document Verification',
    applyLink: 'https://onlinebpsc.bihar.gov.in/',
    notificationLink: 'https://www.bpsc.bihar.gov.in/',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 11,
    title: 'UKSSSC Uttarakhand Police Constable & Warder 2026',
    organization: 'Uttarakhand Subordinate Service Selection Commission (UKSSSC)',
    category: 'state',
    vacancies: 1694,
    lastDate: '2026-12-30',
    postedDate: '2026-11-26',
    examDate: 'To Be Announced',
    ageLimit: '18-28 years (varies by post)',
    qualification: '12th Pass from recognized board',
    fee: 'Gen/OBC: Rs. 300 | SC/ST/EWS: Rs. 150',
    selectionProcess: 'Physical Test -> Written Exam -> Medical',
    applyLink: 'https://sssc.uk.gov.in/',
    notificationLink: 'https://sssc.uk.gov.in/',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 12,
    title: 'UPTET 2026 — Teacher Eligibility Test (Advt. 10/2026)',
    organization: 'UP Education Service Selection Commission (UPESSC)',
    category: 'teaching',
    vacancies: 0,
    lastDate: '2026-12-23',
    postedDate: '2026-11-24',
    examDate: '2027-02-26',
    ageLimit: 'No upper age limit',
    qualification: 'Graduation + B.Ed / D.El.Ed (BTC)',
    fee: 'Gen/OBC: Rs. 600 (1 Paper) | SC/ST: Rs. 400',
    selectionProcess: 'Written Exam (Paper I & Paper II)',
    applyLink: 'https://updeled.gov.in/',
    notificationLink: 'https://upessc.up.gov.in/',
    type: 'job',
    isNew: true,
    status: 'active'
  },
  {
    id: 13,
    title: 'BHU Non-Teaching & Nursing Officer Recruitment 2026',
    organization: 'Banaras Hindu University (BHU)',
    category: 'teaching',
    vacancies: 601,
    lastDate: '2026-12-15',
    postedDate: '2026-11-16',
    examDate: 'To Be Announced',
    ageLimit: '18-35 years (varies by post)',
    qualification: 'Graduation / B.Sc Nursing / 12th (varies by post)',
    fee: 'Gen/OBC/EWS: Rs. 500-1000 | SC/ST/PwBD/Female: Rs. 0',
    selectionProcess: 'Written CBT / Skill Test -> Interview',
    applyLink: 'https://www.bhu.ac.in/Site/UnitHomeTemplate/1_4_1101_Main-Site-Recruitment',
    notificationLink: 'https://www.bhu.ac.in/',
    type: 'job',
    isNew: false,
    status: 'active'
  },
  {
    id: 14,
    title: 'Assam Rifles Technical & Tradesman Recruitment 2026',
    organization: 'Directorate General Assam Rifles',
    category: 'defence',
    vacancies: 354,
    lastDate: '2026-12-14',
    postedDate: '2026-11-18',
    examDate: 'To Be Announced',
    ageLimit: '18-23 years (varies by trade)',
    qualification: '10th / 12th / ITI / Diploma (varies by trade)',
    fee: 'Gen/OBC: Rs. 100-200 | SC/ST/Female: Rs. 0',
    selectionProcess: 'PET/PST -> Trade Test -> Written Exam -> Medical',
    applyLink: 'https://www.assamrifles.gov.in/',
    notificationLink: 'https://www.assamrifles.gov.in/',
    type: 'job',
    isNew: false,
    status: 'closing-soon'
  },
  {
    id: 15,
    title: 'Konkan Railway (KRCL) Apprentice / Trainee 2026',
    organization: 'Konkan Railway Corporation Limited (KRCL)',
    category: 'railway',
    vacancies: 113,
    lastDate: '2026-12-18',
    postedDate: '2026-11-24',
    examDate: 'Merit Based',
    ageLimit: '18-25 years',
    qualification: 'Diploma / Degree in Engineering',
    fee: 'Gen/OBC: Rs. 100 | SC/ST/Female: Rs. 0',
    selectionProcess: 'Merit List -> Document Verification',
    applyLink: 'https://konkanrailway.com/',
    notificationLink: 'https://konkanrailway.com/',
    type: 'job',
    isNew: false,
    status: 'active'
  },
  {
    id: 16,
    title: 'UPPSC Judicial Service Civil Judge (Jr. Div.) 2026',
    organization: 'Uttar Pradesh Public Service Commission (UPPSC)',
    category: 'state',
    vacancies: 365,
    lastDate: '2026-12-21',
    postedDate: '2026-11-21',
    examDate: 'To Be Announced',
    ageLimit: '22-35 years',
    qualification: 'LL.B. (Bachelor of Laws)',
    fee: 'Gen/OBC/EWS: Rs. 125 | SC/ST: Rs. 65 | PwD: Rs. 25',
    selectionProcess: 'Prelims -> Mains -> Interview',
    applyLink: 'https://uppsc.up.nic.in/',
    notificationLink: 'https://uppsc.up.nic.in/',
    type: 'job',
    isNew: false,
    status: 'active'
  },
  {
    id: 17,
    title: 'IBPS PO 2026 Mains Result & Scorecard (CRP PO/MT-XVI)',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    category: 'bank',
    vacancies: 7365,
    lastDate: 'N/A',
    postedDate: '2026-11-20',
    examDate: '2026-10-04',
    ageLimit: '20-30 years',
    qualification: 'Graduation in any discipline',
    fee: 'N/A',
    selectionProcess: 'Prelims -> Mains (Declared) -> Interview (Dec 2026)',
    applyLink: 'https://www.ibps.in/',
    notificationLink: 'https://www.ibps.in/',
    type: 'result',
    isNew: true,
    status: 'active'
  },
  {
    id: 18,
    title: 'UPSC Civil Services (CSE) Mains Result 2026',
    organization: 'Union Public Service Commission (UPSC)',
    category: 'state',
    vacancies: 933,
    lastDate: 'N/A',
    postedDate: '2026-11-05',
    examDate: '2026-08-21',
    ageLimit: '21-32 years',
    qualification: '2,526 Candidates Qualified for Interview',
    fee: 'N/A',
    selectionProcess: 'Prelims -> Mains (Declared) -> Personality Test',
    applyLink: 'https://upsc.gov.in/',
    notificationLink: 'https://upsc.gov.in/examinations/active-exams',
    type: 'result',
    isNew: true,
    status: 'active'
  },
  {
    id: 19,
    title: 'RRB ALP (CEN 01/2025) CBT-2 Result & Cut-Off',
    organization: 'Railway Recruitment Board (RRB)',
    category: 'railway',
    vacancies: 18799,
    lastDate: 'N/A',
    postedDate: '2026-11-18',
    examDate: '2026-09-15',
    ageLimit: '18-30 years',
    qualification: '10th Pass + ITI / Diploma in Engineering',
    fee: 'N/A',
    selectionProcess: 'CBT-1 -> CBT-2 (Declared) -> CBAT -> DV',
    applyLink: 'https://rrbapply.gov.in/',
    notificationLink: 'https://indianrailways.gov.in/',
    type: 'result',
    isNew: true,
    status: 'active'
  },
  {
    id: 20,
    title: 'RRB Group D (CEN 09/2025) Scorecard & Shortlist',
    organization: 'Railway Recruitment Board (RRB)',
    category: 'railway',
    vacancies: 22195,
    lastDate: 'N/A',
    postedDate: '2026-11-25',
    examDate: '2026-08-20',
    ageLimit: '18-36 years',
    qualification: '10th Pass / ITI',
    fee: 'N/A',
    selectionProcess: 'CBT -> PET -> Document Verification',
    applyLink: 'https://rrbapply.gov.in/',
    notificationLink: 'https://indianrailways.gov.in/',
    type: 'result',
    isNew: true,
    status: 'active'
  },
  {
    id: 21,
    title: 'IBPS Clerk / CSA 2026 Prelims Result & Scorecard',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    category: 'bank',
    vacancies: 10277,
    lastDate: 'N/A',
    postedDate: '2026-11-15',
    examDate: '2026-10-12',
    ageLimit: '20-28 years',
    qualification: 'Graduation in any discipline',
    fee: 'N/A',
    selectionProcess: 'Prelims (Declared) -> Mains Exam',
    applyLink: 'https://www.ibps.in/',
    notificationLink: 'https://www.ibps.in/',
    type: 'result',
    isNew: false,
    status: 'active'
  },
  {
    id: 22,
    title: 'SSC CGL 2026 Tier-I Result Status (Expected Dec 2026)',
    organization: 'Staff Selection Commission (SSC)',
    category: 'ssc',
    vacancies: 14582,
    lastDate: 'N/A',
    postedDate: '2026-12-01',
    examDate: '2026-09-30',
    ageLimit: '18-32 years (varies by post)',
    qualification: 'Graduation in any discipline',
    fee: 'N/A',
    selectionProcess: 'Tier-I CBT -> Tier-II CBT -> DV',
    applyLink: 'https://ssc.gov.in/login',
    notificationLink: 'https://ssc.gov.in/',
    type: 'result',
    isNew: true,
    status: 'active'
  },
  {
    id: 23,
    title: 'IBPS RRB XV Office Assistant Prelims Admit Card 2026',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    category: 'bank',
    vacancies: 0,
    lastDate: '2026-12-13',
    postedDate: '2026-11-28',
    examDate: '2026-12-06',
    ageLimit: '18-28 years',
    qualification: 'Exam Dates: Dec 6, 12 & 13, 2026',
    fee: 'N/A',
    selectionProcess: 'Prelims Exam -> Mains Exam',
    applyLink: 'https://www.ibps.in/',
    notificationLink: 'https://www.ibps.in/',
    type: 'admitcard',
    isNew: true,
    status: 'active'
  },
  {
    id: 24,
    title: 'SSC CHSL (10+2) 2026 Tier-I Admit Card & Exam City',
    organization: 'Staff Selection Commission (SSC)',
    category: 'ssc',
    vacancies: 2536,
    lastDate: '2026-12-31',
    postedDate: '2026-11-27',
    examDate: '2026-12-03',
    ageLimit: '18-27 years',
    qualification: 'CBT Exam: Dec 3 to Dec 31, 2026',
    fee: 'N/A',
    selectionProcess: 'Tier-I CBT -> Tier-II CBT -> Typing Test',
    applyLink: 'https://ssc.gov.in/login',
    notificationLink: 'https://ssc.gov.in/',
    type: 'admitcard',
    isNew: true,
    status: 'active'
  },
  {
    id: 25,
    title: 'IBPS PO 16th Interview Call Letter 2026',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    category: 'bank',
    vacancies: 7365,
    lastDate: '2026-12-20',
    postedDate: '2026-12-01',
    examDate: '2026-12-08',
    ageLimit: '20-30 years',
    qualification: 'Interviews Starting Dec 8, 2026',
    fee: 'N/A',
    selectionProcess: 'Mains Qualified -> Personal Interview',
    applyLink: 'https://www.ibps.in/',
    notificationLink: 'https://www.ibps.in/',
    type: 'admitcard',
    isNew: true,
    status: 'active'
  },
  {
    id: 26,
    title: 'CTET December 2026 Admit Card & Exam City Slip',
    organization: 'Central Board of Secondary Education (CBSE)',
    category: 'teaching',
    vacancies: 0,
    lastDate: '2026-12-13',
    postedDate: '2026-11-29',
    examDate: '2026-12-12',
    ageLimit: 'No upper age limit',
    qualification: 'Exam Dates: Dec 12 & 13, 2026 (22nd Edition)',
    fee: 'N/A',
    selectionProcess: 'Offline / CBT Paper I & II',
    applyLink: 'https://ctet.nic.in/',
    notificationLink: 'https://ctet.nic.in/',
    type: 'admitcard',
    isNew: true,
    status: 'active'
  },
  {
    id: 27,
    title: 'UPPSC PCS 2026 & RPSC RAS 2026 Prelims Admit Card',
    organization: 'UPPSC / RPSC State Public Service Commissions',
    category: 'state',
    vacancies: 607,
    lastDate: '2026-12-06',
    postedDate: '2026-11-26',
    examDate: '2026-12-06',
    ageLimit: '21-40 years',
    qualification: 'Prelims Exam Scheduled: Dec 6, 2026',
    fee: 'N/A',
    selectionProcess: 'Prelims -> Mains -> Interview',
    applyLink: 'https://uppsc.up.nic.in/',
    notificationLink: 'https://rpsc.rajasthan.gov.in/',
    type: 'admitcard',
    isNew: true,
    status: 'closing-soon'
  },
  {
    id: 28,
    title: 'SSC CPO Paper 2 Provisional Answer Key 2026',
    organization: 'Staff Selection Commission (SSC)',
    category: 'ssc',
    vacancies: 0,
    lastDate: '2026-12-07',
    postedDate: '2026-12-04',
    examDate: '2026-11-28',
    ageLimit: '20-25 years',
    qualification: 'Objection Window Open till Dec 7, 2026 (6 PM)',
    fee: 'Objection Fee: Rs. 50 per question',
    selectionProcess: 'Paper-I -> PET/PST -> Paper-II -> Medical',
    applyLink: 'https://ssc.gov.in/login',
    notificationLink: 'https://ssc.gov.in/',
    type: 'answerkey',
    isNew: true,
    status: 'closing-soon'
  },
  {
    id: 29,
    title: 'SSC CHSL 2025 Tier-II Final Answer Key & Scorecard',
    organization: 'Staff Selection Commission (SSC)',
    category: 'ssc',
    vacancies: 3522,
    lastDate: '2026-12-16',
    postedDate: '2026-11-17',
    examDate: '2026-10-15',
    ageLimit: '18-27 years',
    qualification: 'Download Marks & Response Sheet till Dec 16, 2026',
    fee: 'N/A',
    selectionProcess: 'Final Answer Key & Marks Published',
    applyLink: 'https://ssc.gov.in/login',
    notificationLink: 'https://ssc.gov.in/',
    type: 'answerkey',
    isNew: true,
    status: 'active'
  },
  {
    id: 30,
    title: 'SSC CGL 2026 Tier-I Tentative Answer Key & Response Sheet',
    organization: 'Staff Selection Commission (SSC)',
    category: 'ssc',
    vacancies: 14582,
    lastDate: 'N/A',
    postedDate: '2026-11-04',
    examDate: '2026-09-30',
    ageLimit: '18-32 years',
    qualification: 'Graduation in any discipline',
    fee: 'Objection Fee: Rs. 100 per question',
    selectionProcess: 'Tier-I Tentative Key Published',
    applyLink: 'https://ssc.gov.in/login',
    notificationLink: 'https://ssc.gov.in/',
    type: 'answerkey',
    isNew: false,
    status: 'active'
  },
  {
    id: 31,
    title: 'UPSC CSE 2026 & State PSC Official Answer Key Portal',
    organization: 'UPSC / UPPSC / BPSC',
    category: 'state',
    vacancies: 0,
    lastDate: 'N/A',
    postedDate: '2026-11-28',
    examDate: '2026-05-24',
    ageLimit: 'N/A',
    qualification: 'Official Answer Keys & Candidate Response Keys',
    fee: 'N/A',
    selectionProcess: 'Official PDF Keys',
    applyLink: 'https://upsc.gov.in/examinations/answer-keys',
    notificationLink: 'https://upsc.gov.in/examinations/answer-keys',
    type: 'answerkey',
    isNew: false,
    status: 'active'
  }
];

let jobsData = [...fallbackJobsData];

// ==========================================================================
// Google Sheets CSV Auto-Update Helpers
// ==========================================================================
const normalizeGoogleSheetCsvUrl = (inputUrl) => {
  const url = (inputUrl || '').trim();
  if (!url) return '';
  if (url.includes('/export?format=csv') || url.includes('output=csv')) return url;
  const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    const gidMatch = url.match(/[?#&]gid=(\d+)/);
    const gidParam = gidMatch ? `&gid=${gidMatch[1]}` : '';
    return `https://docs.google.com/spreadsheets/d/${match[1]}/export?format=csv${gidParam}`;
  }
  return url;
};

const parseCSV = (csvText) => {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && next === '\n') i++;
      row.push(field.trim());
      if (row.some(cell => cell !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some(cell => cell !== '')) rows.push(row);
  }
  return rows;
};

const normalizeCsvDate = (rawVal) => {
  const val = String(rawVal || '').trim();
  if (!val || val === 'N/A') return val || 'N/A';
  if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val;
  const slashMatch = val.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slashMatch) {
    const p1 = parseInt(slashMatch[1], 10);
    const p2 = parseInt(slashMatch[2], 10);
    const yr = slashMatch[3];
    // Handle both MM/DD/YYYY (Google Sheets US default) and DD/MM/YYYY
    const month = p1 > 12 ? p2 : p1;
    const day = p1 > 12 ? p1 : p2;
    return `${yr}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }
  return val;
};

const mapCsvToJobsData = (csvText) => {
  const rows = parseCSV(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map(h => h.trim());
  return rows.slice(1).map((cols, idx) => {
    const obj = {};
    headers.forEach((key, i) => {
      obj[key] = cols[i] !== undefined ? cols[i] : '';
    });

    return {
      id: parseInt(obj.id, 10) || (idx + 1),
      title: obj.title || 'Untitled Notification',
      organization: obj.organization || 'Government of India',
      category: (obj.category || 'state').toLowerCase(),
      vacancies: parseInt(String(obj.vacancies || '0').replace(/,/g, ''), 10) || 0,
      lastDate: normalizeCsvDate(obj.lastDate) || 'N/A',
      postedDate: normalizeCsvDate(obj.postedDate) || new Date().toISOString().slice(0, 10),
      examDate: normalizeCsvDate(obj.examDate) || 'To Be Announced',
      ageLimit: obj.ageLimit || 'N/A',
      qualification: obj.qualification || 'N/A',
      fee: obj.fee || 'As per official notice',
      selectionProcess: obj.selectionProcess || 'As per official notice',
      applyLink: obj.applyLink || '#',
      notificationLink: obj.notificationLink || obj.applyLink || '#',
      type: (obj.type || 'job').toLowerCase(),
      isNew: String(obj.isNew).toLowerCase() === 'true' || obj.isNew === '1' || String(obj.isNew).toLowerCase() === 'yes',
      status: (obj.status || 'active').toLowerCase()
    };
  }).filter(item => item.title && item.title !== 'Untitled Notification');
};

const getActiveSheetUrl = () => {
  const saved = localStorage.getItem('examstack-sheet-csv-url');
  return normalizeGoogleSheetCsvUrl(saved || DEFAULT_SHEET_CSV_URL);
};

const syncFromGoogleSheet = async (customUrl = null, silent = true) => {
  const targetUrl = normalizeGoogleSheetCsvUrl(customUrl !== null ? customUrl : getActiveSheetUrl());
  if (!targetUrl) return false;

  try {
    const res = await fetch(targetUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const csvText = await res.text();
    const parsed = mapCsvToJobsData(csvText);
    if (parsed.length === 0) throw new Error('No valid job rows found in CSV');

    jobsData = parsed;
    refreshAllUI();
    if (!silent) showToast(`✅ Synced ${parsed.length} updates from Google Sheet!`);
    return true;
  } catch (err) {
    if (!silent) showToast(`❌ Sheet sync failed: ${err.message}`);
    return false;
  }
};

// ==========================================================================
// Utility Functions
// ==========================================================================
const isIsoDate = (str) => /^\d{4}-\d{2}-\d{2}$/.test(String(str || '').trim());

const parseLocalDate = (dateString) => {
  const [y, m, d] = dateString.split('-').map(Number);
  return new Date(y, m - 1, d);
};

const formatDate = (dateString) => {
  if (!dateString || dateString === 'N/A') return 'N/A';
  if (!isIsoDate(dateString)) return dateString;
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  return parseLocalDate(dateString).toLocaleDateString('en-GB', options);
};

const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const daysRemaining = (dateString) => {
  if (!isIsoDate(dateString)) return 999;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const targetDate = parseLocalDate(dateString);
  return Math.round((targetDate - today) / (1000 * 60 * 60 * 24));
};

const showToast = (message) => {
  const existing = document.querySelector('.examstack-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'examstack-toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 250);
  }, 2800);
};

const getBookmarkIcon = (isBookmarked) => {
  const fill = isBookmarked ? 'currentColor' : 'none';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-bookmark"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
};

let currentCategory = 'all';
let currentSearchQuery = '';
let bookmarkedJobs = JSON.parse(localStorage.getItem('examstack-bookmarks')) || [];

const updateSavedCountUI = () => {
  const badge = document.getElementById('saved-count');
  if (badge) badge.textContent = bookmarkedJobs.length;
};

const getPrimaryActionMeta = (type) => {
  if (type === 'result') return { text: 'Check Result', icon: '📊' };
  if (type === 'admitcard') return { text: 'Download Admit Card', icon: '🎫' };
  if (type === 'answerkey') return { text: 'View Answer Key', icon: '🔑' };
  return { text: 'Apply Online', icon: '🔗' };
};

// ==========================================================================
// Card & Section Rendering
// ==========================================================================
const matchesSearchQuery = (job, query) => {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    job.title.toLowerCase().includes(q) ||
    job.organization.toLowerCase().includes(q) ||
    job.category.toLowerCase().includes(q) ||
    (job.qualification && job.qualification.toLowerCase().includes(q))
  );
};

const renderNoResults = (container, message) => {
  container.innerHTML = `<div class="no-results"><p>${message}</p></div>`;
};

const renderGenericCards = (containerId, typeFilter, isJobSection = false) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  let filteredData;
  if (isJobSection) {
    filteredData = jobsData.filter(job => {
      if (currentCategory === 'saved') {
        return bookmarkedJobs.includes(job.id) && matchesSearchQuery(job, currentSearchQuery);
      }
      const matchType = job.type === 'job';
      const matchCategory = currentCategory === 'all' ? true : job.category === currentCategory;
      return matchType && matchCategory && matchesSearchQuery(job, currentSearchQuery);
    });
  } else {
    filteredData = jobsData.filter(job => {
      return job.type === typeFilter && matchesSearchQuery(job, currentSearchQuery);
    });
  }

  const noResultsBox = isJobSection ? document.getElementById('no-results') : null;
  if (filteredData.length === 0) {
    if (noResultsBox) {
      container.innerHTML = '';
      noResultsBox.style.display = 'block';
    } else {
      renderNoResults(container, currentSearchQuery ? `No ${typeFilter} updates matching "${currentSearchQuery}".` : 'No items found.');
    }
    return;
  }

  if (noResultsBox) noResultsBox.style.display = 'none';

  container.innerHTML = filteredData.map(job => {
    const isBookmarked = bookmarkedJobs.includes(job.id);
    const bookmarkClass = isBookmarked ? 'active' : '';
    const badgeCategory = job.category.toUpperCase();
    const days = daysRemaining(job.lastDate);
    const isClosingSoon = job.status === 'closing-soon' || (isIsoDate(job.lastDate) && days >= 0 && days <= 7);

    const newBadge = job.isNew ? `<span class="card-badge badge-new">NEW</span>` : '';
    const urgentBadge = isClosingSoon ? `<span class="card-badge badge-urgent">Closing Soon</span>` : '';
    const primaryAction = getPrimaryActionMeta(job.type);

    let daysLabel = '';
    if (isIsoDate(job.lastDate) && days >= 0 && (job.type === 'job' || job.type === 'answerkey')) {
      daysLabel = days === 0 ? `<span class="card-badge badge-urgent">Last Day!</span>` :
                  days <= 7 ? `<span class="card-badge badge-urgent">${days} days left</span>` :
                  `<span class="card-days">${days} days left</span>`;
    }

    const dateLabelTitle = job.type === 'result' ? 'Declared Date' :
                           job.type === 'admitcard' ? 'Exam / Window Till' :
                           job.type === 'answerkey' ? 'Objection / Till' : 'Last Date';

    return `
      <div class="card fade-in" data-category="${job.category}">
        <div class="card-header">
          <div class="card-badges">
            <span class="card-badge badge-${job.category}">${badgeCategory}</span>
            ${newBadge}
            ${urgentBadge}
            ${daysLabel}
          </div>
          <button class="btn-bookmark ${bookmarkClass}" data-id="${job.id}" title="Save / Bookmark">
            ${getBookmarkIcon(isBookmarked)}
          </button>
        </div>
        <h3 class="card-title">${job.title}</h3>
        <p class="card-org">${job.organization}</p>
        <div class="card-meta">
          <span>📅 ${dateLabelTitle}: <strong>${job.lastDate === 'N/A' ? formatDate(job.postedDate) : formatDate(job.lastDate)}</strong></span>
          ${job.vacancies ? `<span>👥 Vacancies: <strong>${formatNumber(job.vacancies)}</strong></span>` : ''}
          ${job.qualification && job.qualification !== 'N/A' ? `<span>🎓 ${job.qualification}</span>` : ''}
          ${job.ageLimit && job.ageLimit !== 'N/A' ? `<span>📋 Age: ${job.ageLimit}</span>` : ''}
          <span>📰 Updated: ${formatDate(job.postedDate)}</span>
        </div>
        <div class="card-actions">
          <a href="${job.applyLink}" target="_blank" rel="noopener noreferrer" class="btn-primary">${primaryAction.icon} ${primaryAction.text}</a>
          <a href="${job.notificationLink}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-download">📄 Official Notice</a>
          <button type="button" class="btn-secondary btn-details" onclick="viewJobDetails(${job.id})">📋 Details</button>
          <button type="button" class="btn-secondary btn-share" onclick="shareJob(${job.id})">📤 Share</button>
        </div>
      </div>
    `;
  }).join('');
};

const shareJob = async (jobId) => {
  const job = jobsData.find(j => j.id === jobId);
  if (!job) return;
  const pageUrl = window.location.href.split('#')[0];
  const shareText = `📢 *${job.title}*\n🏢 ${job.organization}\n📅 Last Date: ${formatDate(job.lastDate)}${job.vacancies ? `\n👥 Vacancies: ${formatNumber(job.vacancies)}` : ''}\n🔗 Apply / Check: ${job.applyLink}\n\nMore Updates on ExamStack: ${pageUrl}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: job.title, text: shareText, url: pageUrl });
      return;
    } catch (_) {
      // Fall through to WhatsApp/clipboard
    }
  }

  try {
    await navigator.clipboard.writeText(shareText);
    showToast('📋 Job details copied! Opening WhatsApp...');
  } catch (_) {
    showToast('Opening WhatsApp share...');
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
};

// Job Details Modal Popup (Sarkari Result Style with Fee & Selection Process)
const viewJobDetails = (jobId) => {
  const job = jobsData.find(j => j.id === jobId);
  if (!job) return;

  const days = daysRemaining(job.lastDate);
  const statusText = !isIsoDate(job.lastDate) ? 'Published / Active' :
                     days < 0 ? 'Window Closed' :
                     days === 0 ? '⚠️ Last Day Today!' :
                     `${days} days remaining`;

  const primaryAction = getPrimaryActionMeta(job.type);

  const modal = createModalOverlay(`
    <div class="job-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <div class="modal-header">
        <span class="card-badge badge-${job.category}">${job.category.toUpperCase()}</span>
        ${job.isNew ? '<span class="card-badge badge-new">NEW</span>' : ''}
        ${(job.status === 'closing-soon' || (isIsoDate(job.lastDate) && days >= 0 && days <= 7)) ? '<span class="card-badge badge-urgent">Closing Soon</span>' : ''}
      </div>
      <h2 class="modal-title">${job.title}</h2>
      <p class="modal-org">${job.organization}</p>

      <table class="modal-table">
        <tr><td>📅 <strong>Last Date</strong></td><td>${formatDate(job.lastDate)}</td></tr>
        <tr><td>⏰ <strong>Status</strong></td><td>${statusText}</td></tr>
        ${job.vacancies ? `<tr><td>👥 <strong>Total Vacancies</strong></td><td>${formatNumber(job.vacancies)} Posts</td></tr>` : ''}
        ${job.examDate && job.examDate !== 'N/A' ? `<tr><td>🗓️ <strong>Exam Date</strong></td><td>${formatDate(job.examDate)}</td></tr>` : ''}
        <tr><td>🎓 <strong>Qualification / Info</strong></td><td>${job.qualification}</td></tr>
        <tr><td>📋 <strong>Age Limit</strong></td><td>${job.ageLimit}</td></tr>
        ${job.fee && job.fee !== 'N/A' ? `<tr><td>💳 <strong>Application Fee</strong></td><td>${job.fee}</td></tr>` : ''}
        ${job.selectionProcess && job.selectionProcess !== 'N/A' ? `<tr><td>🏆 <strong>Selection Process</strong></td><td>${job.selectionProcess}</td></tr>` : ''}
        <tr><td>📰 <strong>Update Date</strong></td><td>${formatDate(job.postedDate)}</td></tr>
      </table>

      <h3 class="modal-section-title">📎 Important & Official Links</h3>
      <div class="modal-links">
        <a href="${job.notificationLink}" target="_blank" rel="noopener noreferrer" class="modal-link-btn btn-download">
          📄 View Official Notice / Notification Portal
        </a>
        <a href="${job.applyLink}" target="_blank" rel="noopener noreferrer" class="modal-link-btn btn-primary">
          ${primaryAction.icon} ${primaryAction.text} — Official Portal
        </a>
        <button type="button" class="modal-link-btn btn-secondary" onclick="shareJob(${job.id})">
          📲 Share on WhatsApp / Copy Link
        </button>
      </div>
    </div>
  `);
  return modal;
};

const createModalOverlay = (innerHtml) => {
  const modal = document.createElement('div');
  modal.className = 'job-modal-overlay';
  modal.innerHTML = innerHtml;
  document.body.appendChild(modal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });

  const escHandler = (e) => {
    if (e.key === 'Escape') {
      modal.remove();
      document.removeEventListener('keydown', escHandler);
    }
  };
  document.addEventListener('keydown', escHandler);
  return modal;
};

const renderJobs = () => renderGenericCards('jobs-grid', 'job', true);
const renderResults = () => renderGenericCards('results-grid', 'result');
const renderAdmitCards = () => renderGenericCards('admitcard-grid', 'admitcard');
const renderAnswerKeys = () => renderGenericCards('answerkey-grid', 'answerkey');

const updateGlobalSearchBanner = () => {
  const banner = document.getElementById('global-search-banner');
  const textEl = document.getElementById('global-search-text');
  if (!banner || !textEl) return;

  if (!currentSearchQuery) {
    banner.style.display = 'none';
    return;
  }

  const q = currentSearchQuery.toLowerCase();
  const jobMatches = jobsData.filter(j => matchesSearchQuery(j, currentSearchQuery)).length;
  const engMatches = engineeringData.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.subject.toLowerCase().includes(q) ||
    item.semesterOrExam.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q)
  ).length;
  const totalMatches = jobMatches + engMatches;
  textEl.textContent = `Showing ${totalMatches} total match(es) for "${currentSearchQuery}" across Jobs, Results, Admit Cards, Answer Keys & Engineering Stuff.`;
  banner.style.display = 'flex';
};

const renderTimeline = () => {
  const timelineContainer = document.getElementById('timeline');
  if (!timelineContainer) return;

  const timelineJobs = jobsData
    .filter(j => isIsoDate(j.lastDate) && daysRemaining(j.lastDate) >= 0)
    .sort((a, b) => parseLocalDate(a.lastDate) - parseLocalDate(b.lastDate))
    .slice(0, 6);

  if (timelineJobs.length === 0) {
    renderNoResults(timelineContainer, 'No upcoming deadlines.');
    return;
  }

  timelineContainer.innerHTML = timelineJobs.map(job => {
    const days = daysRemaining(job.lastDate);
    const daysHint = days === 0 ? 'Today!' : `${days} days left`;
    return `
      <div class="timeline-item fade-in">
        <div class="timeline-date">${formatDate(job.lastDate)} (${daysHint})</div>
        <div class="timeline-content">
          <h4>${job.title}</h4>
          <p>${job.organization}</p>
        </div>
      </div>
    `;
  }).join('');
};

const renderTickerAndNotifications = () => {
  const recentJobs = [...jobsData]
    .sort((a, b) => {
      const da = isIsoDate(a.postedDate) ? parseLocalDate(a.postedDate).getTime() : 0;
      const db = isIsoDate(b.postedDate) ? parseLocalDate(b.postedDate).getTime() : 0;
      return db - da;
    });

  const tickerContent = document.getElementById('ticker-content');
  if (tickerContent) {
    tickerContent.innerHTML = recentJobs.slice(0, 6).map(job => {
      const datePart = isIsoDate(job.lastDate) ? `Last Date: ${formatDate(job.lastDate)}` : `Updated: ${formatDate(job.postedDate)}`;
      return `<span class="ticker-item"><a href="${job.applyLink}" target="_blank" rel="noopener noreferrer">${job.title} — ${datePart}</a></span>`;
    }).join(' <span class="ticker-separator">|</span> ');
  }

  const newItems = recentJobs.filter(j => j.isNew);
  const notifBadge = document.getElementById('notification-count');
  if (notifBadge) notifBadge.textContent = newItems.length;

  const notifList = document.getElementById('notif-dropdown-list');
  if (notifList) {
    notifList.innerHTML = newItems.slice(0, 8).map(item => `
      <button type="button" class="notif-dropdown-item" data-notif-id="${item.id}">
        <span class="notif-item-title">${item.title}</span>
        <span class="notif-item-meta">${item.type.toUpperCase()} • Updated ${formatDate(item.postedDate)}</span>
      </button>
    `).join('');

    notifList.querySelectorAll('[data-notif-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-notif-id'), 10);
        document.getElementById('notification-dropdown')?.classList.remove('open');
        viewJobDetails(id);
      });
    });
  }
};

const updateDynamicStats = () => {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (statNumbers.length < 4) return;

  const activeJobs = jobsData.filter(j => j.type === 'job');
  const resultsCount = jobsData.filter(j => j.type === 'result').length;
  const admitCount = jobsData.filter(j => j.type === 'admitcard').length;
  const totalVacancies = activeJobs.reduce((sum, j) => sum + (j.vacancies || 0), 0);

  const targets = [activeJobs.length, resultsCount, admitCount, totalVacancies];
  statNumbers.forEach((el, idx) => {
    el.setAttribute('data-target', targets[idx]);
    el.textContent = formatNumber(targets[idx]);
  });
};

let currentResourceCategory = 'all';

const buildAffiliateUrl = (rawUrl) => {
  if (!AMAZON_AFFILIATE_TAG || !rawUrl.includes('amazon.in')) return rawUrl;
  const sep = rawUrl.includes('?') ? '&' : '?';
  return `${rawUrl}${sep}tag=${encodeURIComponent(AMAZON_AFFILIATE_TAG)}`;
};

const renderResources = () => {
  const grid = document.getElementById('resources-grid');
  if (!grid) return;

  const list = currentResourceCategory === 'all'
    ? recommendedResources
    : recommendedResources.filter(r => r.category === currentResourceCategory);

  grid.innerHTML = list.map(item => {
    const finalUrl = buildAffiliateUrl(item.url);
    const isExternal = finalUrl.startsWith('http');
    const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer sponsored"' : '';
    return `
      <div class="resource-card fade-in">
        <div>
          <div class="resource-top">
            <span class="resource-tag">${item.tag}</span>
            <span class="resource-price">${item.priceLabel}</span>
          </div>
          <h3 style="margin-top:0.6rem;">${item.title}</h3>
          <p style="margin-top:0.4rem;">${item.desc}</p>
        </div>
        <a href="${finalUrl}" ${targetAttr} class="btn-secondary" style="text-align:center;">${item.cta}</a>
      </div>
    `;
  }).join('');
};

const injectJobPostingSchema = () => {
  const existing = document.getElementById('examstack-job-schema');
  if (existing) existing.remove();

  const activeJobs = jobsData.filter(j => j.type === 'job').slice(0, 12);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Latest Government Job Notifications — ExamStack',
    itemListElement: activeJobs.map((job, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'JobPosting',
        title: job.title,
        description: `${job.organization} — Qualification: ${job.qualification}. Age: ${job.ageLimit}.`,
        datePosted: isIsoDate(job.postedDate) ? job.postedDate : '2026-12-01',
        validThrough: isIsoDate(job.lastDate) ? `${job.lastDate}T23:59:59+05:30` : '2026-12-31T23:59:59+05:30',
        employmentType: 'FULL_TIME',
        hiringOrganization: {
          '@type': 'Organization',
          name: job.organization,
          sameAs: job.applyLink
        },
        jobLocation: {
          '@type': 'Place',
          address: { '@type': 'PostalAddress', addressCountry: 'IN' }
        }
      }
    }))
  };

  const scriptEl = document.createElement('script');
  scriptEl.id = 'examstack-job-schema';
  scriptEl.type = 'application/ld+json';
  scriptEl.textContent = JSON.stringify(schema);
  document.head.appendChild(scriptEl);
};

const renderEngineering = () => {
  const grid = document.getElementById('engineering-grid');
  if (!grid) return;

  const q = currentSearchQuery.toLowerCase();
  const list = engineeringData.filter(item => {
    const matchBranch = currentEngBranch === 'all' || item.branch === currentEngBranch;
    const matchQ = !q ||
      item.title.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.semesterOrExam.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchBranch && matchQ;
  });

  if (list.length === 0) {
    renderNoResults(grid, currentSearchQuery ? `No engineering notes/PYQs matching "${currentSearchQuery}".` : 'No engineering notes in this category yet.');
    return;
  }

  const branchLabel = { cse: 'CSE / IT', gate: 'GATE & PSU', je: 'SSC / RRB JE', btech: 'B.Tech Notes' };

  grid.innerHTML = list.map(item => `
    <div class="eng-card fade-in">
      <div>
        <div class="eng-badges">
          <span class="eng-branch-pill">${branchLabel[item.branch] || item.branch.toUpperCase()}</span>
          <span class="eng-type-pill">${item.resourceType}</span>
          ${item.isNew ? '<span class="card-badge badge-new">NEW</span>' : ''}
        </div>
        <h3>${item.title}</h3>
        <div class="eng-meta">📘 ${item.subject} • 🎯 ${item.semesterOrExam}</div>
        <p class="eng-desc">${item.description}</p>
      </div>
      <div class="eng-actions">
        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">📄 Open ${item.resourceType}</a>
        <button type="button" class="btn-secondary btn-share" onclick="shareEngineeringItem(${item.id})">📤 Share</button>
      </div>
    </div>
  `).join('');
};

const shareEngineeringItem = async (itemId) => {
  const item = engineeringData.find(e => e.id === itemId);
  if (!item) return;
  const pageUrl = `${window.location.href.split('#')[0]}#engineering`;
  const text = `💻 *${item.title}*\n📘 ${item.subject} (${item.semesterOrExam})\n📄 Open ${item.resourceType}: ${item.link}\n\nMore Engineering Notes & PYQs on ExamStack: ${pageUrl}`;
  if (navigator.share) {
    try { await navigator.share({ title: item.title, text, url: pageUrl }); return; } catch (_) {}
  }
  try { await navigator.clipboard.writeText(text); showToast('📋 Notes link copied! Opening WhatsApp...'); } catch (_) {}
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
};

const mapCsvToEngineeringData = (csvText) => {
  const rows = parseCSV(csvText);
  if (rows.length < 2) return [];
  const headers = rows[0].map(h => h.trim());
  return rows.slice(1).map((cols, idx) => {
    const obj = {};
    headers.forEach((key, i) => { obj[key] = cols[i] !== undefined ? cols[i] : ''; });
    return {
      id: parseInt(obj.id, 10) || (idx + 1),
      title: obj.title || 'Untitled Notes',
      subject: obj.subject || 'Engineering',
      branch: (obj.branch || 'cse').toLowerCase(),
      resourceType: obj.resourceType || 'Notes',
      semesterOrExam: obj.semesterOrExam || 'B.Tech / GATE',
      description: obj.description || '',
      link: obj.link || 'https://drive.google.com/',
      isNew: String(obj.isNew).toLowerCase() === 'true' || obj.isNew === '1' || String(obj.isNew).toLowerCase() === 'yes'
    };
  }).filter(item => item.title && item.title !== 'Untitled Notes');
};

const syncEngineeringFromGoogleSheet = async (customUrl = null, silent = true) => {
  const saved = localStorage.getItem('examstack-eng-sheet-csv-url');
  const targetUrl = normalizeGoogleSheetCsvUrl(customUrl !== null ? customUrl : (saved || DEFAULT_ENG_SHEET_CSV_URL));
  if (!targetUrl) return false;

  try {
    const res = await fetch(targetUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = mapCsvToEngineeringData(await res.text());
    if (parsed.length === 0) throw new Error('No valid engineering rows found in CSV');
    engineeringData = parsed;
    renderEngineering();
    initScrollAnimations();
    if (!silent) showToast(`✅ Synced ${parsed.length} engineering items!`);
    return true;
  } catch (err) {
    if (!silent) showToast(`❌ Engineering sync failed: ${err.message}`);
    return false;
  }
};

const refreshAllUI = () => {
  updateDynamicStats();
  updateSavedCountUI();
  renderJobs();
  renderResults();
  renderAdmitCards();
  renderAnswerKeys();
  renderTimeline();
  renderTickerAndNotifications();
  renderEngineering();
  renderResources();
  injectJobPostingSchema();
  updateGlobalSearchBanner();
  initScrollAnimations();
};

// ==========================================================================
// 6 Real Working Interactive Tools
// ==========================================================================
const openToolModal = (toolKey) => {
  if (toolKey === 'age') return openAgeCalculatorTool();
  if (toolKey === 'typing') return openTypingTestTool();
  if (toolKey === 'salary') return openSalaryCalculatorTool();
  if (toolKey === 'syllabus') return openSyllabusTool();
  if (toolKey === 'resizer') return openImageTool('resizer');
  if (toolKey === 'compressor') return openImageTool('compressor');
};

const openAgeCalculatorTool = () => {
  const todayStr = new Date().toISOString().slice(0, 10);
  const modal = createModalOverlay(`
    <div class="job-modal tool-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <h2 class="modal-title">🎂 Exam Age & Eligibility Calculator</h2>
      <p class="modal-org">Calculate your exact age on any exam cutoff date (Years, Months, Days).</p>

      <div class="tool-form-grid">
        <div class="tool-field">
          <label for="age-dob">Date of Birth</label>
          <input type="date" id="age-dob" class="tool-input" value="2002-05-15">
        </div>
        <div class="tool-field">
          <label for="age-cutoff">Age As On (Cutoff Date)</label>
          <input type="date" id="age-cutoff" class="tool-input" value="${todayStr}">
        </div>
        <div class="tool-field">
          <label for="age-min">Min Required Age (Optional)</label>
          <input type="number" id="age-min" class="tool-input" value="18" min="14" max="60">
        </div>
        <div class="tool-field">
          <label for="age-max">Max Required Age (Optional)</label>
          <input type="number" id="age-max" class="tool-input" value="30" min="16" max="65">
        </div>
      </div>
      <button type="button" class="btn-primary" id="calc-age-btn">Calculate Exact Age</button>
      <div class="tool-result-box" id="age-result-box">Select your DOB and click Calculate Exact Age.</div>
    </div>
  `);

  const calcBtn = modal.querySelector('#calc-age-btn');
  const calculate = () => {
    const dobVal = modal.querySelector('#age-dob').value;
    const cutoffVal = modal.querySelector('#age-cutoff').value;
    const minAge = parseInt(modal.querySelector('#age-min').value, 10) || 0;
    const maxAge = parseInt(modal.querySelector('#age-max').value, 10) || 100;
    const out = modal.querySelector('#age-result-box');

    if (!dobVal || !cutoffVal) {
      out.innerHTML = '⚠️ Please enter both dates.';
      return;
    }

    const dob = parseLocalDate(dobVal);
    const cutoff = parseLocalDate(cutoffVal);
    if (dob > cutoff) {
      out.innerHTML = '⚠️ Date of Birth cannot be after the Cutoff Date.';
      return;
    }

    let years = cutoff.getFullYear() - dob.getFullYear();
    let months = cutoff.getMonth() - dob.getMonth();
    let days = cutoff.getDate() - dob.getDate();

    if (days < 0) {
      const prevMonth = new Date(cutoff.getFullYear(), cutoff.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }
    if (months < 0) {
      months += 12;
      years--;
    }

    const totalDays = Math.floor((cutoff - dob) / (1000 * 60 * 60 * 24));
    const exactYears = years + months / 12 + days / 365.25;
    const eligible = exactYears >= minAge && exactYears <= maxAge;

    out.innerHTML = `
      <div class="tool-result-highlight">${years} Years, ${months} Months, ${days} Days</div>
      <div>Total Days Lived: <strong>${formatNumber(totalDays)} days</strong></div>
      <div>Eligibility (${minAge}–${maxAge} yrs): <strong>${eligible ? '✅ Eligible within general limit' : '❌ Outside general age range (check category relaxation)'}</strong></div>
    `;
  };
  calcBtn.addEventListener('click', calculate);
  calculate();
};

const openTypingTestTool = () => {
  const passages = [
    'The Staff Selection Commission conducts competitive examinations across India for recruitment to various Group B and Group C posts in central government ministries and departments. Consistent speed and accuracy above ninety five percent help candidates qualify the skill test comfortably.',
    'Public sector banks and regulatory institutions such as the Reserve Bank of India play a vital role in financial inclusion and digital payment systems across urban and rural India. Aspirants preparing for banking examinations must build strong speed in comprehension and typing.'
  ];
  let currentPassage = passages[0];
  let timerId = null;
  let totalSeconds = 60;
  let secondsLeft = 60;
  let started = false;

  const modal = createModalOverlay(`
    <div class="job-modal tool-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <h2 class="modal-title">⌨️ Govt Exam Live Typing Test</h2>
      <p class="modal-org">Practice WPM & Accuracy for SSC CHSL, CGL Tier-II DEST & State Clerk exams.</p>

      <div class="typing-stats-bar">
        <div class="typing-stat-pill"><strong id="tp-time">60s</strong><span>Time Left</span></div>
        <div class="typing-stat-pill"><strong id="tp-wpm">0</strong><span>Net WPM</span></div>
        <div class="typing-stat-pill"><strong id="tp-acc">100%</strong><span>Accuracy</span></div>
      </div>

      <div class="typing-passage" id="tp-passage"></div>
      <textarea id="tp-input" class="typing-textarea" placeholder="Start typing the passage above to automatically begin the timer..."></textarea>
      <div class="tool-action-row">
        <select id="tp-duration" class="tool-select" style="max-width: 150px;">
          <option value="60">1 Minute</option>
          <option value="120">2 Minutes</option>
          <option value="300">5 Minutes</option>
        </select>
        <button type="button" class="btn-secondary" id="tp-reset">🔄 Reset / Switch Passage</button>
      </div>
    </div>
  `);

  const passageEl = modal.querySelector('#tp-passage');
  const inputEl = modal.querySelector('#tp-input');
  const timeEl = modal.querySelector('#tp-time');
  const wpmEl = modal.querySelector('#tp-wpm');
  const accEl = modal.querySelector('#tp-acc');
  const durationSelect = modal.querySelector('#tp-duration');

  const renderPassage = (typed = '') => {
    passageEl.innerHTML = currentPassage.split('').map((ch, idx) => {
      if (idx >= typed.length) return ch;
      const cls = typed[idx] === ch ? 'char-correct' : 'char-wrong';
      return `<span class="${cls}">${ch}</span>`;
    }).join('');
  };

  const updateStats = () => {
    const typed = inputEl.value;
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === currentPassage[i]) correct++;
    }
    const elapsedMin = Math.max((totalSeconds - secondsLeft) / 60, 1 / 60);
    const wpm = Math.round((correct / 5) / elapsedMin);
    const acc = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    wpmEl.textContent = wpm;
    accEl.textContent = `${acc}%`;
  };

  const resetTest = (switchPassage = false) => {
    if (timerId) clearInterval(timerId);
    timerId = null;
    started = false;
    if (switchPassage) {
      currentPassage = currentPassage === passages[0] ? passages[1] : passages[0];
    }
    totalSeconds = parseInt(durationSelect.value, 10);
    secondsLeft = totalSeconds;
    timeEl.textContent = `${secondsLeft}s`;
    wpmEl.textContent = '0';
    accEl.textContent = '100%';
    inputEl.disabled = false;
    inputEl.value = '';
    renderPassage('');
  };

  inputEl.addEventListener('input', () => {
    if (!started) {
      started = true;
      timerId = setInterval(() => {
        secondsLeft--;
        timeEl.textContent = `${secondsLeft}s`;
        updateStats();
        if (secondsLeft <= 0) {
          clearInterval(timerId);
          inputEl.disabled = true;
          showToast(`⏱️ Time up! Speed: ${wpmEl.textContent} WPM (${accEl.textContent} accuracy)`);
        }
      }, 1000);
    }
    renderPassage(inputEl.value);
    updateStats();
  });

  durationSelect.addEventListener('change', () => resetTest(false));
  modal.querySelector('#tp-reset').addEventListener('click', () => resetTest(true));
  renderPassage('');
};

const openSalaryCalculatorTool = () => {
  const payLevels = [
    { label: 'Level 1 (Group D / MTS) — Rs. 18,000', basic: 18000, ta: 1350 },
    { label: 'Level 2 (LDC / Constable) — Rs. 19,900', basic: 19900, ta: 1350 },
    { label: 'Level 4 (PA / SA / Junior Asst) — Rs. 25,500', basic: 25500, ta: 3600 },
    { label: 'Level 6 (Sub-Inspector / JE / ASO) — Rs. 35,400', basic: 35400, ta: 3600 },
    { label: 'Level 7 (SSC CGL Inspector / ASO) — Rs. 44,900', basic: 44900, ta: 3600 },
    { label: 'Level 10 (UPSC IAS / Group A) — Rs. 56,100', basic: 56100, ta: 7200 }
  ];

  const modal = createModalOverlay(`
    <div class="job-modal tool-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <h2 class="modal-title">💰 7th Pay Commission Salary Calculator</h2>
      <p class="modal-org">Estimate Gross & Net In-Hand Salary with DA, HRA, TA, and 10% NPS.</p>

      <div class="tool-form-grid">
        <div class="tool-field full">
          <label for="sal-level">Select Pay Level</label>
          <select id="sal-level" class="tool-select">
            ${payLevels.map((l, i) => `<option value="${i}" ${i === 4 ? 'selected' : ''}>${l.label}</option>`).join('')}
          </select>
        </div>
        <div class="tool-field">
          <label for="sal-basic">Basic Pay (Rs.)</label>
          <input type="number" id="sal-basic" class="tool-input" value="44900">
        </div>
        <div class="tool-field">
          <label for="sal-da">DA Rate (%)</label>
          <input type="number" id="sal-da" class="tool-input" value="53">
        </div>
        <div class="tool-field">
          <label for="sal-hra">City Class (HRA)</label>
          <select id="sal-hra" class="tool-select">
            <option value="30">Class X Metro (30%)</option>
            <option value="20" selected>Class Y City (20%)</option>
            <option value="10">Class Z Town (10%)</option>
          </select>
        </div>
        <div class="tool-field">
          <label for="sal-ta">Transport Allowance (Rs.)</label>
          <input type="number" id="sal-ta" class="tool-input" value="3600">
        </div>
      </div>

      <div class="tool-result-box" id="sal-result"></div>
    </div>
  `);

  const levelSel = modal.querySelector('#sal-level');
  const basicInput = modal.querySelector('#sal-basic');
  const daInput = modal.querySelector('#sal-da');
  const hraSel = modal.querySelector('#sal-hra');
  const taInput = modal.querySelector('#sal-ta');
  const resultBox = modal.querySelector('#sal-result');

  const compute = () => {
    const basic = parseFloat(basicInput.value) || 0;
    const daPct = parseFloat(daInput.value) || 0;
    const hraPct = parseFloat(hraSel.value) || 0;
    const ta = parseFloat(taInput.value) || 0;

    const da = Math.round(basic * (daPct / 100));
    const hra = Math.round(basic * (hraPct / 100));
    const daOnTa = Math.round(ta * (daPct / 100));
    const gross = basic + da + hra + ta + daOnTa;
    const nps = Math.round((basic + da) * 0.10);
    const cgegis = 250;
    const net = Math.max(0, gross - nps - cgegis);

    resultBox.innerHTML = `
      <div class="tool-result-highlight">Estimated In-Hand: Rs. ${formatNumber(net)} / month</div>
      <div>Basic Pay: <strong>Rs. ${formatNumber(basic)}</strong> + DA (${daPct}%): <strong>Rs. ${formatNumber(da)}</strong> + HRA (${hraPct}%): <strong>Rs. ${formatNumber(hra)}</strong> + TA+DA: <strong>Rs. ${formatNumber(ta + daOnTa)}</strong></div>
      <div>Gross Salary: <strong>Rs. ${formatNumber(gross)}</strong> | Deductions (10% NPS + CGHS/CGEGIS): <strong>-Rs. ${formatNumber(nps + cgegis)}</strong></div>
    `;
  };

  levelSel.addEventListener('change', () => {
    const p = payLevels[parseInt(levelSel.value, 10)];
    basicInput.value = p.basic;
    taInput.value = p.ta;
    compute();
  });
  [basicInput, daInput, hraSel, taInput].forEach(el => el.addEventListener('input', compute));
  compute();
};

const openSyllabusTool = () => {
  const data = {
    ssc: {
      title: 'SSC CGL & CHSL Pattern',
      html: `
        <p><strong>Tier-I (Qualifying CBT, 60 Mins):</strong> Reasoning (25Q / 50M), General Awareness (25Q / 50M), Quant (25Q / 50M), English (25Q / 50M). Negative Marking: 0.50 marks.</p>
        <p style="margin-top:0.5rem;"><strong>Tier-II (Merit):</strong> Paper-I Session 1 (Maths 30Q + Reasoning 30Q + English 45Q + GA 25Q, 3 Marks/Q, -1 Negative) + Computer Knowledge (20Q) + Data Entry Speed Test (DEST).</p>
      `
    },
    bank: {
      title: 'IBPS / SBI PO & Clerk Pattern',
      html: `
        <p><strong>Prelims (1 Hour, 100 Marks):</strong> English Language (30Q), Quantitative Aptitude (35Q), Reasoning Ability (35Q). Sectional timing: 20 mins each. Negative: 0.25.</p>
        <p style="margin-top:0.5rem;"><strong>Mains:</strong> Reasoning & Computer, Data Analysis & Interpretation, General/Banking Awareness, English + Descriptive Letter/Essay (for PO), followed by Interview (PO only).</p>
      `
    },
    railway: {
      title: 'RRB NTPC, ALP & Group D Pattern',
      html: `
        <p><strong>CBT-1 (90 Mins, 100 Marks):</strong> Mathematics (30Q), General Intelligence & Reasoning (30Q), General Awareness & Science (40Q). Negative: 1/3rd mark.</p>
        <p style="margin-top:0.5rem;"><strong>Next Stages:</strong> CBT-2 (120Q) + Typing / CBAT (ALP) or PET Physical Test (Group D) -> Document Verification & Medical.</p>
      `
    },
    upsc: {
      title: 'UPSC CSE, NDA & CDS Pattern',
      html: `
        <p><strong>UPSC CSE:</strong> Prelims (GS Paper-I 200M + CSAT 200M qualifying 33%) -> Mains (9 Papers: Essay, GS I-IV, 2 Optional Papers + 2 Language) -> Personality Test (275M).</p>
        <p style="margin-top:0.5rem;"><strong>NDA / CDS:</strong> NDA (Maths 300M + GAT 600M + SSB 900M). CDS (English + GK + Elementary Maths for IMA/INA/AFA; English + GK for OTA + SSB Interview).</p>
      `
    }
  };

  const modal = createModalOverlay(`
    <div class="job-modal tool-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <h2 class="modal-title">📐 Exam Syllabus & Pattern Guide</h2>
      <p class="modal-org">Quick reference for major central government exam schemes.</p>
      <div class="syllabus-tabs">
        <button type="button" class="syllabus-tab-btn active" data-syl="ssc">SSC CGL/CHSL</button>
        <button type="button" class="syllabus-tab-btn" data-syl="bank">Banking (IBPS/SBI)</button>
        <button type="button" class="syllabus-tab-btn" data-syl="railway">Railway (RRB)</button>
        <button type="button" class="syllabus-tab-btn" data-syl="upsc">UPSC / Defence</button>
      </div>
      <div class="tool-result-box" id="syl-content"></div>
    </div>
  `);

  const contentEl = modal.querySelector('#syl-content');
  const setTab = (key) => {
    modal.querySelectorAll('.syllabus-tab-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-syl') === key));
    contentEl.innerHTML = `<div class="tool-result-highlight">${data[key].title}</div>${data[key].html}`;
  };

  modal.querySelectorAll('.syllabus-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setTab(btn.getAttribute('data-syl')));
  });
  setTab('ssc');
};

const openImageTool = (mode) => {
  const isResizer = mode === 'resizer';
  const modal = createModalOverlay(`
    <div class="job-modal tool-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <h2 class="modal-title">${isResizer ? '📷 Photo & Signature Resizer' : '📄 Document & Image Compressor'}</h2>
      <p class="modal-org">100% browser-based — your files never leave your device.</p>

      <div class="tool-form-grid">
        <div class="tool-field full">
          <label for="img-file">Choose Image (JPG / PNG / WebP)</label>
          <input type="file" id="img-file" class="tool-input" accept="image/*">
        </div>
        <div class="tool-field">
          <label for="img-preset">Preset / Target</label>
          <select id="img-preset" class="tool-select">
            ${isResizer ? `
              <option value="200x230|45">SSC/UPSC Photo (200×230 px, &lt;45 KB)</option>
              <option value="140x60|18">Signature (140×60 px, &lt;18 KB)</option>
              <option value="413x531|80">Passport HD (413×531 px, &lt;80 KB)</option>
            ` : `
              <option value="1200x1600|95">Certificate (&lt;95 KB)</option>
              <option value="1400x1900|190">Marksheet / ID (&lt;190 KB)</option>
              <option value="1000x1400|48">Strict Upload (&lt;48 KB)</option>
            `}
          </select>
        </div>
        <div class="tool-field">
          <label for="img-target-kb">Max Target Size (KB)</label>
          <input type="number" id="img-target-kb" class="tool-input" value="${isResizer ? 45 : 95}" min="5" max="1000">
        </div>
      </div>

      <button type="button" class="btn-primary" id="img-process-btn">Process & Compress</button>
      <div class="tool-result-box" id="img-result">Select an image file above to resize or compress it.</div>
    </div>
  `);

  const fileInput = modal.querySelector('#img-file');
  const presetSel = modal.querySelector('#img-preset');
  const targetKbInput = modal.querySelector('#img-target-kb');
  const outBox = modal.querySelector('#img-result');

  presetSel.addEventListener('change', () => {
    const [, kb] = presetSel.value.split('|');
    targetKbInput.value = kb;
  });

  modal.querySelector('#img-process-btn').addEventListener('click', () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) {
      outBox.innerHTML = '⚠️ Please choose an image file first.';
      return;
    }

    const [dims] = presetSel.value.split('|');
    const [maxW, maxH] = dims.split('x').map(Number);
    const maxBytes = (parseInt(targetKbInput.value, 10) || 50) * 1024;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = maxW;
        let h = maxH;
        if (!isResizer) {
          const scale = Math.min(1, maxW / img.width, maxH / img.height);
          w = Math.round(img.width * scale);
          h = Math.round(img.height * scale);
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        let quality = 0.92;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        const calcBytes = (u) => Math.round((u.length - 'data:image/jpeg;base64,'.length) * 3 / 4);

        while (calcBytes(dataUrl) > maxBytes && quality > 0.15) {
          quality -= 0.07;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        const finalKb = (calcBytes(dataUrl) / 1024).toFixed(1);
        const origKb = (file.size / 1024).toFixed(1);

        outBox.innerHTML = `
          <div class="tool-result-highlight">Ready! ${origKb} KB → ${finalKb} KB (${w}×${h} px)</div>
          <div class="image-preview-box">
            <img src="${dataUrl}" alt="Processed preview">
            <a href="${dataUrl}" download="examstack_${mode}_${w}x${h}.jpg" class="btn-primary">⬇ Download Compressed JPG</a>
          </div>
        `;
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
};

// ==========================================================================
// Policy Modals & Google Sheet Sync Setup Modal
// ==========================================================================
const openPolicyModal = (policyKey) => {
  const contentMap = {
    about: {
      title: 'ℹ️ About ExamStack',
      body: `<p><strong>ExamStack</strong> is a modern, fast, aspirant-first portal tracking Central and State Government job notifications, exam results, admit cards, and answer keys across SSC, Banking, Railways, Defence, Teaching, and State PSCs.</p><p style="margin-top:0.75rem;">Contact us at <strong>contact@examstack.com</strong> for corrections, feedback, or official partnerships.</p>`
    },
    privacy: {
      title: '🔒 Privacy Policy — ExamStack',
      body: `<p>ExamStack respects your privacy. We do not collect personal identity documents or sensitive login credentials. Bookmarks, theme preferences, and optional Google Sheet configuration are stored strictly locally in your browser's <code>localStorage</code>.</p><p style="margin-top:0.75rem;">When advertising partners (such as Google AdSense) or affiliate links (such as Amazon Associates) are active, third-party cookies may be used according to their respective privacy policies. External application links redirect directly to official Government of India portals.</p>`
    },
    terms: {
      title: '📜 Terms of Service — ExamStack',
      body: `<p>ExamStack aggregates public recruitment alerts, exam calendars, admit card notices, and study tools for informational convenience. Applicants must always verify final eligibility, dates, and fees on the respective official government advertisement before applying.</p>`
    },
    disclaimer: {
      title: '⚠️ Disclaimer — ExamStack',
      body: `<p><strong>ExamStack is NOT an official government website</strong> and is not affiliated with UPSC, SSC, IBPS, RRB, or any State Government commission. All trademarks, logos, and official PDF portals belong to their respective government authorities. Affiliate book/test links may earn a small commission at zero extra cost to users.</p>`
    }
  };
  const info = contentMap[policyKey];
  if (!info) return;

  createModalOverlay(`
    <div class="job-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <h2 class="modal-title">${info.title}</h2>
      <div class="tool-result-box">${info.body}</div>
    </div>
  `);
};

const openAdvertiseModal = () => {
  createModalOverlay(`
    <div class="job-modal tool-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <h2 class="modal-title">📢 Monetization & Sponsorship Setup — ExamStack</h2>
      <p class="modal-org">4 ways ExamStack generates income while staying fast & helpful for aspirants:</p>
      <div class="tool-result-box">
        <p><strong>1. Affiliate Books & Test Series (Active Today):</strong> Join <em>Amazon Associates</em> (affiliate-program.amazon.in) and set your Store ID in <code>AMAZON_AFFILIATE_TAG</code> inside <code>script.js</code>. Every book click automatically carries your tracking tag.</p>
        <p style="margin-top:0.65rem;"><strong>2. Google AdSense (Custom Domain):</strong> Connect a custom domain (e.g., <code>examstack.in</code>) to your GitHub Pages repo, submit <code>sitemap.xml</code> in Google Search Console, and paste your AdSense script inside <code>index.html</code> (<code>ADSENSE</code> comment) &amp; the two banner slots.</p>
        <p style="margin-top:0.65rem;"><strong>3. Direct Coaching Sponsors:</strong> Local institutes, YouTube channels, or ed-tech brands can sponsor the top/bottom banners via <strong>contact@examstack.com</strong>.</p>
        <p style="margin-top:0.65rem;"><strong>4. Digital Notes / Mock Packs:</strong> Add a Razorpay Payment Link in the Recommended Resources cards to sell PDF study notes directly via UPI.</p>
      </div>
    </div>
  `);
};

const downloadCsvRows = (headers, rows, filename) => {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.join(',')];
  rows.forEach(row => {
    lines.push(headers.map(h => esc(row[h])).join(','));
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`📥 Downloaded ${filename}!`);
};

const openSheetSyncModal = () => {
  const currentUrl = localStorage.getItem('examstack-sheet-csv-url') || DEFAULT_SHEET_CSV_URL || '';
  const currentEngUrl = localStorage.getItem('examstack-eng-sheet-csv-url') || DEFAULT_ENG_SHEET_CSV_URL || '';
  const modal = createModalOverlay(`
    <div class="job-modal tool-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <h2 class="modal-title">📊 Google Sheets Live Auto-Update</h2>
      <p class="modal-org">Update Govt Jobs &amp; Engineering Notes/PYQs in Google Sheets — zero code editing needed!</p>

      <ol class="sync-steps-list">
        <li>Download the template CSV below and import it into <strong>Google Sheets</strong> (File → Import).</li>
        <li>In Google Sheets, click <strong>File → Share → Publish to web</strong> → Choose <strong>Comma-separated values (.csv)</strong> → Click <strong>Publish</strong> and copy the link.</li>
        <li>Paste that Google Sheet link below to test immediately (or set <code>DEFAULT_SHEET_CSV_URL</code> / <code>DEFAULT_ENG_SHEET_CSV_URL</code> in <code>script.js</code> for all visitors).</li>
      </ol>

      <div class="tool-field full">
        <label for="sheet-url-input">1. Jobs / Results / Admit Cards Sheet CSV URL</label>
        <input type="url" id="sheet-url-input" class="tool-input" placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv" value="${currentUrl}">
      </div>

      <div class="tool-action-row" style="margin-bottom:1.15rem;">
        <button type="button" class="btn-primary" id="save-sync-btn">🔄 Sync Jobs Sheet</button>
        <button type="button" class="btn-secondary" id="download-csv-btn">📥 Jobs CSV Template</button>
        <button type="button" class="btn-secondary" id="reset-sync-btn">↩ Reset Jobs</button>
      </div>

      <div class="tool-field full">
        <label for="eng-sheet-url-input">2. Engineering Stuff (Notes &amp; PYQs) Sheet CSV URL</label>
        <input type="url" id="eng-sheet-url-input" class="tool-input" placeholder="https://docs.google.com/spreadsheets/d/.../pub?gid=...&single=true&output=csv" value="${currentEngUrl}">
      </div>

      <div class="tool-action-row">
        <button type="button" class="btn-primary" id="save-eng-sync-btn">🔄 Sync Engineering Sheet</button>
        <button type="button" class="btn-secondary" id="download-eng-csv-btn">📥 Engineering CSV Template</button>
      </div>
    </div>
  `);

  modal.querySelector('#download-csv-btn').addEventListener('click', () => {
    downloadCsvRows(
      ['id','title','organization','category','vacancies','lastDate','postedDate','examDate','ageLimit','qualification','fee','selectionProcess','applyLink','notificationLink','type','isNew','status'],
      jobsData,
      'examstack_jobs_template.csv'
    );
  });

  modal.querySelector('#download-eng-csv-btn').addEventListener('click', () => {
    downloadCsvRows(
      ['id','title','subject','branch','resourceType','semesterOrExam','description','link','isNew'],
      engineeringData,
      'examstack_engineering_template.csv'
    );
  });

  modal.querySelector('#save-sync-btn').addEventListener('click', async () => {
    const raw = modal.querySelector('#sheet-url-input').value.trim();
    if (!raw) { showToast('⚠️ Please paste a Jobs Google Sheet CSV URL first.'); return; }
    const normalized = normalizeGoogleSheetCsvUrl(raw);
    localStorage.setItem('examstack-sheet-csv-url', normalized);
    const ok = await syncFromGoogleSheet(normalized, false);
    if (ok) modal.remove();
  });

  modal.querySelector('#save-eng-sync-btn').addEventListener('click', async () => {
    const raw = modal.querySelector('#eng-sheet-url-input').value.trim();
    if (!raw) { showToast('⚠️ Please paste an Engineering Sheet CSV URL first.'); return; }
    const normalized = normalizeGoogleSheetCsvUrl(raw);
    localStorage.setItem('examstack-eng-sheet-csv-url', normalized);
    const ok = await syncEngineeringFromGoogleSheet(normalized, false);
    if (ok) modal.remove();
  });

  modal.querySelector('#reset-sync-btn').addEventListener('click', () => {
    localStorage.removeItem('examstack-sheet-csv-url');
    jobsData = [...fallbackJobsData];
    refreshAllUI();
    showToast('↩ Reverted Jobs to built-in December 2026 data.');
    modal.remove();
  });
};

// ==========================================================================
// Initialization & Event Listeners
// ==========================================================================
document.addEventListener('DOMContentLoaded', async () => {
  const savedTheme = localStorage.getItem('examstack-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  refreshAllUI();
  setupEventListeners();
  initCounterAnimations();

  // Attempt live Google Sheet sync if configured
  await Promise.all([
    syncFromGoogleSheet(null, true),
    syncEngineeringFromGoogleSheet(null, true)
  ]);
});

const applyCategorySelection = (category) => {
  document.querySelectorAll('.category-tab').forEach(t => {
    t.classList.toggle('active', t.getAttribute('data-category') === category);
  });
  currentCategory = category;
  renderJobs();
  initScrollAnimations();
};

const applySearchQuery = (query, scrollToJobs = false) => {
  currentSearchQuery = query.trim();
  const headerSearch = document.getElementById('search-input');
  const heroSearch = document.getElementById('hero-search-input');
  if (headerSearch && headerSearch.value !== query) headerSearch.value = query;
  if (heroSearch && heroSearch.value !== query) heroSearch.value = query;

  renderJobs();
  renderResults();
  renderAdmitCards();
  renderAnswerKeys();
  renderEngineering();
  updateGlobalSearchBanner();
  initScrollAnimations();

  if (scrollToJobs) {
    document.getElementById('latest-jobs')?.scrollIntoView({ behavior: 'smooth' });
  }
};

const setupEventListeners = () => {
  document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      applyCategorySelection(e.currentTarget.getAttribute('data-category'));
    });
  });

  document.querySelectorAll('[data-footer-category]').forEach(link => {
    link.addEventListener('click', (e) => {
      applyCategorySelection(e.currentTarget.getAttribute('data-footer-category'));
    });
  });

  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const heroSearchInput = document.getElementById('hero-search-input');
  const heroSearchBtn = document.getElementById('hero-search-btn');
  const clearSearchBtn = document.getElementById('clear-search-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => applySearchQuery(e.target.value, false));
    searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') applySearchQuery(e.target.value, true); });
  }
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => applySearchQuery(searchInput.value, true));
  }
  if (heroSearchInput) {
    heroSearchInput.addEventListener('input', (e) => applySearchQuery(e.target.value, false));
    heroSearchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') applySearchQuery(e.target.value, true); });
  }
  if (heroSearchBtn && heroSearchInput) {
    heroSearchBtn.addEventListener('click', () => applySearchQuery(heroSearchInput.value, true));
  }
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => applySearchQuery('', false));
  }

  // Notification Bell Dropdown
  const notifBell = document.getElementById('notification-bell');
  const notifDropdown = document.getElementById('notification-dropdown');
  const notifCloseBtn = document.getElementById('notif-close-btn');
  if (notifBell && notifDropdown) {
    notifBell.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDropdown.classList.toggle('open');
    });
    if (notifCloseBtn) {
      notifCloseBtn.addEventListener('click', () => notifDropdown.classList.remove('open'));
    }
    document.addEventListener('click', (e) => {
      if (!notifDropdown.contains(e.target) && !notifBell.contains(e.target)) {
        notifDropdown.classList.remove('open');
      }
    });
  }

  // Useful Tools Launchers
  document.querySelectorAll('.tool-launch-btn').forEach(btn => {
    btn.addEventListener('click', () => openToolModal(btn.getAttribute('data-tool')));
  });

  // Footer Share, Policy & Sheet Sync Triggers
  document.getElementById('share-site-btn')?.addEventListener('click', async () => {
    const url = window.location.href.split('#')[0];
    const msg = `🔍 Check out ExamStack for Latest Govt Jobs, Results, Admit Cards & Free Exam Tools: ${url}`;
    if (navigator.share) {
      try { await navigator.share({ title: 'ExamStack', text: msg, url }); return; } catch (_) {}
    }
    try { await navigator.clipboard.writeText(url); showToast('📋 ExamStack link copied! Share with friends.'); } catch (_) {}
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });

  document.querySelectorAll('[data-policy]').forEach(btn => {
    btn.addEventListener('click', () => openPolicyModal(btn.getAttribute('data-policy')));
  });

  document.querySelectorAll('.eng-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      document.querySelectorAll('.eng-tab').forEach(t => t.classList.remove('active'));
      e.currentTarget.classList.add('active');
      currentEngBranch = e.currentTarget.getAttribute('data-eng-branch');
      renderEngineering();
      initScrollAnimations();
    });
  });

  document.querySelectorAll('.resource-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      document.querySelectorAll('.resource-tab').forEach(t => t.classList.remove('active'));
      e.currentTarget.classList.add('active');
      currentResourceCategory = e.currentTarget.getAttribute('data-resource-cat');
      renderResources();
      initScrollAnimations();
    });
  });

  document.querySelectorAll('.open-advertise-btn, #open-advertise-footer-btn').forEach(btn => {
    btn.addEventListener('click', openAdvertiseModal);
  });

  document.getElementById('open-sheet-sync-btn')?.addEventListener('click', openSheetSyncModal);

  // Dark/Light Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('examstack-theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  // Bookmarks
  document.body.addEventListener('click', (e) => {
    const bookmarkBtn = e.target.closest('.btn-bookmark');
    if (bookmarkBtn) {
      const jobId = parseInt(bookmarkBtn.getAttribute('data-id'), 10);
      const index = bookmarkedJobs.indexOf(jobId);
      if (index === -1) {
        bookmarkedJobs.push(jobId);
        bookmarkBtn.classList.add('active');
        bookmarkBtn.innerHTML = getBookmarkIcon(true);
        showToast('⭐ Saved to your bookmarks!');
      } else {
        bookmarkedJobs.splice(index, 1);
        bookmarkBtn.classList.remove('active');
        bookmarkBtn.innerHTML = getBookmarkIcon(false);
        showToast('Removed from Saved Jobs.');
      }
      localStorage.setItem('examstack-bookmarks', JSON.stringify(bookmarkedJobs));
      updateSavedCountUI();
      if (currentCategory === 'saved') {
        renderJobs();
        initScrollAnimations();
      }
    }
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle('active');
      mobileMenuBtn.classList.toggle('active');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
      });
    });
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
      }
    });
  }

  // Back to Top
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      backToTopBtn.classList.toggle('visible', window.scrollY > 300);
    });
    backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
};

const updateThemeIcon = (theme) => {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  if (theme === 'dark') {
    themeToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  } else {
    themeToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
  }
};

const initCounterAnimations = () => {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetElement = entry.target;
        const targetValue = parseInt(targetElement.getAttribute('data-target'), 10);
        animateValue(targetElement, 0, targetValue, 1200);
        obs.unobserve(targetElement);
      }
    });
  }, { threshold: 0.1 });

  counters.forEach(counter => observer.observe(counter));
};

const animateValue = (obj, start, end, duration) => {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easeProgress = progress * (2 - progress);
    obj.innerHTML = formatNumber(Math.floor(easeProgress * (end - start) + start));
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      obj.innerHTML = formatNumber(end);
    }
  };
  window.requestAnimationFrame(step);
};

const initScrollAnimations = () => {
  const fadeElements = document.querySelectorAll('.fade-in:not(.visible)');
  if (fadeElements.length === 0) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 80px 0px' });

  fadeElements.forEach(el => observer.observe(el));
};
