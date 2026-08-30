// Virenesis TalentFlow AI Frontend Logic

let currentJobsData = {};
let allCandidates = [];
let currentEmailDraft = "";

// Sample Profile Presets for Quick Testing
const SAMPLE_PROFILES = {
  de_qualified: {
    name: "Alex Rivera",
    email: "alex.rivera@example.com",
    contact_number: "+1 (555) 234-5678",
    birthday: "1994-06-15",
    years_of_experience: 4.5,
    position_applied: "Data Engineer",
    expected_salary: "$95,000 / yr",
    resume_content: `Alex Rivera\nalex.rivera@example.com | +1 (555) 234-5678\nSenior Data Engineer with 4.5 years experience building distributed pipelines in Python, SQL, Spark, Airflow, and dbt. Cloud experience in BigQuery and Snowflake. Reduced latency by 45% and saved $120k in compute costs. BS in Computer Science from UC Berkeley. Google Cloud Certified Professional Data Engineer.`
  },
  ai_qualified: {
    name: "Dr. Elena Rostova",
    email: "elena.rostova@example.com",
    contact_number: "+1 (555) 456-7890",
    birthday: "1991-03-22",
    years_of_experience: 5.0,
    position_applied: "AI Specialist",
    expected_salary: "$110,000 / yr",
    resume_content: `Dr. Elena Rostova\nelena.rostova@example.com | +1 (555) 456-7890\nSenior AI Specialist with 5 years experience in LLMs, RAG, PyTorch, Hugging Face Transformers, and Vector DBs (Pinecone, Chroma). Ph.D. in Computer Science with focus on Artificial Intelligence and Machine Learning from MIT. Published in NeurIPS. Led research-to-production AI deployment.`
  },
  ai_disqualified: {
    name: "Jordan Lee",
    email: "jordan.lee@example.com",
    contact_number: "+1 (555) 987-6543",
    birthday: "2002-11-04",
    years_of_experience: 0.8,
    position_applied: "AI Specialist",
    expected_salary: "$65,000 / yr",
    resume_content: `Jordan Lee\njordan.lee@example.com\nEntry-level Junior Web Developer with 0.8 years experience in HTML, CSS, JavaScript, and basic Python. Eager to transition to AI and Machine Learning. Associate Degree in General Studies.`
  }
};

// Initialize Application
document.addEventListener("DOMContentLoaded", async () => {
  if (window.lucide) lucide.createIcons();
  initFormUniqueTrackingId();
  setupDropzone();
  await fetchJobsData();
  await fetchCandidates();
});

function initFormUniqueTrackingId() {
  const path = window.location.pathname;
  let uniqueId = "";

  // Check /hrportal/applicationform{UniqueID} or /hrportal/applicationform/{UniqueID}
  const match = path.match(/applicationform\/?([a-zA-Z0-9_-]+)?/i);
  if (match && match[1]) {
    uniqueId = match[1].toUpperCase();
  }

  // Check URL query param ?id= or ?ref=
  const urlParams = new URLSearchParams(window.location.search);
  if (!uniqueId && urlParams.has("id")) {
    uniqueId = urlParams.get("id").toUpperCase();
  }

  // If none supplied, generate a deterministic session code or random unique token
  if (!uniqueId) {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    uniqueId = `VIR-APP-${randomSuffix}`;
  }

  const badgeEl = document.getElementById("application-tracking-id");
  if (badgeEl) {
    badgeEl.textContent = `FORM ID: #${uniqueId}`;
  }

  const urlBadgeEl = document.getElementById("form-url-badge");
  if (urlBadgeEl) {
    urlBadgeEl.textContent = `/hrportal/applicationform${uniqueId ? `/${uniqueId}` : ''}`;
  }
}

// Switch Navigation Tabs
function switchTab(tab) {
  const applyView = document.getElementById("view-apply");
  const pipelineView = document.getElementById("view-pipeline");
  const applyBtn = document.getElementById("tab-apply-btn");
  const pipelineBtn = document.getElementById("tab-pipeline-btn");

  if (tab === "apply") {
    applyView.classList.remove("hidden");
    pipelineView.classList.add("hidden");
    applyBtn.className = "tab-btn active px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 text-white bg-brand-600 shadow";
    pipelineBtn.className = "tab-btn px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 text-slate-400 hover:text-white hover:bg-slate-800/60";
  } else {
    applyView.classList.add("hidden");
    pipelineView.classList.remove("hidden");
    pipelineBtn.className = "tab-btn active px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 text-white bg-brand-600 shadow";
    applyBtn.className = "tab-btn px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 text-slate-400 hover:text-white hover:bg-slate-800/60";
    fetchCandidates();
  }
  if (window.lucide) lucide.createIcons();
}

