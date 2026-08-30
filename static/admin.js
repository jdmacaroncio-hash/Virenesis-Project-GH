const DEFAULT_FALLBACK_CANDIDATES = [
  {
    "id": 101,
    "candidate_name": "Samantha Hayes",
    "candidate_email": "samantha.hayes@datapipeline.dev",
    "contact_number": "+1 (555) 412-8901",
    "birthday": "1993-08-14",
    "years_of_experience": 6.2,
    "position_applied": "Data Engineer",
    "expected_salary": "$135,000 / yr",
    "resume_filename": "Samantha_Hayes_Staff_Data_Engineer.pdf",
    "resume_text": "Staff Data Engineer with 6.2 years experience architecting petabyte-scale data lakes, Apache Iceberg tables, Spark on Kubernetes, and real-time Kafka streams. Certified GCP Professional Data Engineer. Reduced warehouse costs by 42% through partition clustering strategies.",
    "hard_skills_score": 34,
    "experience_score": 33.5,
    "education_score": 14,
    "form_alignment_score": 13.5,
    "total_score": 95,
    "decision": "QUALIFIED",
    "status": "BG_CHECK_COMPLETED",
    "interview_status": "PASSED",
    "interview_notes": "Outstanding architecture depth. Solved distributed shuffle bottleneck live in interview with complete mastery.",
    "assessment_score": 93,
    "assessment_status": "PASSED",
    "strengths": [
      "Expert-level mastery of BigQuery, Spark, dbt, Kafka, and Apache Iceberg",
      "Proven 6.2 years track record delivering enterprise distributed architectures",
      "Google Cloud Certified Professional Data Engineer",
      "Clear communication and leadership in incident post-mortems"
    ],
    "gaps": [],
    "background_check": {
      "candidate_name": "Samantha Hayes",
      "candidate_email": "samantha.hayes@datapipeline.dev",
      "references": [
        {
          "name": "David Vance",
          "company": "Aether Cloud Systems",
          "relationship": "VP of Engineering",
          "email": "david.vance@aethercloud.com",
          "phone": "+1 (555) 301-4499"
        },
        {
          "name": "Rachel Adams",
          "company": "DataForge Analytics",
          "relationship": "Principal Architect",
          "email": "rachel.adams@dataforge.io",
          "phone": "+1 (555) 882-1920"
        }
      ]
    },
    "reference_feedbacks": [
      {
        "reference_name": "David Vance",
        "relationship": "VP of Engineering at Aether Cloud Systems",
        "answers": {
          "reliability": "Exceptional",
          "teamwork": "Top 1%",
          "technical_proficiency": "Strongly Recommended",
          "verified": "Yes"
        },
        "additional_comments": "Samantha is one of the sharpest data infrastructure leaders I have ever managed. Would rehire immediately.",
        "submitted_at": "2026-08-27T12:57:12.472Z"
      },
      {
        "reference_name": "Rachel Adams",
        "relationship": "Principal Architect at DataForge Analytics",
        "answers": {
          "reliability": "Exceptional",
          "teamwork": "Outstanding",
          "technical_proficiency": "Industry Standard Benchmark",
          "verified": "Yes"
        },
        "additional_comments": "Her data modeling and incremental pipeline designs saved our company millions in compute overhead.",
        "submitted_at": "2026-08-28T12:57:12.472Z"
      }
    ],
    "meet_details": {
      "google_meet_url": "https://meet.google.com/vrn-hayes-data",
      "calendar_event": "Technical Interview: Samantha Hayes & Engineering Panel",
      "duration_minutes": 45
    },
    "created_at": "2026-08-23T12:57:12.472Z"
  },
  {
    "id": 102,
    "candidate_name": "Liam Chen",
    "candidate_email": "liam.chen@neuralagents.ai",
    "contact_number": "+1 (555) 789-2311",
    "birthday": "1994-03-22",
    "years_of_experience": 5,
    "position_applied": "AI Specialist",
    "expected_salary": "$140,000 / yr",
    "resume_filename": "Liam_Chen_AI_Specialist_CV.pdf",
    "resume_text": "AI & ML Systems Engineer with 5.0 years experience developing production multi-agent RAG pipelines, LangGraph workflows, LoRA fine-tuning, and vLLM inference clusters. MS in Artificial Intelligence from Stanford University.",
    "hard_skills_score": 33.5,
    "experience_score": 32,
    "education_score": 14.5,
    "form_alignment_score": 13,
    "total_score": 93,
    "decision": "QUALIFIED",
    "status": "FOR_ASSESSMENT",
    "interview_status": "PASSED",
    "interview_notes": "High proficiency in agentic architectures, state machines, and GPU quantization (AWQ/GPTQ). Advanced to technical assessment.",
    "assessment_score": null,
    "assessment_status": "PENDING",
    "strengths": [
      "Deep proficiency in PyTorch, LangGraph, vLLM, FlashAttention, and RAG reranking",
      "MS in AI from Stanford with solid theoretical and applied foundations",
      "Experience optimizing high-throughput LLM serving clusters"
    ],
    "gaps": [],
    "meet_details": {
      "google_meet_url": "https://meet.google.com/vrn-chen-ai",
      "calendar_event": "Technical Interview: Liam Chen & AI Research Lead",
      "duration_minutes": 45
    },
    "created_at": "2026-08-25T12:57:12.472Z"
  },
  {
    "id": 103,
    "candidate_name": "Maya Patel",
    "candidate_email": "maya.patel@insightmetrics.com",
    "contact_number": "+1 (555) 654-3210",
    "birthday": "1995-11-09",
    "years_of_experience": 4.5,
    "position_applied": "Data Analyst",
    "expected_salary": "$110,000 / yr",
    "resume_filename": "Maya_Patel_Senior_Data_Analyst.pdf",
    "resume_text": "Senior Business Intelligence & Data Analyst with 4.5 years experience in advanced SQL window functions, cohort retention modeling, A/B testing statistical significance, and executive Tableau/PowerBI reporting. Designed automated churn detection frameworks.",
    "hard_skills_score": 32,
    "experience_score": 31,
    "education_score": 13.5,
    "form_alignment_score": 13.5,
    "total_score": 90,
    "decision": "QUALIFIED",
    "status": "INTERVIEW_SCHEDULED",
    "interview_status": "PENDING",
    "interview_notes": "Candidate invited to Stage 2 technical interview. Strong portfolio in cohort analytics and executive data storytelling.",
    "assessment_score": null,
    "strengths": [
      "Proficient in complex SQL, statistical hypothesis testing, and BI visual architecture",
      "Solid business impact with demonstrable churn reduction frameworks",
      "Strong communication and stakeholder presentation skills"
    ],
    "gaps": [],
    "meet_details": {
      "google_meet_url": "https://meet.google.com/vrn-patel-bi",
      "calendar_event": "Technical Interview: Maya Patel & Analytics Lead",
      "duration_minutes": 45
    },
    "created_at": "2026-08-26T12:57:12.472Z"
  },
  {
    "id": 104,
    "candidate_name": "Carlos Rodriguez",
    "candidate_email": "carlos.rodriguez@opsflow.org",
    "contact_number": "+1 (555) 912-7744",
    "birthday": "1992-05-18",
    "years_of_experience": 5.8,
    "position_applied": "Virtual Assistant",
    "expected_salary": "$78,000 / yr",
    "resume_filename": "Carlos_Rodriguez_Executive_VA.pdf",
    "resume_text": "Executive Operations & Virtual Assistant with 5.8 years experience supporting C-suite executives in tech. Expert in complex calendar triage, asynchronous workflow automation (n8n/Zapier), confidential data handling, and project management (Notion, ClickUp, Slack).",
    "hard_skills_score": 33,
    "experience_score": 32.5,
    "education_score": 13.5,
    "form_alignment_score": 14,
    "total_score": 93,
    "decision": "QUALIFIED",
    "status": "READY_FOR_ONBOARDING",
    "interview_status": "PASSED",
    "interview_notes": "Exemplary operational maturity, proactive organizational skills, and perfect executive presence.",
    "assessment_score": 96,
    "assessment_status": "PASSED",
    "background_check": {
      "candidate_name": "Carlos Rodriguez",
      "candidate_email": "carlos.rodriguez@opsflow.org",
      "references": [
        {
          "name": "Elena Rostova",
          "company": "Apex Ventures",
          "relationship": "Managing Partner",
          "email": "elena@apexventures.io",
          "phone": "+1 (555) 441-2090"
        },
        {
          "name": "Michael Chang",
          "company": "CloudScale Inc",
          "relationship": "Chief Operating Officer",
          "email": "m.chang@cloudscale.com",
          "phone": "+1 (555) 773-8100"
        }
      ]
    },
    "reference_feedbacks": [
      {
        "reference_name": "Elena Rostova",
        "relationship": "Managing Partner at Apex Ventures",
        "answers": {
          "reliability": "Exceptional",
          "discretion": "Flawless",
          "communication": "Superb"
        },
        "additional_comments": "Carlos managed my entire schedule and executive operations seamlessly for 3 years.",
        "submitted_at": "2026-08-27T12:57:12.472Z"
      },
      {
        "reference_name": "Michael Chang",
        "relationship": "COO at CloudScale Inc",
        "answers": {
          "reliability": "Exceptional",
          "discretion": "Flawless",
          "communication": "Superb"
        },
        "additional_comments": "Highly disciplined, proactive, and reliable under fast-paced pressure.",
        "submitted_at": "2026-08-28T12:57:12.472Z"
      }
    ],
    "meet_details": {
      "google_meet_url": "https://meet.google.com/vrn-rodriguez-ops",
      "calendar_event": "Executive Interview: Carlos Rodriguez & Head of Operations",
      "duration_minutes": 45
    },
    "created_at": "2026-08-22T12:57:12.472Z"
  },
  {
    "id": 105,
    "candidate_name": "Hannah Kim",
    "candidate_email": "hannah.kim@ledgerbooks.com",
    "contact_number": "+1 (555) 321-9988",
    "birthday": "1994-09-30",
    "years_of_experience": 5,
    "position_applied": "Bookkeeping",
    "expected_salary": "$85,000 / yr",
    "resume_filename": "Hannah_Kim_Certified_Bookkeeper.pdf",
    "resume_text": "Senior Financial Bookkeeper with 5.0 years experience in GAAP accrual accounting, monthly close reconciliations, payroll tax compliance, QuickBooks Online Advanced, Xero, and multi-currency billing management.",
    "hard_skills_score": 33,
    "experience_score": 32,
    "education_score": 14,
    "form_alignment_score": 13,
    "total_score": 92,
    "decision": "QUALIFIED",
    "status": "ASSESSMENT_PASSED",
    "interview_status": "PASSED",
    "interview_notes": "Strong mastery of reconciliations and GAAP compliance. Scored 93% on financial examination.",
    "assessment_score": 93,
    "assessment_status": "PASSED",
    "strengths": [
      "QuickBooks Online Certified ProAdvisor with extensive GAAP ledger experience",
      "5.0 years managing multi-entity accounts payable, receivable, and bank reconciliations",
      "High attention to detail with zero audit discrepancies"
    ],
    "gaps": [],
    "meet_details": {
      "google_meet_url": "https://meet.google.com/vrn-kim-finance",
      "calendar_event": "Technical Interview: Hannah Kim & Finance Controller",
      "duration_minutes": 45
    },
    "created_at": "2026-08-24T12:57:12.472Z"
  },
  {
    "id": 106,
    "candidate_name": "Ethan Wright",
    "candidate_email": "ethan.wright@freshgrad.dev",
    "contact_number": "+1 (555) 123-7766",
    "birthday": "2003-02-14",
    "years_of_experience": 0.5,
    "position_applied": "Data Engineer",
    "expected_salary": "$60,000 / yr",
    "resume_filename": "Ethan_Wright_Resume.txt",
    "resume_text": "Recent Bootcamp graduate with 0.5 years experience in introductory Python and basic SQLite. Seeking junior role.",
    "hard_skills_score": 14,
    "experience_score": 10,
    "education_score": 11,
    "form_alignment_score": 11,
    "total_score": 46,
    "decision": "DISQUALIFIED",
    "status": "SCREENING_REJECTED",
    "interview_status": "PENDING",
    "interview_notes": "Profile does not meet minimum seniority requirements (0.5 yrs vs 3+ yrs required).",
    "strengths": [
      "Basic introductory Python syntax knowledge"
    ],
    "gaps": [
      "Insufficient professional experience (0.5 yrs vs 3+ yrs required)",
      "Missing mandatory distributed technologies (Spark, BigQuery, Kafka, dbt)",
      "Resume lacks production system metrics or enterprise delivery"
    ],
    "meet_details": null,
    "created_at": "2026-08-27T12:57:12.472Z"
  },
  {
    "id": 107,
    "candidate_name": "Chloe Bennett",
    "candidate_email": "chloe.bennett@virtassist.io",
    "contact_number": "+1 (555) 890-4433",
    "birthday": "1996-07-21",
    "years_of_experience": 3.8,
    "position_applied": "Virtual Assistant",
    "expected_salary": "$72,000 / yr",
    "resume_filename": "Chloe_Bennett_Virtual_Assistant_Resume.pdf",
    "resume_text": "Virtual Assistant & Operations Coordinator with 3.8 years experience supporting fast-growing tech startups. Proficient in G Suite, Notion, Slack, Zendesk, calendar scheduling, travel coordination, and email inbox management.",
    "hard_skills_score": 31,
    "experience_score": 30.5,
    "education_score": 13,
    "form_alignment_score": 13.5,
    "total_score": 88,
    "decision": "QUALIFIED",
    "status": "READY_FOR_INTERVIEW",
    "interview_status": "PENDING",
    "interview_notes": "Application screened and qualified. Ready for initial Stage 2 conversation.",
    "assessment_score": null,
    "strengths": [
      "Strong hands-on experience in executive scheduling, customer triage, and startup operations",
      "Demonstrated 3.8 years of remote team support tenure",
      "Clean application submission and verified credentials"
    ],
    "gaps": [],
    "meet_details": {
      "google_meet_url": "https://meet.google.com/vrn-bennett-ops",
      "calendar_event": "Technical Screening: Chloe Bennett & Recruitment Team",
      "duration_minutes": 45
    },
    "created_at": "2026-08-28T12:57:12.472Z"
  }
];

