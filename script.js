/**
 * ExamStack - Government Job Notification Portal
 * Main JavaScript File (Updated December 2026)
 */

// 1. Verified Current Cycle Data (December 2026)
// applyLink = Official apply/portal page | notificationLink = Official notification/notice board
const jobsData = [
  // ========== ACTIVE JOBS (DEC 2026) ==========
  {
    id: 1,
    title: 'RBI Grade A Officers 2026 (Advt. RBISB/BA/03/2026-27)',
    organization: 'Reserve Bank of India (RBI)',
    category: 'bank',
    vacancies: 40,
    lastDate: '2026-12-24',
    postedDate: '2026-12-04',
    ageLimit: '21-28 years (as on Dec 1, 2026)',
    qualification: 'Graduation with 55% marks (45% for SC/ST/PwBD)',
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
    ageLimit: '16.5-19.5 years',
    qualification: '12th Pass / Appearing (PCM for Air Force & Navy)',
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
    ageLimit: '19-25 years (varies by academy)',
    qualification: 'Graduation (Engineering for INA; Physics/Maths for AFA)',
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
    ageLimit: '21-28 years (relaxation as per rules)',
    qualification: 'Graduation in any discipline',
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
    ageLimit: '18-33 years (Constable), 21-35 years (PSI)',
    qualification: '12th Pass (Constable) / Graduation (PSI)',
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
    ageLimit: '15-24 years',
    qualification: '10th Pass (50% marks) + ITI in relevant trade',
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
    ageLimit: '18-27 years (MTS), up to 30 years (JE)',
    qualification: '10th Pass (MTS) / Engineering Diploma or Degree (JE)',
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
    ageLimit: '21-30 years',
    qualification: 'Graduation / Post Graduation / CA / MBA (varies by post)',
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
    ageLimit: 'Up to 27 years',
    qualification: 'B.E. / B.Tech / Engineering Diploma',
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
    ageLimit: '21-37 years (relaxation for reserved categories)',
    qualification: 'Graduation from recognized university',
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
    ageLimit: '18-28 years (varies by post)',
    qualification: '12th Pass from recognized board',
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
    ageLimit: 'No upper age limit',
    qualification: 'Graduation + B.Ed / D.El.Ed (BTC)',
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
    ageLimit: '18-35 years (varies by post)',
    qualification: 'Graduation / B.Sc Nursing / 12th (varies by post)',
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
    ageLimit: '18-23 years (varies by trade)',
    qualification: '10th / 12th / ITI / Diploma (varies by trade)',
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
    ageLimit: '18-25 years',
    qualification: 'Diploma / Degree in Engineering',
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
    ageLimit: '22-35 years',
    qualification: 'LL.B. (Bachelor of Laws)',
    applyLink: 'https://uppsc.up.nic.in/',
    notificationLink: 'https://uppsc.up.nic.in/',
    type: 'job',
    isNew: false,
    status: 'active'
  },

  // ========== LATEST RESULTS (NOV–DEC 2026) ==========
  {
    id: 17,
    title: 'IBPS PO 2026 Mains Result & Scorecard (CRP PO/MT-XVI)',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    category: 'bank',
    vacancies: 7365,
    lastDate: 'N/A',
    postedDate: '2026-11-20',
    ageLimit: '20-30 years',
    qualification: 'Graduation in any discipline',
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
    ageLimit: '21-32 years',
    qualification: '2,526 Candidates Qualified for Interview',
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
    ageLimit: '18-30 years',
    qualification: '10th Pass + ITI / Diploma in Engineering',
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
    ageLimit: '18-36 years',
    qualification: '10th Pass / ITI',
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
    ageLimit: '20-28 years',
    qualification: 'Graduation in any discipline',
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
    ageLimit: '18-32 years (varies by post)',
    qualification: 'Graduation in any discipline',
    applyLink: 'https://ssc.gov.in/login',
    notificationLink: 'https://ssc.gov.in/',
    type: 'result',
    isNew: true,
    status: 'active'
  },

  // ========== ADMIT CARDS (DEC 2026) ==========
  {
    id: 23,
    title: 'IBPS RRB XV Office Assistant Prelims Admit Card 2026',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    category: 'bank',
    vacancies: 0,
    lastDate: '2026-12-13',
    postedDate: '2026-11-28',
    ageLimit: '18-28 years',
    qualification: 'Exam Dates: Dec 6, 12 & 13, 2026',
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
    ageLimit: '18-27 years',
    qualification: 'CBT Exam: Dec 3 to Dec 31, 2026',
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
    ageLimit: '20-30 years',
    qualification: 'Interviews Starting Dec 8, 2026',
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
    ageLimit: 'No upper age limit',
    qualification: 'Exam Dates: Dec 12 & 13, 2026 (22nd Edition)',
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
    ageLimit: '21-40 years',
    qualification: 'Prelims Exam Scheduled: Dec 6, 2026',
    applyLink: 'https://uppsc.up.nic.in/',
    notificationLink: 'https://rpsc.rajasthan.gov.in/',
    type: 'admitcard',
    isNew: true,
    status: 'closing-soon'
  },

  // ========== ANSWER KEYS (NOV–DEC 2026) ==========
  {
    id: 28,
    title: 'SSC CPO Paper 2 Provisional Answer Key 2026',
    organization: 'Staff Selection Commission (SSC)',
    category: 'ssc',
    vacancies: 0,
    lastDate: '2026-12-07',
    postedDate: '2026-12-04',
    ageLimit: '20-25 years',
    qualification: 'Objection Window Open till Dec 7, 2026 (6 PM)',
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
    ageLimit: '18-27 years',
    qualification: 'Download Marks & Response Sheet till Dec 16, 2026',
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
    ageLimit: '18-32 years',
    qualification: 'Graduation in any discipline',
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
    ageLimit: 'N/A',
    qualification: 'Official Answer Keys & Candidate Response Keys',
    applyLink: 'https://upsc.gov.in/examinations/answer-keys',
    notificationLink: 'https://upsc.gov.in/examinations/answer-keys',
    type: 'answerkey',
    isNew: false,
    status: 'active'
  }
];