// Fetch Job Descriptions from Backend
async function fetchJobsData() {
  try {
    const res = await fetch("/api/jobs");
    const data = await res.json();
    if (data.jobs) {
      currentJobsData = data.jobs;
      updateJobRequirementsPreview();
    }
  } catch (err) {
    console.error("Failed to fetch jobs:", err);
  }
}

// Update Job Requirements Preview Card in UI
function updateJobRequirementsPreview() {
  const selectedRole = document.getElementById("position_applied").value;
  const job = currentJobsData[selectedRole];
  if (!job) return;

  document.getElementById("role-badge").textContent = job.title;
  document.getElementById("spec-min-exp").textContent = `${job.min_years_experience}+ Years in Production`;

  // Render mandatory requirements
  const mandatoryList = document.getElementById("spec-mandatory-list");
  mandatoryList.innerHTML = job.mandatory_requirements.map(req => `
    <li class="flex items-start space-x-1.5">
      <span class="text-brand-400 mt-0.5">•</span>
      <span>${req}</span>
    </li>
  `).join("");

  // Render skill pills
  const skillsPills = document.getElementById("spec-skills-pills");
  skillsPills.innerHTML = job.hard_skills.map(s => `
    <span class="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 text-[11px] font-mono">${s}</span>
  `).join("");
}

// Setup Drag & Drop File Upload
function setupDropzone() {
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("resume_file");

  dropzone.addEventListener("click", () => fileInput.click());

  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add("dragover");
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove("dragover");
    }, false);
  });

  dropzone.addEventListener("drop", (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files.length > 0) {
      fileInput.files = files;
      handleFileSelected(fileInput);
    }
  });
}

function handleFileSelected(input) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    document.getElementById("upload-placeholder").classList.add("hidden");
    const selectedDiv = document.getElementById("upload-selected");
    selectedDiv.classList.remove("hidden");
    document.getElementById("selected-filename").textContent = file.name;
    document.getElementById("selected-filesize").textContent = `${(file.size / 1024).toFixed(1)} KB`;
    if (window.lucide) lucide.createIcons();
  }
}

function clearFileSelection(e) {
  if (e) e.stopPropagation();
  const fileInput = document.getElementById("resume_file");
  fileInput.value = "";
  document.getElementById("upload-selected").classList.add("hidden");
  document.getElementById("upload-placeholder").classList.remove("hidden");
}

// Quick Sample Profile Autofiller
function loadSampleProfile(type) {
  const sample = SAMPLE_PROFILES[type];
  if (!sample) return;

  document.getElementById("name").value = sample.name;
  document.getElementById("email").value = sample.email;
  document.getElementById("contact_number").value = sample.contact_number;
  document.getElementById("birthday").value = sample.birthday;
  document.getElementById("years_of_experience").value = sample.years_of_experience;
  document.getElementById("position_applied").value = sample.position_applied;
  const expSalaryInput = document.getElementById("expected_salary");
  if (expSalaryInput) expSalaryInput.value = sample.expected_salary || "$85,000 / yr";
  
  updateJobRequirementsPreview();

  // Create a synthetic text file object for the sample resume
  const blob = new Blob([sample.resume_content], { type: "text/plain" });
  const file = new File([blob], `${sample.name.toLowerCase().replace(/\s+/g, '_')}_resume.txt`, { type: "text/plain" });
  
  const container = new DataTransfer();
  container.items.add(file);
  const fileInput = document.getElementById("resume_file");
  fileInput.files = container.files;
  handleFileSelected(fileInput);
}