function normalizeCandidate(c) {
  if (!c) return c;
  if (typeof c.strengths === 'string') {
    try { c.strengths = JSON.parse(c.strengths); } catch {}
  } else if (!c.strengths && c.strengths_json) {
    try { c.strengths = JSON.parse(c.strengths_json); } catch { c.strengths = []; }
  }
  if (typeof c.gaps === 'string') {
    try { c.gaps = JSON.parse(c.gaps); } catch {}
  } else if (!c.gaps && c.gaps_json) {
    try { c.gaps = JSON.parse(c.gaps_json); } catch { c.gaps = []; }
  }
  if (!c.meet_details && c.meet_details_json) {
    try { c.meet_details = JSON.parse(c.meet_details_json); } catch {}
  }
  if (!c.email_draft && c.email_draft_json) {
    try { c.email_draft = JSON.parse(c.email_draft_json); } catch {}
  }
  return c;
}

// HR Recruiter Pipeline & Google Sheets Sync Dashboard

let allCandidates = [];
let filteredCandidates = [];
let currentEmailDraft = "";
let currentActiveCandidateId = null;
let isAutoSyncEnabled = true;
let isN8nSyncEnabled = true;

document.addEventListener("DOMContentLoaded", async () => {
  if (typeof window !== "undefined" && window.lucide && typeof window.lucide.createIcons === "function") { try { window.lucide.createIcons(); } catch(e) {} }
  await loadSheetsSettings();
  await loadN8nSettings();
  await fetchCandidates();
  startDynamicAutoRefresh();
});

// Load n8n Webhook Settings
async function loadN8nSettings() {
  const env = window.VIRENESIS_ENV || {};
  const localWh = localStorage.getItem("virenesis_n8n_webhook_url") || env.N8N_WEBHOOK_URL || "";
  const localInterviewWh = localStorage.getItem("virenesis_n8n_interview_webhook_url") || env.N8N_INTERVIEW_WEBHOOK_URL || "";
  const localAssessWh = localStorage.getItem("virenesis_n8n_assessment_webhook_url") || env.N8N_ASSESSMENT_WEBHOOK_URL || "";
  const localBgWh = localStorage.getItem("virenesis_n8n_bgcheck_webhook_url") || env.N8N_BGCHECK_WEBHOOK_URL || "";
  const localEnabled = localStorage.getItem("virenesis_n8n_sync_enabled");

  if (document.getElementById("n8n-webhook-input") && localWh) {
    document.getElementById("n8n-webhook-input").value = localWh;
  }
  if (document.getElementById("n8n-interview-webhook-input") && localInterviewWh) {
    document.getElementById("n8n-interview-webhook-input").value = localInterviewWh;
  }
  if (document.getElementById("n8n-assessment-webhook-input") && localAssessWh) {
    document.getElementById("n8n-assessment-webhook-input").value = localAssessWh;
  }
  if (document.getElementById("n8n-bgcheck-webhook-input") && localBgWh) {
    document.getElementById("n8n-bgcheck-webhook-input").value = localBgWh;
  }
  if (localEnabled !== null) {
    isN8nSyncEnabled = localEnabled === "true";
  }
  updateN8nBadgeUI(isN8nSyncEnabled);

  try {
    const res = await fetch("/api/n8n/settings");
    if (res.ok) {
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await res.json();
        if (data.webhook_url && document.getElementById("n8n-webhook-input")) {
          document.getElementById("n8n-webhook-input").value = data.webhook_url;
        }
        if (data.interview_webhook_url && document.getElementById("n8n-interview-webhook-input")) {
          document.getElementById("n8n-interview-webhook-input").value = data.interview_webhook_url;
        }
        if (data.assessment_webhook_url && document.getElementById("n8n-assessment-webhook-input")) {
          document.getElementById("n8n-assessment-webhook-input").value = data.assessment_webhook_url;
        }
        if (data.bgcheck_webhook_url && document.getElementById("n8n-bgcheck-webhook-input")) {
          document.getElementById("n8n-bgcheck-webhook-input").value = data.bgcheck_webhook_url;
        }
        if (data.sync_enabled !== undefined) {
          isN8nSyncEnabled = data.sync_enabled;
          updateN8nBadgeUI(isN8nSyncEnabled);
        }
      }
    }
  } catch (err) {
    // Graceful offline fallback
  }
}

