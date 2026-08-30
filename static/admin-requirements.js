// Role Requirements & Qualification Criteria Logic

let allJobRequirements = {};
let currentCategory = "ALL";
let currentSearchQuery = "";

// Role Metadata & Visual Mapping
const ROLE_METADATA = {
  "Data Engineer": {
    category: "ENGINEERING",
    role_slug: "data-engineer",
    icon: "database",
    accentColor: "cyan",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    screeningTips: "Look for strong SQL transformations, Spark/Airflow DAG implementations, and experience in cloud data warehouses (BigQuery/Snowflake). Experience in distributed pipeline optimization is strongly favored."
  },
  "AI Specialist": {
    category: "ENGINEERING",
    role_slug: "ai-specialist",
    icon: "brain-circuit",
    accentColor: "indigo",
    badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
    screeningTips: "Look for hands-on fine-tuning (PyTorch, Transformers), RAG architecture implementations with Vector DBs (Chroma/Pinecone), and production deployment of agentic workflows."
  },
  "Data Analyst": {
    category: "ANALYTICS",
    role_slug: "data-analyst",
    icon: "line-chart",
    accentColor: "amber",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    screeningTips: "Look for complex SQL aggregations (window functions, CTEs), BI dashboard creation (Tableau/Power BI), exploratory statistical analysis in Python/R, and demonstrated business storytelling."
  },
  "Virtual Assistant": {
    category: "OPERATIONS",
    role_slug: "virtual-assistant",
    icon: "headset",
    accentColor: "emerald",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    screeningTips: "Look for high attention to detail, proactive executive communication, Google Workspace / MS Office calendar coordination, and project tool management (ClickUp, Notion, Asana)."
  },
  "Bookkeeping": {
    category: "OPERATIONS",
    role_slug: "bookkeeping",
    icon: "calculator",
    accentColor: "purple",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    screeningTips: "Look for certified proficiency in QuickBooks/Xero/NetSuite, general ledger reconciliation, audit-readiness, financial reporting (P&L, Balance Sheet), and advanced spreadsheet modeling."
  }
};

document.addEventListener("DOMContentLoaded", async () => {
  if (window.lucide) lucide.createIcons();
  await fetchJobRequirements();
});