// Utility Functions
const parseLocalDate = (dateString) => {
  const [y, m, d] = dateString.split('-').map(Number);
  return new Date(y, m - 1, d);
};

const formatDate = (dateString) => {
  if (!dateString || dateString === 'N/A') return 'N/A';
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  return parseLocalDate(dateString).toLocaleDateString('en-GB', options);
};

const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const daysRemaining = (dateString) => {
  if (!dateString || dateString === 'N/A') return 999;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const targetDate = parseLocalDate(dateString);
  const diffTime = targetDate - today;
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
};

const getBookmarkIcon = (isBookmarked) => {
  if (isBookmarked) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-bookmark"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-bookmark"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
};

let currentCategory = 'all';
let currentSearchQuery = '';
let bookmarkedJobs = JSON.parse(localStorage.getItem('examstack-bookmarks')) || [];

const getPrimaryActionMeta = (type) => {
  if (type === 'result') return { text: 'Check Result', icon: '📊' };
  if (type === 'admitcard') return { text: 'Download Admit Card', icon: '🎫' };
  if (type === 'answerkey') return { text: 'View Answer Key', icon: '🔑' };
  return { text: 'Apply Online', icon: '🔗' };
};

// Render Helper Functions
const renderNoResults = (container, message) => {
  container.innerHTML = `<div class="no-results"><p>${message}</p></div>`;
};