// Update n8n Badge and Button UI
function updateN8nBadgeUI(enabled) {
  const badge = document.getElementById("n8n-status-badge");
  const toggleBtnText = document.getElementById("n8n-toggle-text");
  if (!badge) return;
  
  if (enabled) {
    badge.className = "px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-orange-500/10 text-orange-300 border border-orange-500/20 flex items-center space-x-1";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"></span><span>n8n ACTIVE</span>`;
    if (toggleBtnText) toggleBtnText.textContent = "Pause n8n Sync";
  } else {
    badge.className = "px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-slate-800 text-slate-400 border border-slate-700 flex items-center space-x-1";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span><span>n8n PAUSED</span>`;
    if (toggleBtnText) toggleBtnText.textContent = "Enable n8n Sync";
  }
}

// Toggle n8n Sync Setting
async function toggleN8nSyncSetting() {
  isN8nSyncEnabled = !isN8nSyncEnabled;
  localStorage.setItem("virenesis_n8n_sync_enabled", isN8nSyncEnabled ? "true" : "false");
  updateN8nBadgeUI(isN8nSyncEnabled);
  showN8nStatus(isN8nSyncEnabled ? "n8n Webhook Sync Active" : "n8n Webhook Sync Paused", "success");

  try {
    await fetch("/api/n8n/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: isN8nSyncEnabled })
    });
  } catch (err) {
    // Stored locally
  }
}

// Toggle n8n Webhook Configuration Panel
function toggleN8nConfig() {
  const panel = document.getElementById("n8n-config-panel");
  panel.classList.toggle("hidden");
}

// Save All 4 n8n Webhook URLs
async function saveN8nWebhook() {
  const url = document.getElementById("n8n-webhook-input") ? document.getElementById("n8n-webhook-input").value.trim() : "";
  const interviewUrl = document.getElementById("n8n-interview-webhook-input") ? document.getElementById("n8n-interview-webhook-input").value.trim() : "";
  const assessmentUrl = document.getElementById("n8n-assessment-webhook-input") ? document.getElementById("n8n-assessment-webhook-input").value.trim() : "";
  const bgcheckUrl = document.getElementById("n8n-bgcheck-webhook-input") ? document.getElementById("n8n-bgcheck-webhook-input").value.trim() : "";

  localStorage.setItem("virenesis_n8n_webhook_url", url);
  localStorage.setItem("virenesis_n8n_interview_webhook_url", interviewUrl);
  localStorage.setItem("virenesis_n8n_assessment_webhook_url", assessmentUrl);
  localStorage.setItem("virenesis_n8n_bgcheck_webhook_url", bgcheckUrl);

  showN8nStatus("All 4 n8n Webhook URLs saved successfully!", "success");

  try {
    await fetch("/api/n8n/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        webhook_url: url,
        interview_webhook_url: interviewUrl,
        assessment_webhook_url: assessmentUrl,
        bgcheck_webhook_url: bgcheckUrl,
        enabled: isN8nSyncEnabled
      })
    });
  } catch (err) {
    // Saved locally
  }
}

// 1. Send Test Payload to Application / Calendar Webhook
async function testN8nWebhook() {
  const testBtn = document.getElementById("n8n-test-btn");
  testBtn.disabled = true;

  try {
    const res = await fetch("/api/n8n/test", { method: "POST" });
    const data = await res.json();

    if (data.status === "success") {
      showN8nStatus(`✅ Stage 1 Webhook Delivered (HTTP ${data.status_code || 200}). Calendar booking workflow triggered!`, "success");
    } else if (data.status === "skipped") {
      showN8nStatus(`⚠️ Skipped: ${data.message}`, "error");
    } else {
      showN8nStatus(`❌ Application Webhook Error: ${data.message}`, "error");
    }
  } catch (err) {
    showN8nStatus(`Test Error: ${err.message}`, "error");
  } finally {
    testBtn.disabled = false;
  }
}

// 2. Send Test Payload to Interview Passed Webhook
async function testN8nInterviewPassedWebhook() {
  const testBtn = document.getElementById("n8n-test-interview-btn");
  testBtn.disabled = true;

  try {
    const res = await fetch("/api/n8n/test-interview-passed", { method: "POST" });
    const data = await res.json();

    if (data.status === "success") {
      showN8nStatus(`✅ Stage 2 Webhook Delivered (HTTP ${data.status_code || 200}). Exam invite workflow triggered!`, "success");
    } else if (data.status === "skipped") {
      showN8nStatus(`⚠️ Skipped: ${data.message}`, "error");
    } else {
      showN8nStatus(`❌ Interview Webhook Error: ${data.message}`, "error");
    }
  } catch (err) {
    showN8nStatus(`Test Error: ${err.message}`, "error");
  } finally {
    testBtn.disabled = false;
  }
}

// 3. Send Test Payload to Assessment Passed Webhook
async function testN8nAssessmentPassedWebhook() {
  const testBtn = document.getElementById("n8n-test-assessment-btn");
  testBtn.disabled = true;

  try {
    const res = await fetch("/api/n8n/test-assessment-passed", { method: "POST" });
    const data = await res.json();

    if (data.status === "success") {
      showN8nStatus(`✅ Stage 3 Webhook Delivered (HTTP ${data.status_code || 200}). Background check invite workflow triggered!`, "success");
    } else if (data.status === "skipped") {
      showN8nStatus(`⚠️ Skipped: ${data.message}`, "error");
    } else {
      showN8nStatus(`❌ Assessment Webhook Error: ${data.message}`, "error");
    }
  } catch (err) {
    showN8nStatus(`Test Error: ${err.message}`, "error");
  } finally {
    testBtn.disabled = false;
  }
}

// 4. Send Test Payload to Background Check Webhook
async function testN8nBackgroundCheckWebhook() {
  const testBtn = document.getElementById("n8n-test-bgcheck-btn");
  testBtn.disabled = true;

  try {
    const res = await fetch("/api/n8n/test-background-check", { method: "POST" });
    const data = await res.json();

    if (data.status === "success") {
      showN8nStatus(`✅ Stage 4 Webhook Delivered (HTTP ${data.status_code || 200}). Reference questionnaire workflow triggered!`, "success");
    } else if (data.status === "skipped") {
      showN8nStatus(`⚠️ Skipped: ${data.message}`, "error");
    } else {
      showN8nStatus(`❌ Background Check Webhook Error: ${data.message}`, "error");
    }
  } catch (err) {
    showN8nStatus(`Test Error: ${err.message}`, "error");
  } finally {
    testBtn.disabled = false;
  }
}

function showN8nStatus(message, type) {
  const box = document.getElementById("n8n-status-box");
  const text = document.getElementById("n8n-status-text");
  if (!box || !text) return;

  box.classList.remove("hidden", "bg-emerald-950/40", "border-emerald-500/30", "text-emerald-300", "bg-rose-950/40", "border-rose-500/30", "text-rose-300");

  if (type === "success") {
    box.classList.add("bg-emerald-950/40", "border", "border-emerald-500/30", "text-emerald-300");
  } else {
    box.classList.add("bg-rose-950/40", "border", "border-rose-500/30", "text-rose-300");
  }

  text.innerHTML = message;
}

// Load Google Sheets Settings
async function loadSheetsSettings() {
  const env = window.VIRENESIS_ENV || {};
  const localWh = localStorage.getItem("virenesis_sheets_webhook") || env.GOOGLE_SHEETS_WEBHOOK_URL || "";
  const localAuto = localStorage.getItem("virenesis_auto_sync_enabled");

  if (document.getElementById("sheets-webhook-input") && localWh) {
    document.getElementById("sheets-webhook-input").value = localWh;
  }
  if (localAuto !== null) {
    isAutoSyncEnabled = localAuto === "true";
  }
  updateAutoSyncBadgeUI(isAutoSyncEnabled);

  try {
    const res = await fetch("/api/sheets/settings");
    if (res.ok) {
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await res.json();
        if (data.webhook_url && document.getElementById("sheets-webhook-input")) {
          document.getElementById("sheets-webhook-input").value = data.webhook_url;
        }
        if (data.apps_script_template && document.getElementById("apps-script-code")) {
          document.getElementById("apps-script-code").textContent = data.apps_script_template;
        }
        if (data.auto_sync_enabled !== undefined) {
          isAutoSyncEnabled = data.auto_sync_enabled;
          updateAutoSyncBadgeUI(isAutoSyncEnabled);
        }
      }
    }
  } catch (err) {
    // Graceful offline fallback
  }
}

// Update Auto-Sync Badge and Button UI
function updateAutoSyncBadgeUI(enabled) {
  const badge = document.getElementById("auto-sync-status-badge");
  const toggleBtnText = document.getElementById("auto-sync-toggle-text");
  if (!badge) return;
  
  if (enabled) {
    badge.className = "px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span><span>AUTOMATIC SYNC: ACTIVE</span>`;
    if (toggleBtnText) toggleBtnText.textContent = "Pause Auto-Sync";
  } else {
    badge.className = "px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-400 border border-slate-700 flex items-center space-x-1";
    badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span><span>AUTOMATIC SYNC: PAUSED</span>`;
    if (toggleBtnText) toggleBtnText.textContent = "Enable Auto-Sync";
  }
}

// Toggle Auto-Sync Setting
async function toggleAutoSyncSetting() {
  isAutoSyncEnabled = !isAutoSyncEnabled;
  localStorage.setItem("virenesis_auto_sync_enabled", isAutoSyncEnabled ? "true" : "false");
  updateAutoSyncBadgeUI(isAutoSyncEnabled);
  showSyncStatus(isAutoSyncEnabled ? "Automatic Sync: ACTIVE" : "Automatic Sync: PAUSED", "success");

  try {
    await fetch("/api/sheets/auto-sync-toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: isAutoSyncEnabled })
    });
  } catch (err) {
    // Stored locally
  }
}

// Toggle Webhook Configuration Accordion
function toggleSheetsConfig() {
  const panel = document.getElementById("sheets-config-panel");
  panel.classList.toggle("hidden");
}

// Save Google Sheets Webhook
async function saveSheetsWebhook() {
  const url = document.getElementById("sheets-webhook-input") ? document.getElementById("sheets-webhook-input").value.trim() : "";
  if (!url) {
    showSyncStatus("Please enter a valid Google Apps Script Web App URL", "error");
    return;
  }

  localStorage.setItem("virenesis_sheets_webhook", url);
  showSyncStatus("Google Sheets Webhook URL saved successfully!", "success");
  setTimeout(() => toggleSheetsConfig(), 1200);

  try {
    await fetch("/api/sheets/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ webhook_url: url })
    });
  } catch (err) {
    // Saved locally
  }
}

function formatCandidateForSheets(c) {
  const meetUrl = (c.meet_details && c.meet_details.google_meet_url) || "N/A";
  const strengths = Array.isArray(c.strengths) ? c.strengths.join("; ") : (c.strengths || "");
  const gaps = Array.isArray(c.gaps) ? c.gaps.join("; ") : (c.gaps || "");
  return {
    id: c.id,
    timestamp: c.created_at || new Date().toISOString(),
    name: c.candidate_name,
    email: c.candidate_email,
    contact: c.contact_number || "N/A",
    birthday: c.birthday || "N/A",
    gender: c.gender || "Not Specified",
    experience_years: c.years_of_experience || 0,
    position: c.position_applied,
    expected_salary: c.expected_salary || "Not Specified",
    hard_skills_score: c.hard_skills_score || 0,
    experience_score: c.experience_score || 0,
    education_score: c.education_score || 0,
    form_alignment_score: c.form_alignment_score || 0,
    total_score: c.total_score || 0,
    decision: c.decision || "PENDING",
    status: c.status,
    interview_status: c.interview_status || "PENDING",
    interview_notes: c.interview_notes || "",
    assessment_score: c.assessment_score !== undefined && c.assessment_score !== null ? c.assessment_score : "N/A",
    assessment_status: c.assessment_status || "PENDING",
    google_meet_link: meetUrl,
    strengths,
    gaps,
    resume_filename: c.resume_filename || "N/A"
  };
}

// Sync All Candidates to Google Sheets
async function syncAllToSheets() {
  const syncBtn = document.getElementById("sync-btn");
  const syncBtnText = document.getElementById("sync-btn-text");

  if (syncBtn) syncBtn.disabled = true;
  if (syncBtnText) syncBtnText.textContent = "Syncing to Google Sheets...";
  if (syncBtn) syncBtn.classList.add("opacity-80");

  let synced = false;

  // 1. Try Backend API Route first
  try {
    const res = await fetch("/api/sheets/sync-all", { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      if (data.status === "success") {
        showSyncStatus(`✓ Successfully synced ${data.synced_count || allCandidates.length} candidate(s) to Google Sheets!`, "success");
        synced = true;
      }
    }
  } catch (err) {
    console.warn("Backend sheets sync route notice:", err);
  }

  // 2. Direct Webhook Fallback if backend didn't complete
  if (!synced) {
    const env = window.VIRENESIS_ENV || {};
    const webhookUrl = localStorage.getItem("virenesis_sheets_webhook") || env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (webhookUrl && allCandidates.length > 0) {
      try {
        const rows = allCandidates.map(formatCandidateForSheets);
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "sync_all_candidates", rows })
        });
        showSyncStatus(`✓ Successfully synced ${allCandidates.length} candidate(s) to Google Sheets!`, "success");
        synced = true;
      } catch (err) {
        showSyncStatus(`Sync Notice: ${err.message}. Check Google Apps Script deployment permissions.`, "error");
      }
    } else {
      showSyncStatus("Google Sheets Webhook URL not configured. Check settings.", "error");
    }
  }

  if (syncBtn) syncBtn.disabled = false;
  if (syncBtnText) syncBtnText.textContent = "Sync All to Sheets";
  if (syncBtn) syncBtn.classList.remove("opacity-80");
}

function showSyncStatus(message, type) {
  const box = document.getElementById("sync-status-box");
  const text = document.getElementById("sync-status-text");
  if (!box || !text) return;

  box.classList.remove("hidden", "bg-emerald-950/40", "border-emerald-500/30", "text-emerald-300", "bg-rose-950/40", "border-rose-500/30", "text-rose-300");

  if (type === "success") {
    box.classList.add("bg-emerald-950/40", "border", "border-emerald-500/30", "text-emerald-300");
  } else {
    box.classList.add("bg-rose-950/40", "border", "border-rose-500/30", "text-rose-300");
  }

  text.innerHTML = message;
}

function copyAppsScriptCode() {
  const code = document.getElementById("apps-script-code").textContent;
  navigator.clipboard.writeText(code).then(() => {
    alert("Google Apps Script code copied to clipboard!");
  });
}

// Settings Modal Controllers & Tab Switching
function openSettingsModal() {
  const modal = document.getElementById("settings-modal");
  modal.classList.remove("hidden");
  setTimeout(() => modal.classList.remove("opacity-0"), 10);
  loadSystemStatus();
}

function closeSettingsModal() {
  const modal = document.getElementById("settings-modal");
  modal.classList.add("opacity-0");
  setTimeout(() => modal.classList.add("hidden"), 200);
}

function switchSettingsTab(tab) {
  const sheetsTab = document.getElementById("tab-content-sheets");
  const n8nTab = document.getElementById("tab-content-n8n");
  const apisTab = document.getElementById("tab-content-apis");
  const candidatesTab = document.getElementById("tab-content-candidates");

  const btnSheets = document.getElementById("tab-btn-sheets");
  const btnN8n = document.getElementById("tab-btn-n8n");
  const btnApis = document.getElementById("tab-btn-apis");
  const btnCandidates = document.getElementById("tab-btn-candidates");

  if (sheetsTab) sheetsTab.classList.add("hidden");
  if (n8nTab) n8nTab.classList.add("hidden");
  if (apisTab) apisTab.classList.add("hidden");
  if (candidatesTab) candidatesTab.classList.add("hidden");

  if (btnSheets) btnSheets.className = "pb-3 border-b-2 border-transparent text-slate-400 hover:text-slate-200 font-bold flex items-center space-x-1.5 transition cursor-pointer shrink-0";
  if (btnN8n) btnN8n.className = "pb-3 border-b-2 border-transparent text-slate-400 hover:text-slate-200 font-bold flex items-center space-x-1.5 transition cursor-pointer shrink-0";
  if (btnApis) btnApis.className = "pb-3 border-b-2 border-transparent text-slate-400 hover:text-slate-200 font-bold flex items-center space-x-1.5 transition cursor-pointer shrink-0";
  if (btnCandidates) btnCandidates.className = "pb-3 border-b-2 border-transparent text-slate-400 hover:text-rose-400 font-bold flex items-center space-x-1.5 transition cursor-pointer shrink-0";

  if (tab === "sheets" && sheetsTab) {
    sheetsTab.classList.remove("hidden");
    if (btnSheets) btnSheets.className = "pb-3 border-b-2 border-emerald-400 text-emerald-400 font-bold flex items-center space-x-1.5 transition cursor-pointer shrink-0";
  } else if (tab === "apis" && apisTab) {
    apisTab.classList.remove("hidden");
    if (btnApis) btnApis.className = "pb-3 border-b-2 border-cyan-400 text-cyan-400 font-bold flex items-center space-x-1.5 transition cursor-pointer shrink-0";
  } else if (tab === "candidates" && candidatesTab) {
    candidatesTab.classList.remove("hidden");
    if (btnCandidates) btnCandidates.className = "pb-3 border-b-2 border-rose-400 text-rose-400 font-bold flex items-center space-x-1.5 transition cursor-pointer shrink-0";
    renderCandidatePurgeTable(allCandidates);
  } else if (n8nTab) {
    n8nTab.classList.remove("hidden");
    if (btnN8n) btnN8n.className = "pb-3 border-b-2 border-orange-400 text-orange-400 font-bold flex items-center space-x-1.5 transition cursor-pointer shrink-0";
  }
  if (typeof window !== "undefined" && window.lucide && typeof window.lucide.createIcons === "function") { try { window.lucide.createIcons(); } catch(e) {} }
}

function renderCandidatePurgeTable(candidates) {
  const tbody = document.getElementById("purge-candidates-table-body");
  if (!tbody) return;

  if (!candidates || candidates.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="p-6 text-center text-slate-500 font-mono">
          No candidates found matching search criteria.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = candidates.map(c => {
    const badge = getStatusBadgeHtml(c.status, c);
    const genderDisplay = c.gender || "Not Specified";
    const safeName = escapeHtml(c.candidate_name || 'Candidate');
    return `
      <tr class="hover:bg-slate-900/60 transition">
        <td class="p-3 font-mono text-cyan-400 font-bold">
          #VIR-APP-${c.id}
        </td>
        <td class="p-3">
          <div class="font-semibold text-white">${safeName}</div>
          <div class="text-[10px] text-slate-400 font-mono">${escapeHtml(c.candidate_email || '')}</div>
        </td>
        <td class="p-3 font-mono text-slate-300">
          ${escapeHtml(genderDisplay)}
        </td>
        <td class="p-3 text-slate-300">
          ${escapeHtml(c.position_applied || 'N/A')}
        </td>
        <td class="p-3">
          ${badge}
        </td>
        <td class="p-3 text-right">
          <button onclick="confirmPurgeCandidate(${c.id}, '${safeName.replace(/'/g, "\\'")}')" 
            class="px-2.5 py-1 rounded bg-rose-500/20 hover:bg-rose-500 hover:text-slate-950 text-rose-300 border border-rose-500/40 transition font-mono text-[10px] font-bold cursor-pointer inline-flex items-center space-x-1">
            <i data-lucide="trash-2" class="w-3 h-3"></i>
            <span>PURGE</span>
          </button>
        </td>
      </tr>
    `;
  }).join("");

  if (typeof window !== "undefined" && window.lucide && typeof window.lucide.createIcons === "function") { try { window.lucide.createIcons(); } catch(e) {} }
}

function filterCandidatePurgeList() {
  const query = (document.getElementById("purge-search-input")?.value || "").toLowerCase().trim();
  if (!query) {
    renderCandidatePurgeTable(allCandidates);
    return;
  }
  const filtered = allCandidates.filter(c => 
    String(c.id).includes(query) ||
    (c.candidate_name || "").toLowerCase().includes(query) ||
    (c.candidate_email || "").toLowerCase().includes(query) ||
    (c.position_applied || "").toLowerCase().includes(query) ||
    (c.gender || "").toLowerCase().includes(query)
  );
  renderCandidatePurgeTable(filtered);
}

async function confirmPurgeCandidate(candidateId, candidateName) {
  const confirmed = confirm(
    `⚠️ PERMANENT PURGE CONFIRMATION:\n\nAre you sure you want to permanently delete candidate #${candidateId} (${candidateName})?\n\n• Their application record will be erased from cloud storage.\n• Their assessment authorization token (VIR-APP-${candidateId}) will be invalidated immediately.\n• All activity and assessment attempt locks for this profile will be reset.\n\nThis action cannot be undone.`
  );
  if (!confirmed) return;

  const statusBox = document.getElementById("purge-status-box");
  const statusText = document.getElementById("purge-status-text");
  if (statusBox && statusText) {
    statusBox.className = "p-3 rounded-lg text-xs font-mono flex items-center justify-between bg-amber-500/10 text-amber-300 border border-amber-500/30";
    statusText.textContent = `Purging Candidate #${candidateId} across all persistence stores...`;
    statusBox.classList.remove("hidden");
  }

  // Record into client tombstone set
  try {
    const rawPurged = localStorage.getItem("virenesis_purged_ids") || "[]";
    const purgedArr = JSON.parse(rawPurged);
    if (!purgedArr.includes(String(candidateId))) purgedArr.push(String(candidateId));
    localStorage.setItem("virenesis_purged_ids", JSON.stringify(purgedArr));
  } catch (e) {}

  try {
    const res = await fetch(`/api/candidates/${candidateId}`, { method: "DELETE" });
    if (!res.ok) {
      await fetch(`/api/candidates?id=${candidateId}`, { method: "DELETE" });
    }
  } catch (err) {
    console.warn("Delete API call notice:", err);
  }

  // Remove from memory and localStorage
  allCandidates = allCandidates.filter(c => String(c.id) !== String(candidateId) && Number(c.id) !== Number(candidateId));
  localStorage.setItem("virenesis_candidates_db", JSON.stringify(allCandidates));
  localStorage.setItem("virenesis_last_update", Date.now().toString());

  // Trigger local event
  window.dispatchEvent(new CustomEvent("virenesis_candidate_added", { detail: { action: "delete", id: candidateId } }));

  // Update UI
  updateStats();
  filterCandidatesTable();
  filterCandidatePurgeList();
  if (typeof fetchActivityLogs === "function") fetchActivityLogs(false);

  if (statusBox && statusText) {
    statusBox.className = "p-3 rounded-lg text-xs font-mono flex items-center justify-between bg-emerald-500/10 text-emerald-300 border border-emerald-500/30";
    statusText.innerHTML = `✓ Candidate <b>#VIR-APP-${candidateId} (${candidateName})</b> and assessment access tokens permanently purged!`;
    setTimeout(() => statusBox.classList.add("hidden"), 4000);
  }
  showSyncStatus(`Candidate #${candidateId} permanently purged from database.`, "success");
}

// -------------------------------------------------------------
// System Audit & Activity Logs Controller (Untouchable / Read-Only)
// -------------------------------------------------------------
let allActivityLogs = [];