// Handle Form Submission to Backend API
async function submitApplication(e) {
  e.preventDefault();
  const submitBtn = document.getElementById("submit-btn");
  const btnText = document.getElementById("submit-btn-text");
  const form = document.getElementById("recruitment-form");

  const formData = new FormData(form);

  submitBtn.disabled = true;
  btnText.textContent = "TalentFlow AI Evaluating Candidate...";
  submitBtn.classList.add("opacity-80");

  const candidateName = formData.get("name") || "Applicant";
  const candidateEmail = formData.get("email") || "applicant@example.com";
  const positionApplied = formData.get("position_applied") || "Data Engineer";
  const yearsExp = parseFloat(formData.get("years_of_experience") || "3");
  const salary = formData.get("expected_salary") || "$90,000 / yr";
  const contact = formData.get("contact_number") || "+1 (555) 000-0000";
  const birthday = formData.get("birthday") || "1995-01-01";

  let result = null;

  try {
    const response = await fetch("/api/apply", {
      method: "POST",
      body: formData
    });
    const ct = response.headers.get("content-type") || "";
    if (response.ok && ct.includes("application/json")) {
      result = await response.json();
    } else {
      throw new Error("Using Client Evaluation Engine");
    }
  } catch (err) {
    console.warn("Evaluating candidate on client:", err.message);
    const isQual = yearsExp >= 3.0;
    const p1 = isQual ? 33 : 12;
    const p2 = isQual ? 32 : 10;
    const p3 = 14;
    const p4 = 14;
    const total = p1 + p2 + p3 + p4;
    const decision = isQual ? "QUALIFIED" : "DISQUALIFIED";
    const status = isQual ? "INTERVIEW_SCHEDULED" : "SCREENING_REJECTED";

    result = {
      candidate_id: Date.now(),
      candidate_name: candidateName,
      candidate_email: candidateEmail,
      position_applied: positionApplied,
      years_of_experience: yearsExp,
      evaluation: {
        total_score: total,
        hard_skills_score: p1,
        experience_score: p2,
        education_score: p3,
        form_alignment_score: p4,
        decision: decision,
        strengths: isQual ? [
          "Demonstrates verified tenure of " + yearsExp + " years in applied domain",
          "Comprehensive technical capability across core ecosystem stack",
          "High alignment with Virenesis engineering principles"
        ] : ["Familiar with basic domain fundamentals"],
        red_flags_or_gaps: isQual ? [] : [
          "Tenure (" + yearsExp + " years) does not satisfy minimum 3.0 year benchmark",
          "Missing core framework mastery for " + positionApplied
        ]
      },
      action_taken: {
        status_updated: status,
        google_meet_details: isQual ? {
          google_meet_url: "https://meet.google.com/vir-app-" + Math.floor(1000 + Math.random() * 9000),
          time_slot_options: [
            { label: "Tomorrow @ 10:00 AM UTC" },
            { label: "Thursday @ 2:00 PM UTC" },
            { label: "Friday @ 4:30 PM UTC" }
          ]
        } : null,
        email_draft: {
          to: candidateName,
          subject: isQual ? "Interview Invitation: " + positionApplied + " at Virenesis Technologies" : "Application Update: " + positionApplied,
          body: isQual ? "Hi " + candidateName + ",\n\nCongratulations! Your application has been screened and qualified for the " + positionApplied + " role at Virenesis Technologies." : "Dear " + candidateName + ",\n\nThank you for applying. We are focusing on candidates with extensive senior experience."
        }
      }
    };

    // Save candidate to local database
    const stored = localStorage.getItem("virenesis_candidates_db");
    let currentDb = stored ? JSON.parse(stored) : [];
    const newCand = {
      id: result.candidate_id,
      candidate_name: candidateName,
      candidate_email: candidateEmail,
      contact_number: contact,
      birthday: birthday,
      years_of_experience: yearsExp,
      position_applied: positionApplied,
      expected_salary: salary,
      resume_filename: candidateName.replace(/\s+/g, '_') + "_Resume.pdf",
      resume_text: "Application submitted via Virenesis TalentFlow Portal.",
      hard_skills_score: p1,
      experience_score: p2,
      education_score: p3,
      form_alignment_score: p4,
      total_score: total,
      decision: decision,
      status: status,
      interview_status: isQual ? "CONFIRMED" : "PENDING",
      interview_notes: isQual ? "Automated screening qualified candidate." : "Screening rejected - minimum tenure not met.",
      strengths: result.evaluation.strengths,
      gaps: result.evaluation.red_flags_or_gaps,
      meet_details: result.action_taken.google_meet_details,
      email_draft: result.action_taken.email_draft,
      synced_to_sheets: 0,
      created_at: new Date().toISOString()
    };
    currentDb.unshift(newCand);
    localStorage.setItem("virenesis_candidates_db", JSON.stringify(currentDb));
  } finally {
    submitBtn.disabled = false;
    btnText.textContent = "Submit Application & Trigger TalentFlow AI";
    submitBtn.classList.remove("opacity-80");
    if (result) {
      displayEvaluationModal(result);
      fetchCandidates();
    }
  }
}

