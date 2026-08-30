/**
 * Reference Questionnaire Client Logic
 */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof lucide !== 'undefined') lucide.createIcons();

  const urlParams = new URLSearchParams(window.location.search);
  const candidateName = urlParams.get("candidate_name") || urlParams.get("candidate") || urlParams.get("name") || "Candidate";
  const position = urlParams.get("position") || urlParams.get("role") || urlParams.get("position_applied") || "Engineering Role";
  const refName = urlParams.get("ref_name") || urlParams.get("reference_name") || urlParams.get("name_ref") || "";

  document.getElementById("display-candidate-name").textContent = candidateName;
  document.getElementById("display-position").textContent = position;
  if (refName) document.getElementById("ref-name").value = refName;
});

async function submitReferenceCheck(e) {
  e.preventDefault();

  const urlParams = new URLSearchParams(window.location.search);
  const candidateId = urlParams.get("cid") || urlParams.get("candidate_id") || urlParams.get("id") || null;
  const candidateName = urlParams.get("candidate_name") || urlParams.get("candidate") || urlParams.get("name") || document.getElementById("display-candidate-name").textContent.trim();

  const q1 = document.querySelector('input[name="q1"]:checked')?.value || "";
  const q2 = document.querySelector('input[name="q2"]:checked')?.value || "";
  const q3 = document.querySelector('input[name="q3"]:checked')?.value || "";
  const q4 = document.querySelector('input[name="q4"]:checked')?.value || "";
  const q5 = document.querySelector('input[name="q5"]:checked')?.value || "";

  const payload = {
    candidate_id: candidateId ? parseInt(candidateId) : null,
    candidate_name: candidateName,
    reference_name: document.getElementById("ref-name").value.trim(),
    relationship: document.getElementById("ref-relationship").value.trim(),
    answers: {
      reliability_and_work_ethic: q1,
      technical_competence: q2,
      integrity_and_conduct: q3,
      teamwork_and_collaboration: q4,
      rehire_recommendation: q5
    },
    additional_comments: document.getElementById("ref-comments").value.trim()
  };

  const btn = document.getElementById("ref-submit-btn");
  btn.disabled = true;
  btn.innerHTML = `<span>Saving Reference Feedback...</span><i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i>`;
  if (typeof lucide !== 'undefined') lucide.createIcons();

  try {
    const res = await fetch("/api/reference-check/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to submit reference questionnaire.");
    }

    const data = await res.json();
    // Update local storage and notify tabs
    try {
      const raw = localStorage.getItem("virenesis_candidates_db");
      if (raw) {
        const list = JSON.parse(raw);
        const cand = list.find(c => String(c.id) === String(payload.candidate_id) || (c.candidate_name && c.candidate_name.toLowerCase() === payload.candidate_name.toLowerCase()));
        if (cand) {
          const refs = cand.reference_feedbacks || [];
          refs.push({
            reference_name: payload.reference_name,
            relationship: payload.relationship,
            answers: payload.answers,
            additional_comments: payload.additional_comments,
            submitted_at: new Date().toISOString()
          });
          cand.reference_feedbacks = refs;
          cand.status = refs.length >= 2 ? "BG_CHECK_COMPLETED" : "BG_CHECK_1_OF_2";
          localStorage.setItem("virenesis_candidates_db", JSON.stringify(list));
          localStorage.setItem("virenesis_last_update", String(Date.now()));
          window.dispatchEvent(new CustomEvent("virenesis_candidate_added", { detail: cand }));
        }
      }
    } catch (e) {}

    document.getElementById("questionnaire-container").classList.add("hidden");
    document.getElementById("ref-success-view").classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
    if (typeof lucide !== 'undefined') lucide.createIcons();

  } catch (err) {
    alert(`Error: ${err.message}`);
    btn.disabled = false;
    btn.innerHTML = `<span>Submit Confidential Reference Evaluation</span><i data-lucide="send" class="w-4 h-4"></i>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}