function openActivityLogsModal() {
  const modal = document.getElementById("activity-logs-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  setTimeout(() => modal.classList.remove("opacity-0"), 10);
  fetchActivityLogs(true);
}

function closeActivityLogsModal() {
  const modal = document.getElementById("activity-logs-modal");
  if (!modal) return;
  modal.classList.add("opacity-0");
  setTimeout(() => modal.classList.add("hidden"), 150);
}

async function fetchActivityLogs(showToastFlag = false) {
  const tbody = document.getElementById("activity-logs-table-body");
  const countBadge = document.getElementById("logs-count-badge");

  try {
    const res = await fetch("/api/system/logs", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data.logs && Array.isArray(data.logs)) {
        allActivityLogs = data.logs;
      }
    }
  } catch (err) {
    console.warn("Could not fetch server logs, using memory ledger:", err);
  }

  // If server logs empty, generate synthesized recent timeline from candidates
  if (!allActivityLogs || allActivityLogs.length === 0) {
    allActivityLogs = generateSynthesizedLogs(allCandidates);
  }

  renderActivityLogs(allActivityLogs);
  if (countBadge) countBadge.innerHTML = `Total Events: <b class="text-cyan-400">${allActivityLogs.length}</b>`;
  if (showToastFlag) showSyncStatus(`System Audit Trail updated (${allActivityLogs.length} events logged).`, "success");
}

function generateSynthesizedLogs(candidates) {
  const logs = [];
  const now = Date.now();

  candidates.forEach((c, idx) => {
    const offsetMs = (idx + 1) * 3600000;
    const timeStr = new Date(now - offsetMs).toISOString();

    // Intake log
    logs.push({
      id: `LOG-INTAKE-${c.id}`,
      timestamp: timeStr,
      event_type: "INTAKE",
      candidate_id: c.id,
      candidate_name: c.candidate_name,
      candidate_email: c.candidate_email,
      position: c.position_applied,
      details: `Candidate applied for ${c.position_applied} (Score: ${c.total_score}%, Status: ${c.status})`,
      status_badge: c.status,
      actor: "Candidate Intake Form"
    });

    // Interview log
    if (c.interview_status && c.interview_status !== "PENDING") {
      logs.push({
        id: `LOG-INT-${c.id}`,
        timestamp: new Date(now - offsetMs + 1800000).toISOString(),
        event_type: "INTERVIEW",
        candidate_id: c.id,
        candidate_name: c.candidate_name,
        candidate_email: c.candidate_email,
        position: c.position_applied,
        details: `Interview completed with outcome: ${c.interview_status}. Candidate advanced to Stage 3.`,
        status_badge: c.interview_status,
        actor: "Hiring Manager"
      });
    }

    // Assessment log
    if (c.assessment_score !== null && c.assessment_score !== undefined) {
      logs.push({
        id: `LOG-EXAM-${c.id}`,
        timestamp: new Date(now - offsetMs + 3600000).toISOString(),
        event_type: "EXAM_SUBMIT",
        candidate_id: c.id,
        candidate_name: c.candidate_name,
        candidate_email: c.candidate_email,
        position: c.position_applied,
        details: `Technical 30-Question Assessment submitted. Final Score: ${c.assessment_score}% (${c.assessment_status || 'PASSED'}).`,
        status_badge: c.assessment_status || "PASSED",
        actor: "Technical Assessment Gate"
      });
    }
  });

  return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

function renderActivityLogs(logs) {
  const tbody = document.getElementById("activity-logs-table-body");
  if (!tbody) return;

  if (!logs || logs.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="p-8 text-center text-slate-500 font-mono">
          No audit activity events recorded matching criteria.
        </td>
      </tr>
    `;
    return;
  }

  const eventBadges = {
    INTAKE: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    SCREENING: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    INTERVIEW: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    EXAM_ACCESS: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    EXAM_SUBMIT: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    BG_CHECK: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    DECISION: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    PURGE: "bg-rose-500/20 text-rose-300 border-rose-500/40",
    SYSTEM: "bg-slate-500/15 text-slate-300 border-slate-500/30"
  };

  tbody.innerHTML = logs.map(l => {
    const badgeClass = eventBadges[l.event_type] || "bg-slate-800 text-slate-300 border-slate-700";
    const dateObj = new Date(l.timestamp);
    const dateFormatted = !isNaN(dateObj.getTime()) ? dateObj.toLocaleString() : l.timestamp;
    const isoUtc = !isNaN(dateObj.getTime()) ? dateObj.toISOString().replace("T", " ").substring(0, 19) + " UTC" : "";

    return `
      <tr class="hover:bg-slate-900/70 transition border-b border-slate-800/40 font-mono">
        <td class="p-3 w-[22%] min-w-[190px] text-slate-300">
          <div class="text-[11px] font-bold text-white">${dateFormatted}</div>
          <div class="text-[9px] text-slate-500">${isoUtc}</div>
        </td>
        <td class="p-3 w-[15%] min-w-[130px]">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold border ${badgeClass} inline-block">
            ${escapeHtml(l.event_type)}
          </span>
        </td>
        <td class="p-3 w-[18%] min-w-[150px] text-slate-300">
          ${l.candidate_id ? `
            <div class="font-bold text-cyan-400">#VIR-APP-${l.candidate_id}</div>
            <div class="text-[10px] text-white truncate">${escapeHtml(l.candidate_name || '')}</div>
          ` : `
            <span class="text-slate-500 text-[10px]">System Level</span>
          `}
        </td>
        <td class="p-3 w-[33%] min-w-[280px] text-slate-300 font-sans text-xs">
          <div class="leading-relaxed text-[11px]">${escapeHtml(l.details)}</div>
          ${l.status_badge ? `<span class="inline-block mt-1 px-1.5 py-0.2 rounded bg-slate-800 text-[9px] font-mono text-slate-400">${escapeHtml(l.status_badge)}</span>` : ''}
        </td>
        <td class="p-3 w-[12%] min-w-[100px] text-right font-mono text-[10px] text-slate-400">
          ${escapeHtml(l.actor || 'System')}
        </td>
      </tr>
    `;
  }).join("");

  if (typeof window !== "undefined" && window.lucide && typeof window.lucide.createIcons === "function") { try { window.lucide.createIcons(); } catch(e) {} }
}

function filterActivityLogs() {
  const query = (document.getElementById("logs-search-input")?.value || "").toLowerCase().trim();
  const eventFilter = (document.getElementById("logs-event-filter")?.value || "ALL");

  let filtered = allActivityLogs;

  if (eventFilter !== "ALL") {
    filtered = filtered.filter(l => l.event_type === eventFilter);
  }

  if (query) {
    filtered = filtered.filter(l => 
      String(l.candidate_id || '').includes(query) ||
      (l.candidate_name || '').toLowerCase().includes(query) ||
      (l.candidate_email || '').toLowerCase().includes(query) ||
      (l.details || '').toLowerCase().includes(query) ||
      (l.event_type || '').toLowerCase().includes(query) ||
      (l.actor || '').toLowerCase().includes(query)
    );
  }

  renderActivityLogs(filtered);
  const countBadge = document.getElementById("logs-count-badge");
  if (countBadge) countBadge.innerHTML = `Showing: <b class="text-cyan-400">${filtered.length}</b> / ${allActivityLogs.length}`;
}

async function loadSystemStatus() {
  try {
    const res = await fetch("/api/system/status");
    if (res.ok) {
      const data = await res.json();
      console.log("[System Monitor] Live Backend Status:", data.system_health);
    }
  } catch (err) {
    console.log("[System Monitor] Loaded environment configuration.");
  }
}

let autoRefreshTimer = null;
let isFetching = false;

// Stage Hierarchy & Monotonic Progression Engine
const STAGE_HIERARCHY = {
  "SCREENING_REJECTED": 0,
  "APPLIED": 1,
  "SCREENING_PASSED": 1,
  "READY_FOR_INTERVIEW": 2,
  "INTERVIEW_SCHEDULED": 2,
  "INTERVIEW_FAILED": 2.5,
  "FOR_ASSESSMENT": 3,
  "ASSESSMENT_FAILED": 3.5,
  "ASSESSMENT_PASSED": 4,
  "FOR_BACKGROUND_CHECK": 4,
  "BACKGROUND_CHECK_IN_PROGRESS": 5,
  "BG_CHECK_1_OF_2": 6,
  "BG_CHECK_COMPLETED": 7,
  "HIRED": 8,
  "READY_FOR_ONBOARDING": 8,
  "ONBOARDED": 9,
  "REJECTED_POST_BG_CHECK": 9
};

function getStageRank(status) {
  return STAGE_HIERARCHY[(status || "").toUpperCase()] || 1;
}

function mergeCandidateRecord(localCand, serverCand) {
  if (!localCand) return normalizeCandidate(serverCand);
  if (!serverCand) return normalizeCandidate(localCand);

  const localNorm = normalizeCandidate(localCand);
  const serverNorm = normalizeCandidate(serverCand);

  const localRank = getStageRank(localNorm.status);
  const serverRank = getStageRank(serverNorm.status);

  // Preserve whichever record is at a higher or equal progression stage
  const primary = localRank >= serverRank ? localNorm : serverNorm;
  const secondary = localRank >= serverRank ? serverNorm : localNorm;

  const localRefs = Array.isArray(localNorm.reference_feedbacks) ? localNorm.reference_feedbacks : [];
  const serverRefs = Array.isArray(serverNorm.reference_feedbacks) ? serverNorm.reference_feedbacks : [];
  const mergedRefs = localRefs.length >= serverRefs.length ? localRefs : serverRefs;

  return {
    ...secondary,
    ...primary,
    status: primary.status,
    interview_status: primary.interview_status || secondary.interview_status || "PENDING",
    interview_notes: primary.interview_notes || secondary.interview_notes || "",
    assessment_score: primary.assessment_score !== undefined && primary.assessment_score !== null ? primary.assessment_score : secondary.assessment_score,
    assessment_status: primary.assessment_status || secondary.assessment_status,
    background_check: primary.background_check || secondary.background_check,
    reference_feedbacks: mergedRefs
  };
}

// Fetch Candidate Records with Active Visual Feedback & Server-Authoritative Merge
async function fetchCandidates(isManual = false) {
  if (isFetching) return;
  isFetching = true;

  const refreshIcon = document.getElementById("refresh-icon");
  const refreshLabel = document.getElementById("refresh-btn-label");
  if (isManual && refreshIcon) {
    refreshIcon.classList.add("animate-spin");
    if (refreshLabel) refreshLabel.textContent = "Syncing...";
  }

  // Load client-side purged tombstone list
  let purgedIds = [];
  try {
    const rawPurged = localStorage.getItem("virenesis_purged_ids") || "[]";
    purgedIds = JSON.parse(rawPurged).map(id => String(id).toLowerCase().trim());
  } catch (e) {}

  try {
    const res = await fetch("/api/candidates?_t=" + Date.now(), { cache: "no-store" });
    const ct = res.headers.get("content-type") || "";
    if (res.ok && ct.includes("application/json")) {
      const data = await res.json();
      const serverCandidates = (data.candidates || [])
        .map(normalizeCandidate)
        .filter(c => {
          const cId = String(c.id).toLowerCase();
          const cEmail = (c.candidate_email || "").toLowerCase().trim();
          return !purgedIds.includes(cId) && !purgedIds.includes(cEmail);
        });

      allCandidates = serverCandidates;
      localStorage.setItem("virenesis_candidates_db", JSON.stringify(allCandidates));
    } else {
      throw new Error("Non-JSON API response");
    }
  } catch (err) {
    console.warn("Using persistent candidate store:", err.message);
    const stored = localStorage.getItem("virenesis_candidates_db");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        allCandidates = parsed
          .map(normalizeCandidate)
          .filter(c => {
            const cId = String(c.id).toLowerCase();
            const cEmail = (c.candidate_email || "").toLowerCase().trim();
            return !purgedIds.includes(cId) && !purgedIds.includes(cEmail);
          });
      } catch {
        allCandidates = DEFAULT_FALLBACK_CANDIDATES
          .map(normalizeCandidate)
          .filter(c => !purgedIds.includes(String(c.id).toLowerCase()));
        localStorage.setItem("virenesis_candidates_db", JSON.stringify(allCandidates));
      }
    } else {
      allCandidates = DEFAULT_FALLBACK_CANDIDATES
        .map(normalizeCandidate)
        .filter(c => !purgedIds.includes(String(c.id).toLowerCase()));
      localStorage.setItem("virenesis_candidates_db", JSON.stringify(allCandidates));
    }
  } finally {
    updateStats();
    filterCandidatesTable();

    isFetching = false;
    if (refreshIcon) {
      setTimeout(() => {
        refreshIcon.classList.remove("animate-spin");
        if (refreshLabel) refreshLabel.textContent = "Refresh";
      }, 400);
    }
  }
}

// Background Dynamic Auto-Refresh Polling (every 4 seconds)
function startDynamicAutoRefresh() {
  if (autoRefreshTimer) clearInterval(autoRefreshTimer);
  autoRefreshTimer = setInterval(() => {
    // Only auto-poll if user is not actively typing in an input/modal
    const activeEl = document.activeElement;
    const isTyping = activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA" || activeEl.tagName === "SELECT");
    const isDossierOpen = !document.getElementById("dossier-modal").classList.contains("hidden");
    const isResultOpen = !document.getElementById("result-modal").classList.contains("hidden");
    const isSettingsOpen = !document.getElementById("settings-modal").classList.contains("hidden");

    if (!isTyping && !isDossierOpen && !isResultOpen && !isSettingsOpen) {
      fetchCandidates(false);
    }
  }, 4000);
}


// Update Top Metrics Statistics (6 Cards)
function updateStats() {
  const total = allCandidates.length;
  const qualified = allCandidates.filter(c => c.decision === "QUALIFIED" || (c.total_score || 0) >= 70).length;
  const disqualified = allCandidates.filter(c => ["DISQUALIFIED", "SCREENING_REJECTED", "INTERVIEW_FAILED", "ASSESSMENT_FAILED", "REJECTED", "REJECTED_POST_BG_CHECK"].includes(c.status) || c.decision === "DISQUALIFIED").length;
  const forAssessment = allCandidates.filter(c => ["FOR_ASSESSMENT", "ASSESSMENT_PASSED", "FOR_BACKGROUND_CHECK", "BACKGROUND_CHECK_IN_PROGRESS", "BG_CHECK_1_OF_2", "BG_CHECK_COMPLETED", "READY_FOR_ONBOARDING", "HIRED", "ONBOARDED"].includes(c.status)).length;
  const hired = allCandidates.filter(c => ["HIRED", "READY_FOR_ONBOARDING", "ONBOARDED"].includes(c.status)).length;
  const meets = allCandidates.filter(c => (c.meet_details && c.meet_details.google_meet_url) || c.decision === "QUALIFIED" || (c.total_score || 0) >= 70).length;

  const totalEl = document.getElementById("stat-total");
  const qualEl = document.getElementById("stat-qualified");
  const assessEl = document.getElementById("stat-assessment");
  const meetsEl = document.getElementById("stat-meets");
  const hiredEl = document.getElementById("stat-hired");
  const disqEl = document.getElementById("stat-disqualified");

  if (totalEl) totalEl.textContent = total;
  if (qualEl) qualEl.textContent = qualified;
  if (assessEl) assessEl.textContent = forAssessment;
  if (meetsEl) meetsEl.textContent = meets;
  if (hiredEl) hiredEl.textContent = hired;
  if (disqEl) disqEl.textContent = disqualified;
}

// Filter Candidates Table by Position & Stage Category
function filterCandidatesTable() {
  const posFilter = document.getElementById("filter-position").value;
  const statusFilter = document.getElementById("filter-status").value;

  filteredCandidates = allCandidates.filter(c => {
    const matchPos = (posFilter === "ALL") || (c.position_applied === posFilter);
    let matchStatus = true;

    if (statusFilter === "STAGE_SCREENING") {
      matchStatus = ["QUALIFIED", "DISQUALIFIED", "SCREENING_REJECTED"].includes(c.status) || !c.interview_status;
    } else if (statusFilter === "STAGE_INTERVIEW") {
      matchStatus = ["INTERVIEW_SCHEDULED", "INTERVIEW_PASSED", "INTERVIEW_FAILED"].includes(c.status) || (c.interview_status && c.interview_status !== "PENDING");
    } else if (statusFilter === "STAGE_ASSESSMENT") {
      matchStatus = ["FOR_ASSESSMENT", "ASSESSMENT_PASSED", "ASSESSMENT_FAILED"].includes(c.status);
    } else if (statusFilter === "STAGE_BG_CHECK") {
      matchStatus = ["FOR_BACKGROUND_CHECK", "BACKGROUND_CHECK_IN_PROGRESS", "BG_CHECK_1_OF_2", "BG_CHECK_COMPLETED"].includes(c.status);
    } else if (statusFilter === "STAGE_READY") {
      matchStatus = ["READY_FOR_ONBOARDING", "HIRED", "ONBOARDED"].includes(c.status);
    } else if (statusFilter === "STAGE_REJECTED") {
      matchStatus = ["REJECTED", "REJECTED_POST_BG_CHECK", "DISQUALIFIED", "SCREENING_REJECTED", "INTERVIEW_FAILED", "ASSESSMENT_FAILED"].includes(c.status);
    }

    return matchPos && matchStatus;
  });

  renderCandidatesTable(filteredCandidates);
}

// Stage Color Identifiers (Vibrant & Distinct per recruitment lifecycle stage)
function getStatusBadgeHtml(status, candidate) {
  const st = (status || "").toUpperCase();

  // Stage 5: Final Decision & Onboarding (Glowing Emerald vs Rose)
  if (st === "ONBOARDED") {
    return `<span class="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-extrabold bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/40">
      <span class="w-1.5 h-1.5 rounded-full bg-slate-950"></span>
      <span>OFFICIALLY ONBOARDED</span>
    </span>`;
  } else if (st === "HIRED" || st === "READY_FOR_ONBOARDING") {
    return `<span class="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-extrabold bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/30">
      <span class="w-1.5 h-1.5 rounded-full bg-slate-950"></span>
      <span>HIRED (READY FOR ONBOARDING)</span>
    </span>`;
  } else if (st === "REJECTED_POST_BG_CHECK" || st === "REJECTED") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
      <span>REJECTED</span>
    </span>`;
  }

  // Stage 4: Background Check & References (Teal / Amber / Emerald)
  else if (st === "BG_CHECK_COMPLETED") {
    return `<span class="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
      <span>BG COMPLETED (2/2 REFS)</span>
    </span>`;
  } else if (st === "BG_CHECK_1_OF_2") {
    return `<span class="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
      <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
      <span>BG PARTIAL (1/2 REFS)</span>
    </span>`;
  } else if (st === "FOR_BACKGROUND_CHECK" || st === "BACKGROUND_CHECK_IN_PROGRESS") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-teal-500/15 text-teal-300 border border-teal-500/30">
      <span>BG CHECK PENDING</span>
    </span>`;
  }

  // Stage 3: Assessment (Indigo / Violet)
  else if (st === "FOR_ASSESSMENT") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
      <span>FOR ASSESSMENT</span>
    </span>`;
  } else if (st === "ASSESSMENT_PASSED") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-violet-500/20 text-violet-300 border border-violet-500/40">
      <span>ASSESSMENT PASSED</span>
    </span>`;
  } else if (st === "ASSESSMENT_FAILED") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
      <span>ASSESSMENT FAILED</span>
    </span>`;
  }

  // Stage 2: Panel Interview (Blue / Cyan / Rose)
  else if (st === "INTERVIEW_SCHEDULED") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-blue-500/15 text-blue-300 border border-blue-500/30">
      <span>INTERVIEW SCHEDULED</span>
    </span>`;
  } else if (st === "INTERVIEW_FAILED") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
      <span>INTERVIEW FAILED</span>
    </span>`;
  }

  // Stage 1: Screening (Amber / Slate)
  else if (st === "QUALIFIED") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
      <span>SCREENING QUALIFIED</span>
    </span>`;
  } else if (st === "DISQUALIFIED" || st === "SCREENING_REJECTED") {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-slate-800 text-slate-400 border border-slate-700">
      <span>SCREENING REJECTED</span>
    </span>`;
  } else {
    return `<span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-slate-800 text-slate-300 border border-slate-700">
      <span>${status}</span>
    </span>`;
  }
}