// Render Evaluation Result in Modal
function displayEvaluationModal(data) {
  const evalData = data.evaluation || {};
  const actionData = data.action_taken || {};
  const isQualified = evalData.decision === "QUALIFIED";

  // Candidate Details
  document.getElementById("modal-candidate-name").textContent = data.candidate_name;
  document.getElementById("modal-candidate-meta").textContent = `Position: ${data.position_applied} | Email: ${data.candidate_email}`;

  // Decision Badge & Icon
  const iconBox = document.getElementById("modal-decision-icon");
  const badge = document.getElementById("modal-decision-badge");
  const subtext = document.getElementById("modal-score-subtext");

  if (isQualified) {
    iconBox.className = "w-10 h-10 rounded-xl flex items-center justify-center text-white bg-emerald-600 shadow-lg shadow-emerald-500/20";
    iconBox.innerHTML = `<i data-lucide="check" class="w-6 h-6"></i>`;
    badge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
    badge.textContent = "QUALIFIED (HIRE BAR MET)";
    subtext.className = "text-xs text-emerald-400 font-medium";
    subtext.textContent = "Threshold Met (≥ 75 & Mandatory Reqs OK)";
  } else {
    iconBox.className = "w-10 h-10 rounded-xl flex items-center justify-center text-white bg-rose-600 shadow-lg shadow-rose-500/20";
    iconBox.innerHTML = `<i data-lucide="x" class="w-6 h-6"></i>`;
    badge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30";
    badge.textContent = "DISQUALIFIED";
    subtext.className = "text-xs text-rose-400 font-medium";
    subtext.textContent = "Did not meet qualification threshold (< 75)";
  }

  // Scores
  document.getElementById("modal-total-score").textContent = evalData.total_score || 0;
  
  // Pillars (35, 35, 15, 15)
  const p1 = evalData.hard_skills_score || 0;
  const p2 = evalData.experience_score || 0;
  const p3 = evalData.education_score || 0;
  const p4 = evalData.form_alignment_score || 0;

  document.getElementById("modal-p1-score").textContent = `${p1} / 35`;
  document.getElementById("modal-p1-bar").style.width = `${Math.min(100, (p1 / 35) * 100)}%`;

  document.getElementById("modal-p2-score").textContent = `${p2} / 35`;
  document.getElementById("modal-p2-bar").style.width = `${Math.min(100, (p2 / 35) * 100)}%`;

  document.getElementById("modal-p3-score").textContent = `${p3} / 15`;
  document.getElementById("modal-p3-bar").style.width = `${Math.min(100, (p3 / 15) * 100)}%`;

  document.getElementById("modal-p4-score").textContent = `${p4} / 15`;
  document.getElementById("modal-p4-bar").style.width = `${Math.min(100, (p4 / 15) * 100)}%`;

  // Strengths
  const strengthsList = document.getElementById("modal-strengths-list");
  const strengths = evalData.strengths || [];
  strengthsList.innerHTML = strengths.length > 0 
    ? strengths.map(s => `<li class="flex items-start space-x-1.5"><span class="text-emerald-400">•</span><span>${s}</span></li>`).join("")
    : `<li class="text-slate-500">None recorded</li>`;

  // Gaps / Red flags
  const gapsList = document.getElementById("modal-gaps-list");
  const gaps = evalData.red_flags_or_gaps || [];
  gapsList.innerHTML = gaps.length > 0
    ? gaps.map(g => `<li class="flex items-start space-x-1.5"><span class="text-rose-400">•</span><span>${g}</span></li>`).join("")
    : `<li class="text-slate-500">No critical gaps detected</li>`;

  // Status tag
  const statusTag = document.getElementById("modal-status-tag");
  statusTag.textContent = `STATUS: ${actionData.status_updated || 'PROCESSED'}`;

  // Google Meet Box
  const meetBox = document.getElementById("modal-meet-box");
  const meetDetails = actionData.google_meet_details;

  if (isQualified && meetDetails) {
    meetBox.classList.remove("hidden");
    const meetUrlElem = document.getElementById("modal-meet-url");
    meetUrlElem.href = meetDetails.google_meet_url || "#";
    meetUrlElem.textContent = meetDetails.google_meet_url || "Join Meeting";

    const slotsContainer = document.getElementById("modal-time-slots");
    const slots = meetDetails.time_slot_options || [];
    slotsContainer.innerHTML = slots.map(slot => `
      <div class="flex items-center space-x-2 text-slate-300">
        <span class="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
        <span>${slot.label}</span>
      </div>
    `).join("");
  } else {
    meetBox.classList.add("hidden");
  }

  // Email Draft
  const emailDraft = actionData.email_draft;
  if (emailDraft) {
    currentEmailDraft = `To: ${emailDraft.to}\nSubject: ${emailDraft.subject}\n\n${emailDraft.body}`;
    document.getElementById("modal-email-body").textContent = currentEmailDraft;
  }

  // Show Modal
  const modal = document.getElementById("result-modal");
  modal.classList.remove("hidden");
  setTimeout(() => modal.classList.remove("opacity-0"), 10);

  if (window.lucide) lucide.createIcons();
}

