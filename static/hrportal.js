/**
 * HR Ecosystem Portal Client Logic & Cinematic Intro Sequence
 */

let introDismissed = false;

document.addEventListener("DOMContentLoaded", async () => {
  if (typeof lucide !== 'undefined') lucide.createIcons();

  startIntroSequence();
  await fetchPortalMetrics();
});

function startIntroSequence() {
  const splash = document.getElementById("intro-splash");
  const progressBar = document.getElementById("intro-progress-bar");
  const statusLabel = document.getElementById("intro-status-label");
  const percentageLabel = document.getElementById("intro-percentage-label");

  if (!splash) return;

  // Keybindings for instant dismissal
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
      dismissIntroSplash();
    }
  });

  // Step 1: 300ms -> 35%
  setTimeout(() => {
    if (introDismissed) return;
    if (progressBar) progressBar.style.width = "35%";
    if (statusLabel) statusLabel.textContent = "AUTHENTICATING TALENTFLOW...";
    if (percentageLabel) percentageLabel.textContent = "35%";
  }, 300);

  // Step 2: 800ms -> 75%
  setTimeout(() => {
    if (introDismissed) return;
    if (progressBar) progressBar.style.width = "75%";
    if (statusLabel) statusLabel.textContent = "SYNCHRONIZING HR ECOSYSTEM...";
    if (percentageLabel) percentageLabel.textContent = "75%";
  }, 800);

  // Step 3: 1400ms -> 100%
  setTimeout(() => {
    if (introDismissed) return;
    if (progressBar) progressBar.style.width = "100%";
    if (statusLabel) statusLabel.textContent = "SYSTEM READY // WELCOME";
    if (percentageLabel) percentageLabel.textContent = "100%";
  }, 1400);

  // Step 4: 2000ms -> Smooth Fade-out Curtain
  setTimeout(() => {
    if (!introDismissed) {
      dismissIntroSplash();
    }
  }, 2000);
}

function dismissIntroSplash() {
  if (introDismissed) return;
  introDismissed = true;

  const splash = document.getElementById("intro-splash");
  if (!splash) return;

  splash.style.opacity = "0";
  splash.style.transform = "scale(1.04)";
  splash.style.pointerEvents = "none";

  setTimeout(() => {
    splash.classList.add("hidden");
  }, 700);
}

function replayIntroSplash() {
  introDismissed = false;
  const splash = document.getElementById("intro-splash");
  if (!splash) return;

  splash.classList.remove("hidden");
  splash.style.pointerEvents = "auto";
  splash.style.transform = "scale(1)";
  splash.style.opacity = "1";

  const progressBar = document.getElementById("intro-progress-bar");
  if (progressBar) progressBar.style.width = "0%";

  startIntroSequence();
}

async function fetchPortalMetrics() {
  try {
    const res = await fetch("/api/candidates");
    if (!res.ok) return;

    const data = await res.json();
    const candidates = data.candidates || [];

    const totalEl = document.getElementById("stat-total-candidates");
    const onboardedEl = document.getElementById("stat-onboarded-count");

    if (totalEl) {
      totalEl.textContent = `${candidates.length} Applicants`;
    }

    if (onboardedEl) {
      const onboardedCount = candidates.filter(c => c.status === "ONBOARDED" || c.status === "HIRED" || c.status === "READY_FOR_ONBOARDING").length;
      onboardedEl.textContent = `${onboardedCount} Verified`;
    }
  } catch (err) {
    console.error("Failed to fetch portal metrics:", err);
  }
}