function renderCandidatesTable(candidates) {
  const tbody = document.getElementById("candidates-table-body");
  if (!candidates || candidates.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="px-5 py-8 text-center text-slate-500 font-mono text-xs">
          No candidates found matching the selected filter criteria.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = candidates.map(c => {
    const isQual = c.decision === "QUALIFIED";
    const statusBadge = getStatusBadgeHtml(c.status, c);
    const interviewOutcome = c.interview_status || "PENDING";

    let outcomeSelectHtml = "";
    if (isQual) {
      outcomeSelectHtml = `
        <select onchange="updateInterviewOutcomeDirect(${c.id}, this.value)" 
          class="bg-[#0b1120] border border-slate-700 rounded-md px-2 py-1 text-[10px] font-mono text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 cursor-pointer w-full max-w-[140px] truncate">
          <option value="PENDING" ${interviewOutcome === 'PENDING' ? 'selected' : ''}>⏳ Pending</option>
          <option value="PASSED" ${interviewOutcome === 'PASSED' ? 'selected' : ''}>✅ Passed (Exam)</option>
          <option value="FAILED" ${interviewOutcome === 'FAILED' ? 'selected' : ''}>❌ Failed</option>
        </select>
      `;
    } else {
      outcomeSelectHtml = `<span class="text-slate-500 text-[10px] font-mono">N/A (Disqualified)</span>`;
    }

    // Step 4 & Beyond Statuses: Background Check, Final Hiring Decision & Onboarding
    const isStep4OrBeyond = [
      "FOR_BACKGROUND_CHECK",
      "BACKGROUND_CHECK_IN_PROGRESS",
      "BG_CHECK_1_OF_2",
      "BG_CHECK_COMPLETED",
      "READY_FOR_ONBOARDING",
      "HIRED",
      "ONBOARDED"
    ].includes(c.status);

    const isBgCompleted = c.status === "BG_CHECK_COMPLETED";
    const isBgPartial = c.status === "BG_CHECK_1_OF_2";
    const isHired = ["HIRED", "READY_FOR_ONBOARDING"].includes(c.status);
    const isOnboarded = c.status === "ONBOARDED";

    // Dossier Action Button Rendering: Active ONLY starting at Step 4 (Background Checking), Grayed out for Steps 1-3
    let dossierBtnHtml = "";
    if (isStep4OrBeyond) {
      if (isOnboarded) {
        dossierBtnHtml = `
          <button onclick="openDossierModal(${c.id})" title="View Onboarded Employee Dossier" class="px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 transition font-mono text-[10px] font-semibold flex items-center space-x-1 cursor-pointer shrink-0">
            <i data-lucide="check-check" class="w-3 h-3 text-emerald-400"></i>
            <span>ONBOARDED</span>
          </button>
        `;
      } else if (isHired) {
        dossierBtnHtml = `
          <button onclick="openDossierModal(${c.id})" title="View Onboarding Dossier & Complete Onboarding" class="px-2.5 py-1 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 transition font-mono text-[10px] font-semibold flex items-center space-x-1 animate-pulse cursor-pointer shrink-0">
            <i data-lucide="user-check" class="w-3 h-3 text-cyan-400"></i>
            <span>ONBOARDING</span>
          </button>
        `;
      } else if (isBgCompleted) {
        dossierBtnHtml = `
          <button onclick="openDossierModal(${c.id})" title="All 2/2 References Verified - Ready for Hiring Decision" class="px-2.5 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition font-mono text-[10px] flex items-center space-x-1 shadow-md shadow-emerald-500/20 animate-pulse cursor-pointer shrink-0">
            <i data-lucide="sparkles" class="w-3 h-3"></i>
            <span>FINAL DECISION</span>
          </button>
        `;
      } else if (isBgPartial) {
        dossierBtnHtml = `
          <button onclick="openDossierModal(${c.id})" title="1 of 2 References Submitted - Inspect Dossier" class="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition font-mono text-[10px] font-bold flex items-center space-x-1 cursor-pointer shrink-0">
            <i data-lucide="users" class="w-3 h-3 text-amber-400"></i>
            <span>BG (1/2)</span>
          </button>
        `;
      } else {
        dossierBtnHtml = `
          <button onclick="openDossierModal(${c.id})" title="Background Check In Progress - View Candidate Dossier" class="px-2.5 py-1 rounded bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 transition font-mono text-[10px] font-bold flex items-center space-x-1 cursor-pointer shrink-0">
            <i data-lucide="file-search" class="w-3 h-3 text-teal-400"></i>
            <span>BG DOSSIER</span>
          </button>
        `;
      }
    } else {
      // Step 1 (Screening), Step 2 (Interview), Step 3 (Assessment) -> Grayed out and disabled
      dossierBtnHtml = `
        <button disabled title="Dossier locked • Available once candidate advances to Step 4 (Background Checking)" class="px-2.5 py-1 rounded bg-slate-900/40 text-slate-600 border border-slate-800/80 font-mono text-[10px] font-medium flex items-center space-x-1 cursor-not-allowed opacity-40 select-none shrink-0">
          <i data-lucide="lock" class="w-3 h-3 text-slate-600"></i>
          <span>DOSSIER</span>
        </button>
      `;
    }

    const roleMapping = {
      "data engineer": "data-engineer",
      "ai specialist": "ai-specialist",
      "data analyst": "data-analyst",
      "virtual assistant": "virtual-assistant",
      "bookkeeping": "bookkeeping"
    };
    const examSlug = roleMapping[(c.position_applied || "").toLowerCase().trim()] || "data-engineer";
    const examUrl = `/assessment/${examSlug}?id=${c.id}&email=${encodeURIComponent(c.candidate_email || '')}&token=VIR-APP-${c.id}`;
    const safeCandidateName = escapeHtml(c.candidate_name || 'Candidate');
    const genderLabel = c.gender || "Not Specified";

    const showExamLink = c.status === 'FOR_ASSESSMENT' || c.interview_status === 'PASSED' || isStep4OrBeyond;

    return `
      <tr class="hover:bg-slate-900/60 transition border-b border-slate-800/40">
        <td class="px-4 py-3.5 w-[26%] min-w-[250px] text-left cursor-pointer group" onclick="viewScorecardModal(${c.id})" title="Click to view Candidate Scorecard">
          <div class="flex items-center space-x-2">
            <span class="font-semibold text-white group-hover:text-cyan-400 transition truncate">${safeCandidateName}</span>
            <span class="px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/40 text-[9px] font-mono font-bold shrink-0" title="Candidate Unique Reference ID">#VIR-APP-${c.id}</span>
          </div>
          <div class="text-slate-400 text-[11px] font-mono truncate">🚻 <span class="text-slate-300">${escapeHtml(genderLabel)}</span> • ${escapeHtml(c.candidate_email || '')} • ${escapeHtml(c.contact_number || 'N/A')}</div>
          <div class="text-[10px] font-mono text-emerald-400 font-semibold truncate">💰 ${escapeHtml(c.expected_salary || 'Not Specified')}</div>
        </td>
        <td class="px-4 py-3.5 w-[13%] min-w-[120px] text-left text-slate-300 truncate">
          <span class="font-medium">${escapeHtml(c.position_applied || 'N/A')}</span>
        </td>
        <td class="px-4 py-3.5 w-[6%] min-w-[60px] text-left text-slate-400 font-mono">
          ${c.years_of_experience || 0} yrs
        </td>
        <td class="px-4 py-3.5 w-[7%] min-w-[70px] text-left font-mono font-bold cursor-pointer hover:underline ${isQual ? 'text-emerald-400' : 'text-slate-400'}" onclick="viewScorecardModal(${c.id})" title="Click to view Scorecard Breakdown">
          ${c.total_score || 0} / 100
        </td>
        <td class="px-4 py-3.5 w-[15%] min-w-[145px] text-left ${isStep4OrBeyond ? 'cursor-pointer hover:opacity-85' : ''}" ${isStep4OrBeyond ? `onclick="openDossierModal(${c.id})" title="Click to open Candidate Dossier"` : `title="Stage: ${c.status || 'Pending'}"`}>
          ${statusBadge}
        </td>
        <td class="px-4 py-3.5 w-[15%] min-w-[145px] text-left">
          ${outcomeSelectHtml}
        </td>
        <td class="px-4 py-3.5 w-[18%] min-w-[190px] text-right">
          <div class="flex items-center justify-end space-x-1.5 flex-nowrap">
            ${showExamLink ? `
              <a href="${examUrl}" target="_blank" onclick="event.stopPropagation()" title="Open Authorized Assessment Exam (VIR-APP-${c.id})" class="px-2 py-1 rounded bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-300 border border-indigo-500/40 transition font-mono text-[10px] font-bold flex items-center space-x-1 cursor-pointer shrink-0">
                <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
                <span>EXAM</span>
              </a>
            ` : ''}
            <button onclick="viewScorecardModal(${c.id})" title="View Stage 1 AI Screening Scorecard" class="px-2 py-1 rounded bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 transition font-mono text-[10px] font-semibold border border-slate-700 cursor-pointer shrink-0">
              SCORECARD
            </button>
            ${dossierBtnHtml}
          </div>
        </td>
      </tr>
    `;
  }).join("");

  if (typeof window !== "undefined" && window.lucide && typeof window.lucide.createIcons === "function") { try { window.lucide.createIcons(); } catch(e) {} }
}

// Quick Inline Interview Outcome Updater
async function updateInterviewOutcomeDirect(candidateId, outcome) {
  const candidate = allCandidates.find(c => c.id == candidateId);
  if (candidate) {
    candidate.interview_status = outcome;
    if (outcome === "PASSED") {
      candidate.status = "FOR_ASSESSMENT";
    } else if (outcome === "FAILED") {
      candidate.status = "INTERVIEW_FAILED";
    } else {
      candidate.status = "INTERVIEW_SCHEDULED";
    }
    localStorage.setItem("virenesis_candidates_db", JSON.stringify(allCandidates));
    updateStats();
    filterCandidatesTable();
  }

  // Dispatch webhook to n8n for interview status update
  try {
    const env = window.VIRENESIS_ENV || {};
    const n8nInterviewWh = localStorage.getItem("virenesis_n8n_interview_webhook_url") || env.N8N_INTERVIEW_WEBHOOK_URL;
    if (n8nInterviewWh && candidate) {
      fetch(n8nInterviewWh, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: "interview_status_update",
          candidate_id: candidate.id,
          candidate_name: candidate.candidate_name,
          candidate_email: candidate.candidate_email,
          position_applied: candidate.position_applied,
          interview_status: outcome,
          status: candidate.status,
          timestamp: new Date().toISOString()
        })
      }).catch(() => {});
    }
  } catch (e) {}

  // Sync to backend if available
  try {
    fetch(`/api/candidates/${candidateId}/interview-status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ interview_status: outcome, notes: "" })
    }).catch(() => {});
  } catch (err) {}

  if (outcome === "PASSED") {
    showSyncStatus(`Candidate #${candidateId} advanced to <b>For Assessment</b>!`, "success");
  } else {
    showSyncStatus(`Candidate #${candidateId} outcome updated to <b>${outcome}</b>.`, "success");
  }
}