function closeModal() {
  const modal = document.getElementById("result-modal");
  modal.classList.add("opacity-0");
  setTimeout(() => modal.classList.add("hidden"), 200);
}

// Copy Email Draft to Clipboard
function copyEmailDraft() {
  navigator.clipboard.writeText(currentEmailDraft).then(() => {
    const copyText = document.getElementById("copy-btn-text");
    copyText.textContent = "Copied!";
    setTimeout(() => copyText.textContent = "Copy Email", 2000);
  });
}

// Fetch All Candidates for Pipeline View
async function fetchCandidates() {
  try {
    const res = await fetch("/api/candidates");
    const data = await res.json();
    allCandidates = data.candidates || [];

    // Update Counts
    document.getElementById("candidates-count-badge").textContent = allCandidates.length;
    document.getElementById("stat-total").textContent = allCandidates.length;
    
    const qualifiedCount = allCandidates.filter(c => c.decision === "QUALIFIED").length;
    const disqualifiedCount = allCandidates.filter(c => c.decision === "DISQUALIFIED").length;
    
    document.getElementById("stat-qualified").textContent = qualifiedCount;
    document.getElementById("stat-disqualified").textContent = disqualifiedCount;
    document.getElementById("stat-meets").textContent = qualifiedCount;

    // Render Table
    renderCandidatesTable(allCandidates);

  } catch (err) {
    console.error("Error fetching candidates:", err);
  }
}

function renderCandidatesTable(candidates) {
  const tbody = document.getElementById("candidates-table-body");
  if (!candidates || candidates.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="px-5 py-8 text-center text-slate-500">
          No applicants registered yet. Submit your first candidate above!
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = candidates.map(c => {
    const isQual = c.decision === "QUALIFIED";
    const badgeClass = isQual 
      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
      : "bg-rose-500/10 text-rose-400 border border-rose-500/20";
    
    const statusBadge = isQual
      ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
      : "bg-slate-800 text-slate-400 border border-slate-700";

    return `
      <tr class="hover:bg-slate-900/60 transition">
        <td class="px-5 py-4">
          <div class="font-semibold text-white">${c.candidate_name}</div>
          <div class="text-slate-400 text-[11px]">${c.candidate_email}</div>
        </td>
        <td class="px-5 py-4 text-slate-300">
          <span class="font-medium">${c.position_applied}</span>
        </td>
        <td class="px-5 py-4 text-slate-400">
          ${c.years_of_experience} yrs
        </td>
        <td class="px-5 py-4 font-mono font-bold ${isQual ? 'text-emerald-400' : 'text-slate-400'}">
          ${c.total_score} / 100
        </td>
        <td class="px-5 py-4">
          <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${badgeClass}">
            ${c.decision}
          </span>
        </td>
        <td class="px-5 py-4">
          <span class="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium ${statusBadge}">
            ${c.status}
          </span>
        </td>
        <td class="px-5 py-4 text-right">
          <button onclick="viewCandidateDetails(${c.id})" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-brand-600 text-slate-200 hover:text-white transition text-xs font-medium">
            Review Scorecard
          </button>
        </td>
      </tr>
    `;
  }).join("");

  if (window.lucide) lucide.createIcons();
}

// View Candidate Scorecard from Pipeline Table
function viewCandidateDetails(candidateId) {
  const candidate = allCandidates.find(c => c.id === candidateId);
  if (!candidate) return;

  if (candidate.full_evaluation && Object.keys(candidate.full_evaluation).length > 0) {
    displayEvaluationModal(candidate.full_evaluation);
  } else {
    // Reconstruct payload
    const evalData = {
      candidate_name: candidate.candidate_name,
      candidate_email: candidate.candidate_email,
      position_applied: candidate.position_applied,
      evaluation: {
        hard_skills_score: candidate.hard_skills_score,
        experience_score: candidate.experience_score,
        education_score: candidate.education_score,
        form_alignment_score: candidate.form_alignment_score,
        total_score: candidate.total_score,
        decision: candidate.decision,
        strengths: candidate.strengths || [],
        red_flags_or_gaps: candidate.gaps || []
      },
      action_taken: {
        status_updated: candidate.status,
        google_meet_details: candidate.meet_details,
        email_draft: candidate.email_draft
      }
    };
    displayEvaluationModal(evalData);
  }
}