// Fetch Role Criteria from Backend API
async function fetchJobRequirements() {
  try {
    const res = await fetch("/api/hrportal/talentairflow/job-requirements");
    const ct = res.headers.get("content-type") || "";
    if (res.ok && ct.includes("application/json")) {
      const data = await res.json();
      allJobRequirements = data.roles || {"Data Engineer":{"title":"Data Engineer","role_slug":"data-engineer","department":"Data Platform & Engineering","min_years_experience":3,"min_experience_years":3,"mandatory_requirements":["Proficiency in Python or Scala","Strong SQL and data modeling expertise","Hands-on experience with modern data pipelines (e.g., Airflow, Spark, dbt, or Kafka)","Cloud data warehouse experience (e.g., BigQuery, Snowflake, or Redshift)"],"hard_skills":["Python","SQL","Spark","Airflow","Kafka","dbt","PostgreSQL","BigQuery","Snowflake","AWS/GCP/Azure","Docker","Data Warehousing","ETL/ELT"],"preferred_education":["Computer Science","Software Engineering","Information Technology","Data Science","Mathematics"],"culture_alignment_keywords":["scalability","pipeline optimization","data quality","cross-functional collaboration","agile","documentation"],"rubric":{"hard_skills":{"weight":35,"desc":"Hands-on mastery of Python, SQL, Spark DAGs, Airflow orchestration, and distributed cloud warehouses."},"experience":{"weight":35,"desc":"Minimum 3.0+ years architecting data lakehouses, ETL/ELT pipelines, and query optimization."},"education":{"weight":15,"desc":"Degree in Computer Science / Engineering or verified certifications (GCP PDE / Databricks)."},"culture":{"weight":15,"desc":"Autonomous problem solving, production observability, and alignment with Virenesis engineering principles."}}},"AI Specialist":{"title":"AI Specialist","role_slug":"ai-specialist","department":"Artificial Intelligence & Machine Learning","min_years_experience":3,"min_experience_years":3,"mandatory_requirements":["Strong programming skills in Python","Demonstrated experience building and fine-tuning LLMs, NLP, or Computer Vision models","Expertise with ML frameworks (PyTorch, TensorFlow, or Hugging Face Transformers)","Experience with Vector Databases, RAG pipelines, or Agentic AI architectures"],"hard_skills":["Python","PyTorch","TensorFlow","Hugging Face","Transformers","RAG","LangChain","LlamaIndex","Vector DBs (Chroma, Pinecone, Qdrant)","FastAPI","Docker","MLOps","LLMs"],"preferred_education":["Computer Science","Artificial Intelligence","Machine Learning","Mathematics","Statistics","Robotics"],"culture_alignment_keywords":["innovation","autonomous problem solving","research-to-production","experimentation","ethical AI","mentorship"],"rubric":{"hard_skills":{"weight":35,"desc":"Deep proficiency in LLM fine-tuning, RAG retrieval pipelines, Vector indexing, and agent orchestration."},"experience":{"weight":35,"desc":"Minimum 3.0+ years deploying research-to-production AI models and high-throughput inference endpoints."},"education":{"weight":15,"desc":"Advanced degree in AI / CS or demonstrable research publications / open-source contributions."},"culture":{"weight":15,"desc":"Fast experimentation velocity, algorithmic rigor, and focus on autonomous agent architecture."}}},"Data Analyst":{"title":"Data Analyst","role_slug":"data-analyst","department":"Business Intelligence & Analytics","min_years_experience":2,"min_experience_years":2,"mandatory_requirements":["Advanced SQL querying and aggregation skills","Proficiency with BI & Visualization tools (e.g., Tableau, Power BI, Looker, or Metabase)","Python or R for exploratory data analysis and statistical modeling","Demonstrated experience presenting actionable business insights to stakeholders"],"hard_skills":["SQL","Python","R","Tableau","Power BI","Looker","Excel","Statistics","Data Visualization","Cohort Analysis","A/B Testing","KPI Dashboards","Data Storytelling"],"preferred_education":["Statistics","Economics","Business Analytics","Computer Science","Mathematics","Finance"],"culture_alignment_keywords":["stakeholder communication","business acumen","data curiosity","attention to detail","storytelling","proactivity"],"rubric":{"hard_skills":{"weight":35,"desc":"Complex SQL query development, BI dashboard construction, statistical variance testing, and Python analysis."},"experience":{"weight":35,"desc":"Minimum 2.0+ years delivering executive business intelligence reports and revenue attribution models."},"education":{"weight":15,"desc":"Degree in Quantitative Discipline or Certified Data Analyst credential."},"culture":{"weight":15,"desc":"Executive stakeholder communication, data storytelling, and conversion of raw metrics into strategic decisions."}}},"Virtual Assistant":{"title":"Virtual Assistant","role_slug":"virtual-assistant","department":"Operations & Executive Support","min_years_experience":1,"min_experience_years":1,"mandatory_requirements":["Proficiency in executive calendar and email management (Google Workspace, MS Office)","Demonstrated administrative assistance, customer support, or data entry experience","Strong written and verbal English communication skills","Experience with project management tools (e.g., Notion, Trello, Asana, or ClickUp)"],"hard_skills":["Google Workspace","Gmail","Google Calendar","Microsoft Office","Excel","Asana","Trello","ClickUp","Notion","Slack","Zoom","Customer Support","Data Entry","Email Management","Scheduling","CRM"],"preferred_education":["Business Administration","Communications","Information Technology","Office Administration","Liberal Arts"],"culture_alignment_keywords":["proactivity","time management","organization","confidentiality","attention to detail","resourcefulness"],"rubric":{"hard_skills":{"weight":35,"desc":"Proficiency in modern collaboration platforms, travel booking, scheduling algorithms, and inbox zero management."},"experience":{"weight":35,"desc":"Minimum 1.0+ years supporting C-level executives or managing operational workflows in remote teams."},"education":{"weight":15,"desc":"Formal degree or verified certifications in executive administration."},"culture":{"weight":15,"desc":"Proactive follow-through, confidential information handling, and impeccable punctuality."}}},"Bookkeeping":{"title":"Bookkeeping","role_slug":"bookkeeping","department":"Finance & Accounting","min_years_experience":2,"min_experience_years":2,"mandatory_requirements":["Hands-on experience with accounting software (QuickBooks, Xero, Wave, or NetSuite)","Proficiency in bank reconciliation, accounts payable (AP), and accounts receivable (AR)","Solid understanding of General Ledger and financial statement preparation (P&L, Balance Sheet)","Advanced Excel spreadsheet proficiency (Pivot Tables, VLOOKUP/XLOOKUP, formulas)"],"hard_skills":["QuickBooks","Xero","NetSuite","Excel","Bank Reconciliation","Accounts Payable","Accounts Receivable","General Ledger","Payroll","Invoicing","Tax Preparation","Financial Reporting","P&L","Bookkeeping"],"preferred_education":["Accountancy","Finance","Business Administration","Commerce","Economics"],"culture_alignment_keywords":["accuracy","integrity","financial compliance","audit-readiness","analytical precision","timeliness"],"rubric":{"hard_skills":{"weight":35,"desc":"Mastery of QuickBooks/Xero, journal entries, balance sheet balancing, bank reconciliation, and spreadsheet modeling."},"experience":{"weight":35,"desc":"Minimum 2.0+ years maintaining full-cycle bookkeeping for enterprise or agency operations."},"education":{"weight":15,"desc":"Accounting/Finance degree or Certified Professional Bookkeeper designation."},"culture":{"weight":15,"desc":"Zero-defect financial discipline, strict compliance with GAAP/IFRS guidelines, and confidentiality."}}}};
    } else {
      allJobRequirements = {"Data Engineer":{"title":"Data Engineer","role_slug":"data-engineer","department":"Data Platform & Engineering","min_years_experience":3,"min_experience_years":3,"mandatory_requirements":["Proficiency in Python or Scala","Strong SQL and data modeling expertise","Hands-on experience with modern data pipelines (e.g., Airflow, Spark, dbt, or Kafka)","Cloud data warehouse experience (e.g., BigQuery, Snowflake, or Redshift)"],"hard_skills":["Python","SQL","Spark","Airflow","Kafka","dbt","PostgreSQL","BigQuery","Snowflake","AWS/GCP/Azure","Docker","Data Warehousing","ETL/ELT"],"preferred_education":["Computer Science","Software Engineering","Information Technology","Data Science","Mathematics"],"culture_alignment_keywords":["scalability","pipeline optimization","data quality","cross-functional collaboration","agile","documentation"],"rubric":{"hard_skills":{"weight":35,"desc":"Hands-on mastery of Python, SQL, Spark DAGs, Airflow orchestration, and distributed cloud warehouses."},"experience":{"weight":35,"desc":"Minimum 3.0+ years architecting data lakehouses, ETL/ELT pipelines, and query optimization."},"education":{"weight":15,"desc":"Degree in Computer Science / Engineering or verified certifications (GCP PDE / Databricks)."},"culture":{"weight":15,"desc":"Autonomous problem solving, production observability, and alignment with Virenesis engineering principles."}}},"AI Specialist":{"title":"AI Specialist","role_slug":"ai-specialist","department":"Artificial Intelligence & Machine Learning","min_years_experience":3,"min_experience_years":3,"mandatory_requirements":["Strong programming skills in Python","Demonstrated experience building and fine-tuning LLMs, NLP, or Computer Vision models","Expertise with ML frameworks (PyTorch, TensorFlow, or Hugging Face Transformers)","Experience with Vector Databases, RAG pipelines, or Agentic AI architectures"],"hard_skills":["Python","PyTorch","TensorFlow","Hugging Face","Transformers","RAG","LangChain","LlamaIndex","Vector DBs (Chroma, Pinecone, Qdrant)","FastAPI","Docker","MLOps","LLMs"],"preferred_education":["Computer Science","Artificial Intelligence","Machine Learning","Mathematics","Statistics","Robotics"],"culture_alignment_keywords":["innovation","autonomous problem solving","research-to-production","experimentation","ethical AI","mentorship"],"rubric":{"hard_skills":{"weight":35,"desc":"Deep proficiency in LLM fine-tuning, RAG retrieval pipelines, Vector indexing, and agent orchestration."},"experience":{"weight":35,"desc":"Minimum 3.0+ years deploying research-to-production AI models and high-throughput inference endpoints."},"education":{"weight":15,"desc":"Advanced degree in AI / CS or demonstrable research publications / open-source contributions."},"culture":{"weight":15,"desc":"Fast experimentation velocity, algorithmic rigor, and focus on autonomous agent architecture."}}},"Data Analyst":{"title":"Data Analyst","role_slug":"data-analyst","department":"Business Intelligence & Analytics","min_years_experience":2,"min_experience_years":2,"mandatory_requirements":["Advanced SQL querying and aggregation skills","Proficiency with BI & Visualization tools (e.g., Tableau, Power BI, Looker, or Metabase)","Python or R for exploratory data analysis and statistical modeling","Demonstrated experience presenting actionable business insights to stakeholders"],"hard_skills":["SQL","Python","R","Tableau","Power BI","Looker","Excel","Statistics","Data Visualization","Cohort Analysis","A/B Testing","KPI Dashboards","Data Storytelling"],"preferred_education":["Statistics","Economics","Business Analytics","Computer Science","Mathematics","Finance"],"culture_alignment_keywords":["stakeholder communication","business acumen","data curiosity","attention to detail","storytelling","proactivity"],"rubric":{"hard_skills":{"weight":35,"desc":"Complex SQL query development, BI dashboard construction, statistical variance testing, and Python analysis."},"experience":{"weight":35,"desc":"Minimum 2.0+ years delivering executive business intelligence reports and revenue attribution models."},"education":{"weight":15,"desc":"Degree in Quantitative Discipline or Certified Data Analyst credential."},"culture":{"weight":15,"desc":"Executive stakeholder communication, data storytelling, and conversion of raw metrics into strategic decisions."}}},"Virtual Assistant":{"title":"Virtual Assistant","role_slug":"virtual-assistant","department":"Operations & Executive Support","min_years_experience":1,"min_experience_years":1,"mandatory_requirements":["Proficiency in executive calendar and email management (Google Workspace, MS Office)","Demonstrated administrative assistance, customer support, or data entry experience","Strong written and verbal English communication skills","Experience with project management tools (e.g., Notion, Trello, Asana, or ClickUp)"],"hard_skills":["Google Workspace","Gmail","Google Calendar","Microsoft Office","Excel","Asana","Trello","ClickUp","Notion","Slack","Zoom","Customer Support","Data Entry","Email Management","Scheduling","CRM"],"preferred_education":["Business Administration","Communications","Information Technology","Office Administration","Liberal Arts"],"culture_alignment_keywords":["proactivity","time management","organization","confidentiality","attention to detail","resourcefulness"],"rubric":{"hard_skills":{"weight":35,"desc":"Proficiency in modern collaboration platforms, travel booking, scheduling algorithms, and inbox zero management."},"experience":{"weight":35,"desc":"Minimum 1.0+ years supporting C-level executives or managing operational workflows in remote teams."},"education":{"weight":15,"desc":"Formal degree or verified certifications in executive administration."},"culture":{"weight":15,"desc":"Proactive follow-through, confidential information handling, and impeccable punctuality."}}},"Bookkeeping":{"title":"Bookkeeping","role_slug":"bookkeeping","department":"Finance & Accounting","min_years_experience":2,"min_experience_years":2,"mandatory_requirements":["Hands-on experience with accounting software (QuickBooks, Xero, Wave, or NetSuite)","Proficiency in bank reconciliation, accounts payable (AP), and accounts receivable (AR)","Solid understanding of General Ledger and financial statement preparation (P&L, Balance Sheet)","Advanced Excel spreadsheet proficiency (Pivot Tables, VLOOKUP/XLOOKUP, formulas)"],"hard_skills":["QuickBooks","Xero","NetSuite","Excel","Bank Reconciliation","Accounts Payable","Accounts Receivable","General Ledger","Payroll","Invoicing","Tax Preparation","Financial Reporting","P&L","Bookkeeping"],"preferred_education":["Accountancy","Finance","Business Administration","Commerce","Economics"],"culture_alignment_keywords":["accuracy","integrity","financial compliance","audit-readiness","analytical precision","timeliness"],"rubric":{"hard_skills":{"weight":35,"desc":"Mastery of QuickBooks/Xero, journal entries, balance sheet balancing, bank reconciliation, and spreadsheet modeling."},"experience":{"weight":35,"desc":"Minimum 2.0+ years maintaining full-cycle bookkeeping for enterprise or agency operations."},"education":{"weight":15,"desc":"Accounting/Finance degree or Certified Professional Bookkeeper designation."},"culture":{"weight":15,"desc":"Zero-defect financial discipline, strict compliance with GAAP/IFRS guidelines, and confidentiality."}}}};
    }
  } catch (err) {
    console.warn("Using built-in job requirements:", err.message);
    allJobRequirements = {"Data Engineer":{"title":"Data Engineer","role_slug":"data-engineer","department":"Data Platform & Engineering","min_years_experience":3,"min_experience_years":3,"mandatory_requirements":["Proficiency in Python or Scala","Strong SQL and data modeling expertise","Hands-on experience with modern data pipelines (e.g., Airflow, Spark, dbt, or Kafka)","Cloud data warehouse experience (e.g., BigQuery, Snowflake, or Redshift)"],"hard_skills":["Python","SQL","Spark","Airflow","Kafka","dbt","PostgreSQL","BigQuery","Snowflake","AWS/GCP/Azure","Docker","Data Warehousing","ETL/ELT"],"preferred_education":["Computer Science","Software Engineering","Information Technology","Data Science","Mathematics"],"culture_alignment_keywords":["scalability","pipeline optimization","data quality","cross-functional collaboration","agile","documentation"],"rubric":{"hard_skills":{"weight":35,"desc":"Hands-on mastery of Python, SQL, Spark DAGs, Airflow orchestration, and distributed cloud warehouses."},"experience":{"weight":35,"desc":"Minimum 3.0+ years architecting data lakehouses, ETL/ELT pipelines, and query optimization."},"education":{"weight":15,"desc":"Degree in Computer Science / Engineering or verified certifications (GCP PDE / Databricks)."},"culture":{"weight":15,"desc":"Autonomous problem solving, production observability, and alignment with Virenesis engineering principles."}}},"AI Specialist":{"title":"AI Specialist","role_slug":"ai-specialist","department":"Artificial Intelligence & Machine Learning","min_years_experience":3,"min_experience_years":3,"mandatory_requirements":["Strong programming skills in Python","Demonstrated experience building and fine-tuning LLMs, NLP, or Computer Vision models","Expertise with ML frameworks (PyTorch, TensorFlow, or Hugging Face Transformers)","Experience with Vector Databases, RAG pipelines, or Agentic AI architectures"],"hard_skills":["Python","PyTorch","TensorFlow","Hugging Face","Transformers","RAG","LangChain","LlamaIndex","Vector DBs (Chroma, Pinecone, Qdrant)","FastAPI","Docker","MLOps","LLMs"],"preferred_education":["Computer Science","Artificial Intelligence","Machine Learning","Mathematics","Statistics","Robotics"],"culture_alignment_keywords":["innovation","autonomous problem solving","research-to-production","experimentation","ethical AI","mentorship"],"rubric":{"hard_skills":{"weight":35,"desc":"Deep proficiency in LLM fine-tuning, RAG retrieval pipelines, Vector indexing, and agent orchestration."},"experience":{"weight":35,"desc":"Minimum 3.0+ years deploying research-to-production AI models and high-throughput inference endpoints."},"education":{"weight":15,"desc":"Advanced degree in AI / CS or demonstrable research publications / open-source contributions."},"culture":{"weight":15,"desc":"Fast experimentation velocity, algorithmic rigor, and focus on autonomous agent architecture."}}},"Data Analyst":{"title":"Data Analyst","role_slug":"data-analyst","department":"Business Intelligence & Analytics","min_years_experience":2,"min_experience_years":2,"mandatory_requirements":["Advanced SQL querying and aggregation skills","Proficiency with BI & Visualization tools (e.g., Tableau, Power BI, Looker, or Metabase)","Python or R for exploratory data analysis and statistical modeling","Demonstrated experience presenting actionable business insights to stakeholders"],"hard_skills":["SQL","Python","R","Tableau","Power BI","Looker","Excel","Statistics","Data Visualization","Cohort Analysis","A/B Testing","KPI Dashboards","Data Storytelling"],"preferred_education":["Statistics","Economics","Business Analytics","Computer Science","Mathematics","Finance"],"culture_alignment_keywords":["stakeholder communication","business acumen","data curiosity","attention to detail","storytelling","proactivity"],"rubric":{"hard_skills":{"weight":35,"desc":"Complex SQL query development, BI dashboard construction, statistical variance testing, and Python analysis."},"experience":{"weight":35,"desc":"Minimum 2.0+ years delivering executive business intelligence reports and revenue attribution models."},"education":{"weight":15,"desc":"Degree in Quantitative Discipline or Certified Data Analyst credential."},"culture":{"weight":15,"desc":"Executive stakeholder communication, data storytelling, and conversion of raw metrics into strategic decisions."}}},"Virtual Assistant":{"title":"Virtual Assistant","role_slug":"virtual-assistant","department":"Operations & Executive Support","min_years_experience":1,"min_experience_years":1,"mandatory_requirements":["Proficiency in executive calendar and email management (Google Workspace, MS Office)","Demonstrated administrative assistance, customer support, or data entry experience","Strong written and verbal English communication skills","Experience with project management tools (e.g., Notion, Trello, Asana, or ClickUp)"],"hard_skills":["Google Workspace","Gmail","Google Calendar","Microsoft Office","Excel","Asana","Trello","ClickUp","Notion","Slack","Zoom","Customer Support","Data Entry","Email Management","Scheduling","CRM"],"preferred_education":["Business Administration","Communications","Information Technology","Office Administration","Liberal Arts"],"culture_alignment_keywords":["proactivity","time management","organization","confidentiality","attention to detail","resourcefulness"],"rubric":{"hard_skills":{"weight":35,"desc":"Proficiency in modern collaboration platforms, travel booking, scheduling algorithms, and inbox zero management."},"experience":{"weight":35,"desc":"Minimum 1.0+ years supporting C-level executives or managing operational workflows in remote teams."},"education":{"weight":15,"desc":"Formal degree or verified certifications in executive administration."},"culture":{"weight":15,"desc":"Proactive follow-through, confidential information handling, and impeccable punctuality."}}},"Bookkeeping":{"title":"Bookkeeping","role_slug":"bookkeeping","department":"Finance & Accounting","min_years_experience":2,"min_experience_years":2,"mandatory_requirements":["Hands-on experience with accounting software (QuickBooks, Xero, Wave, or NetSuite)","Proficiency in bank reconciliation, accounts payable (AP), and accounts receivable (AR)","Solid understanding of General Ledger and financial statement preparation (P&L, Balance Sheet)","Advanced Excel spreadsheet proficiency (Pivot Tables, VLOOKUP/XLOOKUP, formulas)"],"hard_skills":["QuickBooks","Xero","NetSuite","Excel","Bank Reconciliation","Accounts Payable","Accounts Receivable","General Ledger","Payroll","Invoicing","Tax Preparation","Financial Reporting","P&L","Bookkeeping"],"preferred_education":["Accountancy","Finance","Business Administration","Commerce","Economics"],"culture_alignment_keywords":["accuracy","integrity","financial compliance","audit-readiness","analytical precision","timeliness"],"rubric":{"hard_skills":{"weight":35,"desc":"Mastery of QuickBooks/Xero, journal entries, balance sheet balancing, bank reconciliation, and spreadsheet modeling."},"experience":{"weight":35,"desc":"Minimum 2.0+ years maintaining full-cycle bookkeeping for enterprise or agency operations."},"education":{"weight":15,"desc":"Accounting/Finance degree or Certified Professional Bookkeeper designation."},"culture":{"weight":15,"desc":"Zero-defect financial discipline, strict compliance with GAAP/IFRS guidelines, and confidentiality."}}}};
  }
  
  // Normalize all role requirement items to ensure complete UI population
  Object.keys(allJobRequirements).forEach(roleName => {
    const r = allJobRequirements[roleName];
    const meta = ROLE_METADATA[roleName] || { category: "ENGINEERING", role_slug: roleName.toLowerCase().replace(/\s+/g, '-') };
    r.title = r.title || roleName;
    r.role_slug = r.role_slug || meta.role_slug;
    r.min_years_experience = r.min_years_experience || r.min_experience_years || 2;
    r.hard_skills = r.hard_skills || r.required_skills || [];
    r.preferred_education = r.preferred_education || r.required_education || [];
    r.culture_alignment_keywords = r.culture_alignment_keywords || r.culture_keywords || [];
    r.mandatory_requirements = r.mandatory_requirements || (
      r.rubric ? [
        r.rubric.hard_skills?.desc || "Demonstrated hands-on technical proficiency.",
        r.rubric.experience?.desc || "Minimum years of proven domain experience.",
        r.rubric.education?.desc || "Formal degree or verified industry certifications.",
        r.rubric.culture?.desc || "Autonomous execution and alignment with engineering principles."
      ] : [
        "Demonstrated domain mastery & technical execution",
        "Excellent communication & documentation capabilities"
      ]
    );
  });

  renderRolesList();
}