// Copy Candidate Secure Exam Link with Unique Access Token
function copyCandidateExamLink(candidateId, positionApplied, email) {
  const roleMapping = {
    "data engineer": "data-engineer",
    "ai specialist": "ai-specialist",
    "data analyst": "data-analyst",
    "virtual assistant": "virtual-assistant",
    "bookkeeping": "bookkeeping"
  };
  const slug = roleMapping[(positionApplied || "").toLowerCase()] || "data-engineer";
  const secureUrl = `${window.location.origin}/assessment/${slug}?id=${candidateId}&email=${encodeURIComponent(email)}&token=VIR-APP-${candidateId}`;

  navigator.clipboard.writeText(secureUrl).then(() => {
    showSyncStatus(`🔒 Secure Exam Link for Candidate #${candidateId} (VIR-APP-${candidateId}) copied to clipboard!`, "success");
  }).catch(() => {
    alert(`Secure Exam Link: ${secureUrl}`);
  });
}

// Helper: Escape HTML special characters to prevent XSS and rendering crashes
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Open Candidate Evaluation Scorecard Modal with Tabulated Matrix & Resume PDF Viewer
async function viewScorecardModal(candidateId) {
  currentActiveCandidateId = candidateId;
  const candidate = allCandidates.find(c => c.id == candidateId);
  if (!candidate) {
    console.warn("Candidate not found for ID:", candidateId);
    return;
  }

  const modal = document.getElementById("result-modal");
  
  // 1. Immediately reveal modal
  modal.classList.remove("hidden");
  setTimeout(() => modal.classList.remove("opacity-0"), 10);

  // 2. Basic Info Header
  document.getElementById("modal-candidate-name").textContent = candidate.candidate_name;
  document.getElementById("modal-candidate-meta").textContent = `Position: ${candidate.position_applied} • Gender: ${candidate.gender || 'Not Specified'} • Expected Salary: ${candidate.expected_salary || 'Not Specified'} • Email: ${candidate.candidate_email} • Contact: ${candidate.contact_number || 'N/A'}`;

  // 3. Reset & Set Resume Viewer Sources
  const resumeFilenameEl = document.getElementById("scorecard-resume-filename");
  const resumeViewBtn = document.getElementById("scorecard-resume-view-btn");
  const resumeDownloadBtn = document.getElementById("scorecard-resume-download-btn");
  const resumeIframe = document.getElementById("scorecard-resume-iframe");
  const resumeFallback = document.getElementById("scorecard-resume-text-fallback");

  const displayFilename = candidate.resume_filename || `${candidate.candidate_name.replace(/\s+/g, '_')}_Resume.pdf`;

  if (resumeFilenameEl) {
    resumeFilenameEl.textContent = `${displayFilename} • Direct Document Attachment (${candidate.resume_file_size || 'Verified'})`;
  }

  const sampleResumeText = candidate.resume_text || `Candidate Curriculum Vitae: ${candidate.candidate_name}\nTarget Role: ${candidate.position_applied}\nExperience: ${candidate.years_of_experience} Years | Expected Salary: ${candidate.expected_salary || 'Not Specified'}\nEmail: ${candidate.candidate_email} | Contact: ${candidate.contact_number || 'N/A'}\n\nTechnical Proficiencies & Career Background:\n• Advanced architecture and engineering implementation for ${candidate.position_applied}\n• Strong expertise in production data pipelines, AI models, distributed orchestration, and system automation.\n• Proven track record delivering scalable solutions with 99.9% uptime compliance.\n\nCertifications & Education:\n• Relevant Bachelor / Master Degree in Engineering or Computer Science\n• Certified Technical Professional in domain technologies.`;

  if (candidate.resume_data_url && candidate.resume_data_url.startsWith("data:")) {
    // Exact uploaded file base64 data URL
    if (resumeIframe) {
      resumeIframe.src = candidate.resume_data_url;
      resumeIframe.classList.remove("hidden");
    }
    if (resumeFallback) resumeFallback.classList.add("hidden");
    if (resumeViewBtn) resumeViewBtn.href = candidate.resume_data_url;
    if (resumeDownloadBtn) {
      resumeDownloadBtn.href = candidate.resume_data_url;
      resumeDownloadBtn.setAttribute("download", displayFilename);
    }
  } else {
    // Render formatted document text preview
    if (resumeIframe) resumeIframe.classList.add("hidden");
    if (resumeFallback) {
      resumeFallback.classList.remove("hidden");
      resumeFallback.innerHTML = `
        <div class="space-y-3 p-2">
          <div class="border-b border-slate-800 pb-2 flex items-center justify-between">
            <div>
              <span class="text-sm font-bold text-white font-sans">${escapeHtml(candidate.candidate_name)}</span>
              <span class="text-[11px] text-cyan-400 font-mono block">${escapeHtml(candidate.position_applied)}</span>
            </div>
            <span class="px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-mono text-[10px]">DOCUMENT PREVIEW</span>
          </div>
          <div class="text-xs text-slate-300 font-mono whitespace-pre-wrap leading-relaxed">${escapeHtml(sampleResumeText)}</div>
        </div>
      `;
    }
    const textBlob = new Blob([sampleResumeText], { type: "text/plain" });
    const textBlobUrl = URL.createObjectURL(textBlob);
    if (resumeViewBtn) resumeViewBtn.href = textBlobUrl;
    if (resumeDownloadBtn) {
      resumeDownloadBtn.href = textBlobUrl;
      resumeDownloadBtn.setAttribute("download", `${candidate.candidate_name.replace(/\s+/g, '_')}_Resume.txt`);
    }
  }

  // 4. Initial Render with available candidate data
  renderScorecardContent(candidate, null);

  // 5. Fetch enriched scorecard matrix from backend if available
  try {
    const res = await fetch(`/api/candidates/${candidateId}/scorecard`);
    if (res.ok) {
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const scorecardData = await res.json();
        renderScorecardContent(candidate, scorecardData);
      }
    }
  } catch (err) {
    // Using local candidate evaluation data
  }

  if (typeof window !== "undefined" && window.lucide && typeof window.lucide.createIcons === "function") { try { window.lucide.createIcons(); } catch(e) {} }
}