const renderGenericCards = (containerId, typeFilter, isJobSection = false) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  let filteredData;
  if (isJobSection) {
    filteredData = jobsData.filter(job => {
      const matchType = job.type === 'job';
      const matchCategory = currentCategory === 'all' ? true : job.category === currentCategory;
      const q = currentSearchQuery.toLowerCase();
      const matchSearch = q === '' ? true : (
        job.title.toLowerCase().includes(q) ||
        job.organization.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q)
      );
      return matchType && matchCategory && matchSearch;
    });
  } else {
    filteredData = jobsData.filter(job => job.type === typeFilter);
  }

  const noResultsBox = isJobSection ? document.getElementById('no-results') : null;
  if (filteredData.length === 0) {
    if (noResultsBox) {
      container.innerHTML = '';
      noResultsBox.style.display = 'block';
    } else {
      renderNoResults(container, 'No items found matching your criteria.');
    }
    return;
  }

  if (noResultsBox) noResultsBox.style.display = 'none';

  container.innerHTML = filteredData.map(job => {
    const isBookmarked = bookmarkedJobs.includes(job.id);
    const bookmarkClass = isBookmarked ? 'active' : '';
    const badgeCategory = job.category.toUpperCase();
    const days = daysRemaining(job.lastDate);
    const isClosingSoon = job.status === 'closing-soon' || (job.lastDate !== 'N/A' && days >= 0 && days <= 7);

    const newBadge = job.isNew ? `<span class="card-badge badge-new">NEW</span>` : '';
    const urgentBadge = isClosingSoon ? `<span class="card-badge badge-urgent">Closing Soon</span>` : '';
    const primaryAction = getPrimaryActionMeta(typeFilter);

    let daysLabel = '';
    if (job.lastDate !== 'N/A' && days >= 0 && (job.type === 'job' || job.type === 'answerkey')) {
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
          <button class="btn-bookmark ${bookmarkClass}" data-id="${job.id}" title="Bookmark">
            ${getBookmarkIcon(isBookmarked)}
          </button>
        </div>
        <h3 class="card-title">${job.title}</h3>
        <p class="card-org">${job.organization}</p>
        <div class="card-meta">
          <span>📅 ${dateLabelTitle}: <strong>${job.lastDate === 'N/A' ? formatDate(job.postedDate) : formatDate(job.lastDate)}</strong></span>
          ${job.vacancies ? `<span>👥 Vacancies: <strong>${formatNumber(job.vacancies)}</strong></span>` : ''}
          ${job.qualification !== 'N/A' ? `<span>🎓 ${job.qualification}</span>` : ''}
          ${job.ageLimit !== 'N/A' ? `<span>📋 Age: ${job.ageLimit}</span>` : ''}
          <span>📰 Updated: ${formatDate(job.postedDate)}</span>
        </div>
        <div class="card-actions">
          <a href="${job.applyLink}" target="_blank" rel="noopener noreferrer" class="btn-primary">${primaryAction.icon} ${primaryAction.text}</a>
          <a href="${job.notificationLink}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-download">📄 Official Notice</a>
          <button class="btn-secondary btn-details" onclick="viewJobDetails(${job.id})">📋 View Details</button>
        </div>
      </div>
    `;
  }).join('');
};

// Job Details Modal Popup
const viewJobDetails = (jobId) => {
  const job = jobsData.find(j => j.id === jobId);
  if (!job) return;

  const days = daysRemaining(job.lastDate);
  const statusText = job.lastDate === 'N/A' ? 'Published / Active' :
                     days < 0 ? 'Window Closed' :
                     days === 0 ? '⚠️ Last Day Today!' :
                     `${days} days remaining`;

  const primaryAction = getPrimaryActionMeta(job.type);

  const modal = document.createElement('div');
  modal.className = 'job-modal-overlay';
  modal.innerHTML = `
    <div class="job-modal">
      <button class="modal-close" onclick="this.closest('.job-modal-overlay').remove()">&times;</button>
      <div class="modal-header">
        <span class="card-badge badge-${job.category}">${job.category.toUpperCase()}</span>
        ${job.isNew ? '<span class="card-badge badge-new">NEW</span>' : ''}
        ${(job.status === 'closing-soon' || (job.lastDate !== 'N/A' && days >= 0 && days <= 7)) ? '<span class="card-badge badge-urgent">Closing Soon</span>' : ''}
      </div>
      <h2 class="modal-title">${job.title}</h2>
      <p class="modal-org">${job.organization}</p>

      <table class="modal-table">
        <tr><td>📅 <strong>Last Date</strong></td><td>${formatDate(job.lastDate)}</td></tr>
        <tr><td>⏰ <strong>Status</strong></td><td>${statusText}</td></tr>
        ${job.vacancies ? `<tr><td>👥 <strong>Total Vacancies</strong></td><td>${formatNumber(job.vacancies)} Posts</td></tr>` : ''}
        <tr><td>🎓 <strong>Qualification / Info</strong></td><td>${job.qualification}</td></tr>
        <tr><td>📋 <strong>Age Limit</strong></td><td>${job.ageLimit}</td></tr>
        <tr><td>📰 <strong>Update Date</strong></td><td>${formatDate(job.postedDate)}</td></tr>
        <tr><td>📌 <strong>Category</strong></td><td>${job.category.toUpperCase()}</td></tr>
      </table>

      <h3 class="modal-section-title">📎 Official Links</h3>
      <div class="modal-links">
        <a href="${job.notificationLink}" target="_blank" rel="noopener noreferrer" class="modal-link-btn btn-download">
          📄 View Official Notice / Notification Portal
        </a>
        <a href="${job.applyLink}" target="_blank" rel="noopener noreferrer" class="modal-link-btn btn-primary">
          ${primaryAction.icon} ${primaryAction.text} — Official Portal
        </a>
      </div>
    </div>
  `;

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
};

// Rendering Functions
const renderJobs = () => renderGenericCards('jobs-grid', 'job', true);
const renderResults = () => renderGenericCards('results-grid', 'result');
const renderAdmitCards = () => renderGenericCards('admitcard-grid', 'admitcard');
const renderAnswerKeys = () => renderGenericCards('answerkey-grid', 'answerkey');

const renderTimeline = () => {
  const timelineContainer = document.getElementById('timeline');
  if (!timelineContainer) return;

  const timelineJobs = jobsData
    .filter(j => j.lastDate !== 'N/A' && daysRemaining(j.lastDate) >= 0)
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

// Notification Ticker & Badge
const renderTicker = () => {
  const tickerContent = document.getElementById('ticker-content');
  if (!tickerContent) return;

  const recentJobs = [...jobsData]
    .sort((a, b) => parseLocalDate(b.postedDate) - parseLocalDate(a.postedDate))
    .slice(0, 6);

  tickerContent.innerHTML = recentJobs.map(job => {
    const datePart = job.lastDate !== 'N/A' ? `Last Date: ${formatDate(job.lastDate)}` : `Updated: ${formatDate(job.postedDate)}`;
    return `<span class="ticker-item"><a href="${job.applyLink}" target="_blank" rel="noopener noreferrer">${job.title} — ${datePart}</a></span>`;
  }).join(' <span class="ticker-separator">|</span> ');

  const notifBadge = document.getElementById('notification-count');
  if (notifBadge) {
    const newCount = jobsData.filter(j => j.isNew).length;
    notifBadge.textContent = newCount;
  }
};

// Sync Hero Stat Targets Dynamically from jobsData
const updateDynamicStats = () => {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (statNumbers.length < 4) return;

  const activeJobs = jobsData.filter(j => j.type === 'job');
  const resultsCount = jobsData.filter(j => j.type === 'result').length;
  const admitCount = jobsData.filter(j => j.type === 'admitcard').length;
  const totalVacancies = activeJobs.reduce((sum, j) => sum + (j.vacancies || 0), 0);

  statNumbers[0].setAttribute('data-target', activeJobs.length);
  statNumbers[1].setAttribute('data-target', resultsCount);
  statNumbers[2].setAttribute('data-target', admitCount);
  statNumbers[3].setAttribute('data-target', totalVacancies);
};

// DOM Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('examstack-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  updateDynamicStats();
  renderJobs();
  renderResults();
  renderAdmitCards();
  renderAnswerKeys();
  renderTimeline();
  renderTicker();

  setupEventListeners();
  initCounterAnimations();
  initScrollAnimations();
});

const applyCategorySelection = (category) => {
  const categoryTabs = document.querySelectorAll('.category-tab');
  categoryTabs.forEach(t => {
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
  initScrollAnimations();

  if (scrollToJobs) {
    const jobsSection = document.getElementById('latest-jobs');
    if (jobsSection) jobsSection.scrollIntoView({ behavior: 'smooth' });
  }
};

// Setup Event Listeners
const setupEventListeners = () => {
  const categoryTabs = document.querySelectorAll('.category-tab');
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      applyCategorySelection(e.currentTarget.getAttribute('data-category'));
    });
  });

  // Footer category shortcuts
  document.querySelectorAll('[data-footer-category]').forEach(link => {
    link.addEventListener('click', (e) => {
      const cat = e.currentTarget.getAttribute('data-footer-category');
      applyCategorySelection(cat);
    });
  });

  // Header & Hero Search
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const heroSearchInput = document.getElementById('hero-search-input');
  const heroSearchBtn = document.getElementById('hero-search-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => applySearchQuery(e.target.value, false));
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') applySearchQuery(e.target.value, true);
    });
  }
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => applySearchQuery(searchInput.value, true));
  }
  if (heroSearchInput) {
    heroSearchInput.addEventListener('input', (e) => applySearchQuery(e.target.value, false));
    heroSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') applySearchQuery(e.target.value, true);
    });
  }
  if (heroSearchBtn && heroSearchInput) {
    heroSearchBtn.addEventListener('click', () => applySearchQuery(heroSearchInput.value, true));
  }

  // Notification Bell scroll to Latest Jobs
  const notifBell = document.querySelector('.notification-bell');
  if (notifBell) {
    notifBell.addEventListener('click', () => {
      const jobsSection = document.getElementById('latest-jobs');
      if (jobsSection) jobsSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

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

  // Bookmark/Save using event delegation
  document.body.addEventListener('click', (e) => {
    const bookmarkBtn = e.target.closest('.btn-bookmark');
    if (bookmarkBtn) {
      const jobId = parseInt(bookmarkBtn.getAttribute('data-id'), 10);
      const index = bookmarkedJobs.indexOf(jobId);
      if (index === -1) {
        bookmarkedJobs.push(jobId);
        bookmarkBtn.classList.add('active');
        bookmarkBtn.innerHTML = getBookmarkIcon(true);
      } else {
        bookmarkedJobs.splice(index, 1);
        bookmarkBtn.classList.remove('active');
        bookmarkBtn.innerHTML = getBookmarkIcon(false);
      }
      localStorage.setItem('examstack-bookmarks', JSON.stringify(bookmarkedJobs));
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
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth Scroll for anchor links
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

// Animated Counters
const initCounterAnimations = () => {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetElement = entry.target;
        const targetValue = parseInt(targetElement.getAttribute('data-target'), 10);
        animateValue(targetElement, 0, targetValue, 1500);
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
    const currentValue = Math.floor(easeProgress * (end - start) + start);
    obj.innerHTML = formatNumber(currentValue);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      obj.innerHTML = formatNumber(end);
    }
  };
  window.requestAnimationFrame(step);
};

// Scroll Animations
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
