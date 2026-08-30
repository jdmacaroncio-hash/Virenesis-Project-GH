/**
 * Background Check Form Client Logic
 */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof lucide !== 'undefined') lucide.createIcons();

  const urlParams = new URLSearchParams(window.location.search);
  const name = urlParams.get("name") || urlParams.get("candidate_name") || urlParams.get("candidate") || "";
  const email = urlParams.get("email") || urlParams.get("candidate_email") || "";
  const position = urlParams.get("position") || urlParams.get("role") || urlParams.get("position_applied") || "";
  const phone = urlParams.get("phone") || urlParams.get("contact") || urlParams.get("contact_number") || "";

  if (name) document.getElementById("candidate-name").value = name;
  if (email) document.getElementById("candidate-email").value = email;
  if (position) document.getElementById("candidate-position").value = position;
  if (phone) document.getElementById("candidate-phone").value = phone;
});

async function submitBackgroundCheck(e) {
  e.preventDefault();

  const urlParams = new URLSearchParams(window.location.search);
  const candidateId = urlParams.get("cid") || urlParams.get("candidate_id") || urlParams.get("id") || null;

  const candidateName = document.getElementById("candidate-name").value.trim();
  const candidateEmail = document.getElementById("candidate-email").value.trim();
  const candidatePosition = document.getElementById("candidate-position").value.trim();
  const candidatePhone = document.getElementById("candidate-phone").value.trim();

  const ref1 = {
    ref_number: 1,
    name: document.getElementById("ref1-name").value.trim(),
    relationship: document.getElementById("ref1-relationship").value,
    company: document.getElementById("ref1-company").value.trim(),
    email: document.getElementById("ref1-email").value.trim(),
    phone: document.getElementById("ref1-phone").value.trim()
  };

  const ref2 = {
    ref_number: 2,
    name: document.getElementById("ref2-name").value.trim(),
    relationship: document.getElementById("ref2-relationship").value,
    company: document.getElementById("ref2-company").value.trim(),
    email: document.getElementById("ref2-email").value.trim(),
    phone: document.getElementById("ref2-phone").value.trim()
  };

  const payload = {
    candidate_id: candidateId ? parseInt(candidateId) : null,
    candidate_name: candidateName,
    candidate_email: candidateEmail,
    candidate_position: candidatePosition,
    candidate_phone: candidatePhone,
    references: [ref1, ref2]
  };

  const submitBtn = document.getElementById("submit-btn");
  submitBtn.disabled = true;
  submitBtn.innerHTML = `<span>Submitting & Dispatching Verification...</span><i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i>`;
  if (typeof lucide !== 'undefined') lucide.createIcons();

  try {
    const res = await fetch("/api/background-check/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to submit background check references.");
    }

    const data = await res.json();
    // Update local storage and notify tabs
    try {
      const raw = localStorage.getItem("virenesis_candidates_db");
      if (raw) {
        const list = JSON.parse(raw);
        const cand = list.find(c => String(c.id) === String(payload.candidate_id) || (c.candidate_email && c.candidate_email.toLowerCase() === payload.candidate_email.toLowerCase()));
        if (cand) {
          cand.status = "BACKGROUND_CHECK_IN_PROGRESS";
          cand.background_check = {
            candidate_name: payload.candidate_name,
            candidate_email: payload.candidate_email,
            candidate_position: payload.candidate_position,
            candidate_phone: payload.candidate_phone,
            references: payload.references
          };
          localStorage.setItem("virenesis_candidates_db", JSON.stringify(list));
          localStorage.setItem("virenesis_last_update", String(Date.now()));
          window.dispatchEvent(new CustomEvent("virenesis_candidate_added", { detail: cand }));
        }
      }
    } catch (e) {}

    document.getElementById("form-container").classList.add("hidden");
    document.getElementById("success-view").classList.remove("hidden");
    document.getElementById("summary-candidate-name").textContent = payload.candidate_name;

    if (typeof lucide !== 'undefined') lucide.createIcons();

  } catch (err) {
    alert(`Error: ${err.message}`);
    submitBtn.disabled = false;
    submitBtn.innerHTML = `<span>Submit Background Check & References</span><i data-lucide="send" class="w-4 h-4"></i>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}