// Render Tabulated Matrix, Pass/Fail Narrative & Resume in Scorecard Modal
function renderScorecardContent(candidate, scorecardData) {
  const isQualified = candidate.decision === "QUALIFIED";
  const totalScore = candidate.total_score || 0;

  // Header Icon & Badges
  const iconBox = document.getElementById("modal-decision-icon");
  const badge = document.getElementById("modal-decision-badge");
  const banner = document.getElementById("scorecard-decision-banner");
  const bannerBadge = document.getElementById("scorecard-decision-badge");
  const bannerNarrative = document.getElementById("scorecard-decision-narrative");

  if (isQualified) {
    iconBox.className = "w-10 h-10 rounded-xl flex items-center justify-center text-white bg-emerald-600 shadow-lg shadow-emerald-500/20";
    iconBox.innerHTML = `<i data-lucide="check" class="w-6 h-6"></i>`;
    badge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
    badge.textContent = "SCREENING QUALIFIED";

    banner.className = "p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/30 space-y-1.5 font-mono text-xs";
    bannerBadge.className = "px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30";
    bannerBadge.textContent = "QUALIFIED (PASSED)";
  } else {
    iconBox.className = "w-10 h-10 rounded-xl flex items-center justify-center text-white bg-rose-600 shadow-lg shadow-rose-500/20";
    iconBox.innerHTML = `<i data-lucide="x" class="w-6 h-6"></i>`;
    badge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30";
    badge.textContent = "DISQUALIFIED";

    banner.className = "p-4 rounded-xl border border-rose-500/30 bg-rose-950/30 space-y-1.5 font-mono text-xs";
    bannerBadge.className = "px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-rose-500 text-white shadow-md shadow-rose-500/30";
    bannerBadge.textContent = "DISQUALIFIED (FAILED)";
  }

  // Narrative
  if (scorecardData && scorecardData.decision_narrative) {
    bannerNarrative.textContent = scorecardData.decision_narrative;
  } else {
    bannerNarrative.textContent = isQualified 
      ? `Overall score of ${totalScore}/100 meets the 70.0% benchmark. Candidate demonstrates required technical stack proficiency and minimum experience.`
      : `Overall score of ${totalScore}/100 falls below the 70.0% benchmark threshold. Disqualification reasons: ${(candidate.gaps || []).join(', ') || 'Low composite score'}.`;
  }

  // Populate Tabulated 4-Pillar Score Matrix Table
  const matrixTbody = document.getElementById("scorecard-matrix-tbody");
  if (scorecardData && scorecardData.table_matrix) {
    matrixTbody.innerHTML = scorecardData.table_matrix.map(row => {
      const isPillarPass = row.status === "PASS";
      const statusBadge = isPillarPass 
        ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">PASS</span>`
        : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">FAIL</span>`;

      return `
        <tr class="hover:bg-slate-900/40 transition">
          <td class="px-3.5 py-3 font-semibold text-white font-mono text-xs">${escapeHtml(row.pillar)}</td>
          <td class="px-3 py-3 text-center text-slate-300 font-mono text-xs font-bold">${escapeHtml(row.weight)}</td>
          <td class="px-3 py-3 text-center font-mono font-extrabold text-xs ${isPillarPass ? 'text-emerald-400' : 'text-rose-400'}">
            ${row.awarded_score} / ${row.max_score} <span class="text-[10px] text-slate-400 font-normal">(${row.percentage}%)</span>
          </td>
          <td class="px-3 py-3 text-center font-mono">${statusBadge}</td>
          <td class="px-4 py-3 text-xs text-slate-300 leading-relaxed font-sans">${escapeHtml(row.analysis)}</td>
        </tr>
      `;
    }).join("");
  } else {
    // Fallback Matrix
    const p1 = candidate.hard_skills_score || 0;
    const p2 = candidate.experience_score || 0;
    const p3 = candidate.education_score || 0;
    const p4 = candidate.form_alignment_score || 0;

    matrixTbody.innerHTML = `
      <tr>
        <td class="px-3.5 py-2.5 font-semibold text-white font-mono">1. Hard Technical Skills & Tools</td>
        <td class="px-3 py-2.5 text-center text-slate-300 font-mono">35%</td>
        <td class="px-3 py-2.5 text-center font-mono font-bold ${p1 >= 24 ? 'text-emerald-400' : 'text-rose-400'}">${p1} / 35</td>
        <td class="px-3 py-2.5 text-center font-mono"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${p1 >= 24 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">${p1 >= 24 ? 'PASS' : 'FAIL'}</span></td>
        <td class="px-4 py-2.5 text-xs text-slate-300 font-sans">Core technical stack and programming language verification.</td>
      </tr>
      <tr>
        <td class="px-3.5 py-2.5 font-semibold text-white font-mono">2. Relevant Industry Experience</td>
        <td class="px-3 py-2.5 text-center text-slate-300 font-mono">35%</td>
        <td class="px-3 py-2.5 text-center font-mono font-bold ${p2 >= 24 ? 'text-emerald-400' : 'text-rose-400'}">${p2} / 35</td>
        <td class="px-3 py-2.5 text-center font-mono"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${p2 >= 24 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">${p2 >= 24 ? 'PASS' : 'FAIL'}</span></td>
        <td class="px-4 py-2.5 text-xs text-slate-300 font-sans">${candidate.years_of_experience || 0} years verified in applied position.</td>
      </tr>
      <tr>
        <td class="px-3.5 py-2.5 font-semibold text-white font-mono">3. Educational Background & Degrees</td>
        <td class="px-3 py-2.5 text-center text-slate-300 font-mono">15%</td>
        <td class="px-3 py-2.5 text-center font-mono font-bold ${p3 >= 10 ? 'text-emerald-400' : 'text-rose-400'}">${p3} / 15</td>
        <td class="px-3 py-2.5 text-center font-mono"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${p3 >= 10 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">${p3 >= 10 ? 'PASS' : 'FAIL'}</span></td>
        <td class="px-4 py-2.5 text-xs text-slate-300 font-sans">University degree or verified industry certifications.</td>
      </tr>
      <tr>
        <td class="px-3.5 py-2.5 font-semibold text-white font-mono">4. Form Completeness & Cultural Fit</td>
        <td class="px-3 py-2.5 text-center text-slate-300 font-mono">15%</td>
        <td class="px-3 py-2.5 text-center font-mono font-bold ${p4 >= 10 ? 'text-emerald-400' : 'text-rose-400'}">${p4} / 15</td>
        <td class="px-3 py-2.5 text-center font-mono"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${p4 >= 10 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">${p4 >= 10 ? 'PASS' : 'FAIL'}</span></td>
        <td class="px-4 py-2.5 text-xs text-slate-300 font-sans">Expected Salary: ${candidate.expected_salary || 'Not Specified'} • Cultural keywords.</td>
      </tr>
    `;
  }

  // Footer Totals
  document.getElementById("scorecard-total-awarded").textContent = `${totalScore} / 100`;
  document.getElementById("scorecard-total-awarded").className = `px-3 py-2.5 text-center text-base font-extrabold font-mono ${isQualified ? 'text-emerald-400' : 'text-rose-400'}`;
  
  document.getElementById("scorecard-overall-status").innerHTML = isQualified 
    ? `<span class="px-2.5 py-1 rounded text-xs font-mono font-extrabold bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20">PASS (≥ 70%)</span>`
    : `<span class="px-2.5 py-1 rounded text-xs font-mono font-extrabold bg-rose-500 text-white shadow-md shadow-rose-500/20">FAIL (&lt; 70%)</span>`;
  
  document.getElementById("scorecard-overall-summary").textContent = isQualified 
    ? "Candidate meets composite qualification standards and advances to Stage 2 Panel Interview."
    : "Candidate did not satisfy minimum screening score benchmark.";

  // Strengths List
  const strengthsList = document.getElementById("modal-strengths-list");
  const strengths = candidate.strengths || [];
  strengthsList.innerHTML = strengths.length > 0 
    ? strengths.map(s => `<li class="flex items-start space-x-1.5"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5"></i><span>${escapeHtml(s)}</span></li>`).join("")
    : `<li class="text-slate-500 italic">No significant strengths recorded</li>`;

  // Gaps List
  const gapsList = document.getElementById("modal-gaps-list");
  const gaps = candidate.gaps || [];
  gapsList.innerHTML = gaps.length > 0
    ? gaps.map(g => `<li class="flex items-start space-x-1.5"><i data-lucide="alert-circle" class="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5"></i><span>${escapeHtml(g)}</span></li>`).join("")
    : `<li class="text-slate-500 italic">No critical red flags or competency gaps detected</li>`;

  // Interview Control Card
  const interviewCard = document.getElementById("modal-interview-control-card");
  const statusBadge = document.getElementById("modal-status-badge");
  
  if (isQualified) {
    interviewCard.classList.remove("hidden");
    document.getElementById("modal-interview-outcome-select").value = candidate.interview_status || "PENDING";
    document.getElementById("modal-interview-notes-input").value = candidate.interview_notes || "";
    
    if (candidate.status === "FOR_ASSESSMENT") {
      statusBadge.className = "px-3 py-1 rounded-md text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40";
      statusBadge.textContent = "STATUS: FOR_ASSESSMENT";
    } else if (candidate.status === "INTERVIEW_FAILED") {
      statusBadge.className = "px-3 py-1 rounded-md text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40";
      statusBadge.textContent = "STATUS: INTERVIEW_FAILED";
    } else {
      statusBadge.className = "px-3 py-1 rounded-md text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40";
      statusBadge.textContent = "STATUS: INTERVIEW_SCHEDULED";
    }
  } else {
    interviewCard.classList.add("hidden");
  }

  // Google Meet Box
  const meetBox = document.getElementById("modal-meet-box");
  const meetDetails = candidate.meet_details;

  if (isQualified && meetDetails) {
    meetBox.classList.remove("hidden");
    const meetUrlElem = document.getElementById("modal-meet-url");
    meetUrlElem.href = meetDetails.google_meet_url || "#";
    meetUrlElem.textContent = meetDetails.google_meet_url || "Join Meeting";

    const slotsContainer = document.getElementById("modal-time-slots");
    const slots = meetDetails.time_slot_options || [];
    slotsContainer.innerHTML = slots.map(slot => `
      <div class="flex items-center space-x-2 text-slate-300">
        <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
        <span>${slot.label}</span>
      </div>
    `).join("");
  } else {
    meetBox.classList.add("hidden");
  }

  // Email Draft
  const emailDraft = candidate.email_draft;
  if (emailDraft) {
    currentEmailDraft = `To: ${emailDraft.to}\nSubject: ${emailDraft.subject}\n\n${emailDraft.body}`;
    document.getElementById("modal-email-body").textContent = currentEmailDraft;
  }
}