// Category Tab Filter
function setRoleCategory(category) {
  currentCategory = category;
  
  const buttons = ["ALL", "ENGINEERING", "ANALYTICS", "OPERATIONS"];
  buttons.forEach(cat => {
    const btn = document.getElementById(`cat-btn-${cat}`);
    if (btn) {
      if (cat === category) {
        btn.className = "px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white font-bold transition cursor-pointer";
      } else {
        btn.className = "px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer";
      }
    }
  });

  renderRolesList();
}

// Search Filter
function filterRolesList() {
  currentSearchQuery = (document.getElementById("role-search-input").value || "").toLowerCase().trim();
  renderRolesList();
}

// Render All Role Cards
function renderRolesList() {
  const container = document.getElementById("roles-container");
  const roleKeys = Object.keys(allJobRequirements);

  const filteredKeys = roleKeys.filter(roleName => {
    const role = allJobRequirements[roleName];
    const meta = ROLE_METADATA[roleName] || { category: "ENGINEERING", role_slug: roleName.toLowerCase().replace(/\s+/g, '-') };

    // 1. Category filter
    const matchCategory = (currentCategory === "ALL") || (meta.category === currentCategory);

    // 2. Search query filter
    let matchSearch = true;
    if (currentSearchQuery) {
      const skillsStr = (role.hard_skills || []).join(" ").toLowerCase();
      const reqsStr = (role.mandatory_requirements || []).join(" ").toLowerCase();
      const eduStr = (role.preferred_education || []).join(" ").toLowerCase();
      const cultureStr = (role.culture_alignment_keywords || []).join(" ").toLowerCase();
      const titleStr = (role.title || "").toLowerCase();
      const deptStr = (role.department || "").toLowerCase();

      matchSearch = titleStr.includes(currentSearchQuery) ||
                    deptStr.includes(currentSearchQuery) ||
                    skillsStr.includes(currentSearchQuery) ||
                    reqsStr.includes(currentSearchQuery) ||
                    eduStr.includes(currentSearchQuery) ||
                    cultureStr.includes(currentSearchQuery);
    }

    return matchCategory && matchSearch;
  });

  if (filteredKeys.length === 0) {
    container.innerHTML = `
      <div class="tech-card rounded-2xl p-12 text-center text-slate-400 font-mono text-xs space-y-2">
        <i data-lucide="search-x" class="w-8 h-8 mx-auto text-slate-500 mb-2"></i>
        <p class="font-bold text-white">No roles found matching your search.</p>
        <p class="text-slate-500">Try searching for a different skill, tool, or qualification term.</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  container.innerHTML = filteredKeys.map(roleName => {
    const role = allJobRequirements[roleName];
    const meta = ROLE_METADATA[roleName] || {
      category: "ENGINEERING",
      role_slug: roleName.toLowerCase().replace(/\s+/g, '-'),
      icon: "layers",
      accentColor: "indigo",
      badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
      screeningTips: "Standard applicant evaluation criteria."
    };

    const mandatoriesHtml = (role.mandatory_requirements || []).map(m => `
      <li class="flex items-start space-x-2 text-xs text-slate-200">
        <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
        <span>${escapeHtml(m)}</span>
      </li>
    `).join("");

    const hardSkillsHtml = (role.hard_skills || []).map(skill => `
      <span class="skill-chip px-2.5 py-1 rounded-lg text-xs font-mono text-slate-200 cursor-default">
        ${escapeHtml(skill)}
      </span>
    `).join("");

    const educationHtml = (role.preferred_education || []).map(edu => `
      <span class="px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
        ${escapeHtml(edu)}
      </span>
    `).join("");

    const cultureHtml = (role.culture_alignment_keywords || []).map(k => `
      <span class="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[11px] font-mono">
        #${escapeHtml(k)}
      </span>
    `).join("");

    return `
      <div class="tech-card rounded-2xl p-6 sm:p-7 shadow-xl border border-slate-800 space-y-6">
        
        <!-- Role Header Card -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
          <div class="flex items-center space-x-3.5">
            <div class="w-12 h-12 rounded-xl ${meta.badgeColor} flex items-center justify-center shrink-0">
              <i data-lucide="${meta.icon}" class="w-6 h-6"></i>
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="text-xl font-extrabold text-white tracking-tight">${role.title || roleName}</h2>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${meta.badgeColor}">
                  ${meta.category}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  ⏳ ${role.min_years_experience}+ YRS MIN EXP
                </span>
              </div>
              <p class="text-xs text-slate-400 mt-0.5">${role.department || 'Virenesis Core Team'}</p>
            </div>
          </div>

          <!-- Quick Action Buttons for this Role -->
          <div class="flex items-center space-x-2 font-mono text-xs shrink-0">
            <a href="/assessment/${meta.role_slug}" target="_blank" class="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold transition flex items-center space-x-1.5">
              <i data-lucide="award" class="w-3.5 h-3.5 text-emerald-400"></i>
              <span>Take Exam</span>
            </a>
            <a href="/apply?role=${encodeURIComponent(roleName)}" target="_blank" class="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition flex items-center space-x-1.5 shadow-md shadow-cyan-500/20">
              <i data-lucide="send" class="w-3.5 h-3.5"></i>
              <span>Apply Form</span>
            </a>
          </div>
        </div>

        <!-- 3-Column Specifications Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- Column 1: Mandatory Core Requirements -->
          <div class="space-y-3 bg-[#0b1120] p-4 rounded-xl border border-slate-800/80">
            <div class="flex items-center space-x-2 text-xs font-mono font-bold text-emerald-400">
              <i data-lucide="shield-check" class="w-4 h-4"></i>
              <span>MANDATORY REQUIREMENTS</span>
            </div>
            <ul class="space-y-2.5">
              ${mandatoriesHtml}
            </ul>
          </div>

          <!-- Column 2: Hard Technical Skills & Stack -->
          <div class="space-y-3 bg-[#0b1120] p-4 rounded-xl border border-slate-800/80">
            <div class="flex items-center space-x-2 text-xs font-mono font-bold text-cyan-400">
              <i data-lucide="cpu" class="w-4 h-4"></i>
              <span>REQUIRED HARD SKILLS (35% WEIGHT)</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${hardSkillsHtml}
            </div>
          </div>

          <!-- Column 3: Education & Cultural Fit -->
          <div class="space-y-4 bg-[#0b1120] p-4 rounded-xl border border-slate-800/80">
            
            <!-- Education -->
            <div class="space-y-2">
              <div class="flex items-center space-x-2 text-xs font-mono font-bold text-indigo-400">
                <i data-lucide="graduation-cap" class="w-4 h-4"></i>
                <span>PREFERRED EDUCATION (15%)</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${educationHtml}
              </div>
            </div>

            <!-- Culture Keywords -->
            <div class="space-y-2 pt-2 border-t border-slate-800/80">
              <div class="flex items-center space-x-2 text-xs font-mono font-bold text-purple-400">
                <i data-lucide="sparkles" class="w-4 h-4"></i>
                <span>CULTURAL & OPERATIONAL FIT (15%)</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${cultureHtml}
              </div>
            </div>

          </div>

        </div>

        <!-- AI Screening Benchmark & Application Advice Card -->
        <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5 text-xs font-sans">
          <div class="flex items-center space-x-2 text-indigo-400 font-mono font-bold text-[11px]">
            <i data-lucide="info" class="w-3.5 h-3.5"></i>
            <span>RECRUITER & APPLICANT BENCHMARK ADVICE:</span>
          </div>
          <p class="text-slate-300 leading-relaxed font-sans">
            ${meta.screeningTips}
          </p>
        </div>

      </div>
    `;
  }).join("");

  if (window.lucide) lucide.createIcons();
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