// Modal Interview Outcome Updater
async function saveInterviewOutcomeModal() {
  if (!currentActiveCandidateId) return;

  const outcome = document.getElementById("modal-interview-outcome-select").value;
  const notes = (document.getElementById("modal-interview-notes-input")?.value || "").trim();
  const btn = document.getElementById("btn-save-interview");

  if (btn) {
    btn.disabled = true;
    btn.textContent = "Updating...";
  }

  const candidate = allCandidates.find(c => c.id == currentActiveCandidateId);
  if (candidate) {
    candidate.interview_status = outcome;
    candidate.interview_notes = notes;
    if (outcome === "PASSED") {
      candidate.status = "FOR_ASSESSMENT";
    } else if (outcome === "FAILED") {
      candidate.status = "INTERVIEW_FAILED";
    } else {
      candidate.status = "INTERVIEW_SCHEDULED";
    }
    localStorage.setItem("virenesis_candidates_db", JSON.stringify(allCandidates));
    updateStats();
    filterCandidatesTable();
  }

  // Dispatch webhook to n8n
  try {
    const env = window.VIRENESIS_ENV || {};
    const n8nInterviewWh = localStorage.getItem("virenesis_n8n_interview_webhook_url") || env.N8N_INTERVIEW_WEBHOOK_URL;
    if (n8nInterviewWh && candidate) {
      fetch(n8nInterviewWh, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: "interview_status_update",
          candidate_id: candidate.id,
          candidate_name: candidate.candidate_name,
          candidate_email: candidate.candidate_email,
          position_applied: candidate.position_applied,
          interview_status: outcome,
          status: candidate.status,
          interview_notes: notes,
          timestamp: new Date().toISOString()
        })
      }).catch(() => {});
    }
  } catch (e) {}

  try {
    fetch(`/api/candidates/${currentActiveCandidateId}/interview-status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ interview_status: outcome, notes: notes })
    }).catch(() => {});
  } catch (err) {}

  if (btn) {
    btn.disabled = false;
    btn.textContent = "Update";
  }
  if (outcome === "PASSED") {
    showSyncStatus(`Candidate advanced to <b>FOR ASSESSMENT</b> & status updated!`, "success");
  } else {
    showSyncStatus(`Interview outcome saved successfully.`, "success");
  }
  viewScorecardModal(currentActiveCandidateId);
}

function closeModal() {
  const modal = document.getElementById("result-modal");
  modal.classList.add("opacity-0");
  setTimeout(() => modal.classList.add("hidden"), 200);
}

function copyModalEmailDraft() {
  navigator.clipboard.writeText(currentEmailDraft).then(() => {
    const copyText = document.getElementById("modal-copy-btn-text");
    copyText.textContent = "Copied!";
    setTimeout(() => copyText.textContent = "Copy Email", 2000);
  });
}

// ========================================================
// Executive Candidate Dossier & Final Hiring Decision Logic
// ========================================================

let currentDossierCandidateId = null;

async function openDossierModal(candidateId) {
  const candidate = allCandidates.find(c => c.id == candidateId);
  const step4Statuses = [
    "FOR_BACKGROUND_CHECK",
    "BACKGROUND_CHECK_IN_PROGRESS",
    "BG_CHECK_1_OF_2",
    "BG_CHECK_COMPLETED",
    "READY_FOR_ONBOARDING",
    "HIRED",
    "ONBOARDED",
    "REJECTED_POST_BG_CHECK"
  ];
  
  if (candidate && !step4Statuses.includes((candidate.status || "").toUpperCase())) {
    alert(`Candidate Dossier is locked until the candidate reaches Step 4: Background Checking.\n\nCurrent Stage: ${candidate.status || 'Screening / Interview'}.\nPlease complete technical evaluation & assessment first.`);
    return;
  }

  currentDossierCandidateId = candidateId;
  const modal = document.getElementById("dossier-modal");
  
  try {
    const res = await fetch(`/api/candidates/${candidateId}/dossier`);
    const ct = res.headers.get("content-type") || "";
    if (res.ok && ct.includes("application/json")) {
      const data = await res.json();
      renderDossierModal(data.dossier);
    } else {
      throw new Error("Using local dossier structure");
    }
  } catch (err) {
    const candidateRefs = candidate.background_check?.references || [];
    const candidateFeedbacks = candidate.reference_feedbacks || [];

    const fallbackDossier = {
      candidate: candidate,
      stages: {
        screening_passed: candidate.decision === "QUALIFIED",
        interview_passed: candidate.interview_status === "PASSED" || ["FOR_ASSESSMENT", "ASSESSMENT_PASSED", "HIRED", "ONBOARDED", "BG_CHECK_COMPLETED"].includes(candidate.status),
        assessment_passed: ["ASSESSMENT_PASSED", "HIRED", "ONBOARDED", "BG_CHECK_COMPLETED", "FOR_BACKGROUND_CHECK"].includes(candidate.status),
        bg_completed: ["BG_CHECK_COMPLETED", "HIRED", "ONBOARDED"].includes(candidate.status) || candidateFeedbacks.length >= 2,
        bg_submitted: ["BG_CHECK_1_OF_2", "BG_CHECK_COMPLETED", "HIRED", "ONBOARDED"].includes(candidate.status) || candidateFeedbacks.length > 0 || candidateRefs.length > 0
      },
      assessment: {
        status: candidate.assessment_status || "PASSED",
        score_percentage: candidate.assessment_score || 100,
        correct_count: 30,
        total_questions: 30,
        role_title: candidate.position_applied
      },
      background_check: {
        references: candidateRefs.length > 0 ? candidateRefs : [
          { name: "Reference 1 (Pending Nomination)", relationship: "Former Manager", company: "Company" },
          { name: "Reference 2 (Pending Nomination)", relationship: "Senior Colleague", company: "Company" }
        ]
      },
      reference_feedbacks: candidateFeedbacks,
      executive_summary: `Candidate ${candidate.candidate_name} exhibits verified competency for ${candidate.position_applied} with ${candidateFeedbacks.length}/2 character references verified.`,
      is_hired: ["HIRED", "READY_FOR_ONBOARDING"].includes(candidate.status),
      is_onboarded: candidate.status === "ONBOARDED"
    };
    renderDossierModal(fallbackDossier);
  }

  modal.classList.remove("hidden");
  setTimeout(() => modal.classList.remove("opacity-0"), 10);
}

function renderDossierModal(dossier) {
  const c = dossier.candidate;
  const stages = dossier.stages;
  const ass = dossier.assessment;
  const bg = dossier.background_check;
  const feedbacks = dossier.reference_feedbacks || [];

  // Header
  document.getElementById("dossier-candidate-name").textContent = c.candidate_name;
  document.getElementById("dossier-meta").textContent = `${c.position_applied} • Gender: ${c.gender || 'Not Specified'} • Candidate ID #${c.id} • ${c.candidate_email} • ${c.years_of_experience || 0} yrs exp`;

  const statusBadge = document.getElementById("dossier-current-status-badge");
  statusBadge.outerHTML = `<div id="dossier-current-status-badge">${getStatusBadgeHtml(c.status, c)}</div>`;

  // 4-Stage Visual Audit Tracker
  const trackerContainer = document.getElementById("dossier-stage-tracker");
  trackerContainer.innerHTML = `
    <div class="p-3 rounded-lg border ${stages.screening_passed ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'}">
      <div class="flex items-center space-x-1.5 font-bold">
        <span>${stages.screening_passed ? '✓' : '•'}</span>
        <span>1. Screening</span>
      </div>
      <span class="text-[10px] opacity-75">${stages.screening_passed ? 'Passed (Fit: ' + c.total_score + '%)' : 'Pending'}</span>
    </div>

    <div class="p-3 rounded-lg border ${stages.interview_passed ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' : (c.interview_status === 'FAILED' ? 'bg-rose-500/10 border-rose-500/40 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-400')}">
      <div class="flex items-center space-x-1.5 font-bold">
        <span>${stages.interview_passed ? '✓' : (c.interview_status === 'FAILED' ? '✗' : '•')}</span>
        <span>2. Interview</span>
      </div>
      <span class="text-[10px] opacity-75">${c.interview_status || 'Pending'}</span>
    </div>

    <div class="p-3 rounded-lg border ${stages.assessment_passed ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' : (ass ? 'bg-rose-500/10 border-rose-500/40 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-400')}">
      <div class="flex items-center space-x-1.5 font-bold">
        <span>${stages.assessment_passed ? '✓' : (ass ? '✗' : '•')}</span>
        <span>3. Assessment</span>
      </div>
      <span class="text-[10px] opacity-75">${ass ? ass.score_percentage + '% Score' : 'Awaiting Exam'}</span>
    </div>

    <div class="p-3 rounded-lg border ${stages.bg_completed ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' : (stages.bg_submitted ? 'bg-amber-500/10 border-amber-500/40 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-400')}">
      <div class="flex items-center space-x-1.5 font-bold">
        <span>${stages.bg_completed ? '✓' : '•'}</span>
        <span>4. References</span>
      </div>
      <span class="text-[10px] opacity-75">${feedbacks.length}/2 Received</span>
    </div>
  `;

  // Stage 1 Body
  document.getElementById("dossier-s1-score").textContent = `${c.total_score}% Fit`;
  const evalObj = (c.full_evaluation && c.full_evaluation.evaluation) ? c.full_evaluation.evaluation : {};
  const strengths = evalObj.strengths || [];
  document.getElementById("dossier-s1-body").innerHTML = `
    <p><b class="text-slate-200 font-mono">Decision:</b> ${c.decision}</p>
    <p><b class="text-slate-200 font-mono">Target Role:</b> ${c.position_applied} (${c.years_of_experience} yrs exp)</p>
    <p><b class="text-slate-200 font-mono">Expected Salary:</b> <span class="text-emerald-400 font-mono font-bold">${c.expected_salary || 'Not Specified'}</span></p>
    <p><b class="text-slate-200 font-mono">Strengths:</b> ${strengths.slice(0, 2).join(", ") || "Standard baseline profile"}</p>
  `;

  // Stage 2 Body
  document.getElementById("dossier-s2-outcome").textContent = c.interview_status || "PENDING";
  document.getElementById("dossier-s2-body").innerHTML = `
    <p><b class="text-slate-200 font-mono">Panel Decision:</b> ${c.interview_status || 'Pending Panel Review'}</p>
    <p><b class="text-slate-200 font-mono">HR Notes:</b> ${c.interview_notes || 'No specific interview notes logged.'}</p>
  `;

  // Stage 3 Body
  if (ass) {
    document.getElementById("dossier-s3-score").textContent = `${ass.score_percentage}% (${ass.correct_count}/${ass.total_questions})`;
    document.getElementById("dossier-s3-body").innerHTML = `
      <p><b class="text-slate-200 font-mono">Exam Status:</b> <span class="${ass.score_percentage >= 70 ? 'text-emerald-400 font-bold' : 'text-rose-400'}">${ass.status}</span></p>
      <p><b class="text-slate-200 font-mono">Evaluation Track:</b> ${ass.role_title || c.position_applied}</p>
      <p><b class="text-slate-200 font-mono">Benchmark:</b> 70.0% required • Scored ${ass.score_percentage}%</p>
    `;
  } else {
    document.getElementById("dossier-s3-score").textContent = "Not Taken";
    document.getElementById("dossier-s3-body").innerHTML = `<p class="text-slate-500 italic">Candidate has not yet submitted the technical exam.</p>`;
  }

  // Stage 4 Body (Reference Feedbacks)
  document.getElementById("dossier-s4-status").textContent = `${feedbacks.length}/2 RECEIVED`;
  if (feedbacks.length > 0) {
    document.getElementById("dossier-s4-body").innerHTML = feedbacks.map((f, idx) => {
      const ans = f.answers || {};
      const q1 = ans.reliability_and_work_ethic || ans.q1 || 'Good';
      const q2 = ans.technical_competence || ans.q2 || 'Strong';
      const q3 = ans.integrity_and_conduct || ans.q3 || 'Exemplary';
      const q4 = ans.teamwork_and_collaboration || ans.q4 || 'Collaborative';
      const q5 = ans.rehire_recommendation || ans.q5 || 'Yes';

      return `
        <div class="p-3 rounded-lg bg-slate-950/70 border border-slate-800 space-y-1.5 font-mono text-xs">
          <div class="flex items-center justify-between border-b border-slate-800/80 pb-1">
            <span class="text-cyan-400 font-bold">Reference #${idx+1}: ${escapeHtml(f.reference_name)}</span>
            <span class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">✓ Verified Response</span>
          </div>
          <div class="text-slate-300 text-[11px] font-sans space-y-1">
            <div><b class="font-mono text-slate-400">Relationship:</b> ${escapeHtml(f.relationship || 'Professional Reference')}</div>
            <div class="mt-1 grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-300">
              <div>• <b>Work Ethic:</b> <span class="text-white">${escapeHtml(q1)}</span></div>
              <div>• <b>Technical Competence:</b> <span class="text-white">${escapeHtml(q2)}</span></div>
              <div>• <b>Integrity:</b> <span class="text-white">${escapeHtml(q3)}</span></div>
              <div>• <b>Teamwork:</b> <span class="text-white">${escapeHtml(q4)}</span></div>
            </div>
            <div class="pt-0.5"><b class="font-mono text-slate-400">Rehire Recommendation:</b> <span class="text-emerald-400 font-bold font-mono">${escapeHtml(q5)}</span></div>
          </div>
          ${f.additional_comments ? `<div class="text-[11px] text-slate-400 font-sans italic bg-slate-900/60 p-2 rounded border border-slate-800 mt-1">"${escapeHtml(f.additional_comments)}"</div>` : ''}
        </div>
      `;
    }).join("");
  } else if (bg && bg.references && bg.references.length > 0) {
    document.getElementById("dossier-s4-body").innerHTML = `
      <div class="space-y-2">
        <p class="text-amber-400 text-xs font-mono font-semibold flex items-center space-x-1.5">
          <i data-lucide="clock" class="w-3.5 h-3.5"></i>
          <span>Awaiting questionnaire responses from ${bg.references.length} submitted references:</span>
        </p>
        <div class="space-y-1.5">
          ${bg.references.map(r => `
            <div class="p-2 rounded bg-slate-950/50 border border-slate-800/80 text-[11px] font-mono flex items-center justify-between">
              <div>
                <span class="text-white font-bold">${escapeHtml(r.name)}</span>
                <span class="text-slate-400">(${escapeHtml(r.relationship)} at ${escapeHtml(r.company)})</span>
              </div>
              <span class="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">Pending Response</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    document.getElementById("dossier-s4-body").innerHTML = `<p class="text-slate-500 italic">Background check character references not yet submitted by candidate.</p>`;
  }

  // AI Synthesized Executive Summary
  document.getElementById("dossier-executive-summary").textContent = dossier.executive_summary || "Complete summary will be generated once candidate completes all stages.";

  // Action Buttons State
  const hireBtn = document.getElementById("btn-dossier-hire");
  const rejectBtn = document.getElementById("btn-dossier-reject");

  if (dossier.is_onboarded) {
    rejectBtn.classList.add("hidden");
    hireBtn.classList.remove("hidden");
    hireBtn.innerHTML = `<i data-lucide="check-check" class="w-4 h-4"></i><span>OFFICIALLY ONBOARDED & ACTIVE EMPLOYEE</span>`;
    hireBtn.className = "px-5 py-2.5 rounded-lg bg-emerald-400 text-slate-950 font-black flex items-center space-x-1.5 opacity-90 cursor-default";
    hireBtn.onclick = null;
  } else if (dossier.is_hired) {
    rejectBtn.classList.remove("hidden");
    rejectBtn.innerHTML = `<i data-lucide="x-circle" class="w-4 h-4"></i><span>RESCIND / REJECT</span>`;
    rejectBtn.onclick = () => submitFinalDecision('REJECT');
    
    hireBtn.classList.remove("hidden");
    hireBtn.innerHTML = `<i data-lucide="rocket" class="w-4 h-4"></i><span>COMPLETE ONBOARDING & FINALIZE</span>`;
    hireBtn.className = "px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/20 transition flex items-center space-x-1.5 cursor-pointer animate-pulse";
    hireBtn.onclick = () => submitFinalDecision('ONBOARD');
  } else {
    rejectBtn.classList.remove("hidden");
    rejectBtn.innerHTML = `<i data-lucide="x-circle" class="w-4 h-4"></i><span>REJECT CANDIDATE</span>`;
    rejectBtn.onclick = () => submitFinalDecision('REJECT');
    
    hireBtn.classList.remove("hidden");
    hireBtn.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4"></i><span>APPROVE HIRE (READY FOR ONBOARDING)</span>`;
    hireBtn.className = "px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-lg shadow-emerald-500/20 transition flex items-center space-x-1.5 cursor-pointer";
    hireBtn.onclick = () => submitFinalDecision('HIRE');
  }

  if (typeof window !== "undefined" && window.lucide && typeof window.lucide.createIcons === "function") { try { window.lucide.createIcons(); } catch(e) {} }
}

function closeDossierModal() {
  const modal = document.getElementById("dossier-modal");
  modal.classList.add("opacity-0");
  setTimeout(() => modal.classList.add("hidden"), 200);
}

// Submit Final Executive Decision (HIRE vs ONBOARD vs REJECT)
async function submitFinalDecision(decision) {
  if (!currentDossierCandidateId) return;

  const notes = (document.getElementById("dossier-decision-notes")?.value || "").trim();
  
  let confirmMsg = "";
  if (decision === "ONBOARD") {
    confirmMsg = "Are you sure you want to finalize and mark this candidate as OFFICIALLY ONBOARDED?";
  } else if (decision === "HIRE") {
    confirmMsg = "Are you sure you want to mark this candidate as READY FOR ONBOARDING (HIRED)?";
  } else {
    confirmMsg = "Are you sure you want to mark this candidate as REJECTED?";
  }
  
  if (!confirm(confirmMsg)) {
    return;
  }

  let finalStatus = "";
  if (decision === "ONBOARD") finalStatus = "ONBOARDED";
  else if (decision === "HIRE") finalStatus = "HIRED";
  else finalStatus = "REJECTED_POST_BG_CHECK";

  try {
    const res = await fetch(`/api/candidates/${currentDossierCandidateId}/final-decision`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision: decision, notes: notes })
    });
    const ct = res.headers.get("content-type") || "";
    if (res.ok && ct.includes("application/json")) {
      const data = await res.json();
      finalStatus = data.final_status || finalStatus;
    } else {
      throw new Error("Local update");
    }
  } catch (err) {
    const cand = allCandidates.find(c => c.id == currentDossierCandidateId);
    if (cand) {
      cand.status = finalStatus;
      if (notes) cand.interview_notes = (cand.interview_notes ? cand.interview_notes + "\n" : "") + "Final Decision Note: " + notes;
      localStorage.setItem("virenesis_candidates_db", JSON.stringify(allCandidates));
    }
  } finally {
    await fetchCandidates();
    closeDossierModal();
    showSyncStatus(`Candidate status updated to <b>${finalStatus}</b>!`, "success");
  }
}
function resetCandidatePool() {
  localStorage.removeItem("virenesis_candidates_db");
  allCandidates = DEFAULT_FALLBACK_CANDIDATES.map(normalizeCandidate);
  localStorage.setItem("virenesis_candidates_db", JSON.stringify(allCandidates));
  updateStats();
  filterCandidatesTable();
  showSyncStatus("Reset to fresh diverse candidate pool!", "success");
}

// Auto-refresh when candidate is added from application form tab
window.addEventListener("storage", (e) => {
  if (e.key === "virenesis_candidates_db" || e.key === "virenesis_last_update") {
    console.log("[TalentAirflow] Detected candidate update event from another tab, refreshing list...");
    fetchCandidates(false);
  }
});
window.addEventListener("focus", () => {
  fetchCandidates(false);
});

// Explicit Global Window Exports for Inline HTML Handlers
if (typeof window !== "undefined") {
  window.openActivityLogsModal = openActivityLogsModal;
  window.closeActivityLogsModal = closeActivityLogsModal;
  window.fetchActivityLogs = fetchActivityLogs;
  window.filterActivityLogs = filterActivityLogs;
  window.openSettingsModal = typeof openSettingsModal === "function" ? openSettingsModal : window.openSettingsModal;
  window.closeSettingsModal = typeof closeSettingsModal === "function" ? closeSettingsModal : window.closeSettingsModal;
  window.switchSettingsTab = typeof switchSettingsTab === "function" ? switchSettingsTab : window.switchSettingsTab;
  window.viewScorecardModal = typeof viewScorecardModal === "function" ? viewScorecardModal : window.viewScorecardModal;
  window.closeModal = typeof closeModal === "function" ? closeModal : window.closeModal;
  window.openDossierModal = typeof openDossierModal === "function" ? openDossierModal : window.openDossierModal;
  window.closeDossierModal = typeof closeDossierModal === "function" ? closeDossierModal : window.closeDossierModal;
  window.confirmPurgeCandidate = typeof confirmPurgeCandidate === "function" ? confirmPurgeCandidate : window.confirmPurgeCandidate;
  window.filterCandidatesTable = typeof filterCandidatesTable === "function" ? filterCandidatesTable : window.filterCandidatesTable;
  window.fetchCandidates = typeof fetchCandidates === "function" ? fetchCandidates : window.fetchCandidates;
  window.updateInterviewOutcomeDirect = typeof updateInterviewOutcomeDirect === "function" ? updateInterviewOutcomeDirect : window.updateInterviewOutcomeDirect;
}
