/* POD 1: THE SHAPE LAB */
const Pod1Shape = (() => {
  const inspected = new Set();

  function init() {
    document.getElementById("ev-svg-ship").innerHTML = SVG_ASSETS.evidenceShip;
    document.getElementById("ev-svg-shadow").innerHTML = SVG_ASSETS.evidenceShadow;
    document.getElementById("ev-svg-satellite").innerHTML = SVG_ASSETS.evidenceSatellite;
    document.getElementById("svg-choice-flat").innerHTML = SVG_ASSETS.shapeFlat;
    document.getElementById("svg-choice-sphere").innerHTML = SVG_ASSETS.shapeSphere;

    document.querySelectorAll(".evidence-card").forEach(card => {
      card.addEventListener("click", () => {
        const key = card.dataset.card;
        openEvidenceModal(key, card);
      });
    });

    document.getElementById("btn-close-modal").addEventListener("click", () => {
      document.getElementById("evidence-modal").classList.add("hidden");
    });

    document.getElementById("btn-to-shape-guess").addEventListener("click", () => {
      document.getElementById("pod1-step-evidence").classList.remove("active");
      document.getElementById("pod1-step-guess").classList.add("active");
      App.setCosmo("thinking", "You examined all three clues! Which shape matches the evidence?");
    });

    document.getElementById("choice-flat").addEventListener("click", (e) => {
      AudioEngine.playBounce();
      e.currentTarget.classList.add("shake-error");
      setTimeout(() => e.currentTarget.classList.remove("shake-error"), 450);

      const fb = document.getElementById("pod1-feedback-box");
      fb.className = "feedback-banner error";
      fb.innerHTML = `
        <div style="max-width:220px; margin:0 auto 0.5rem;">${SVG_ASSETS.evidenceShip}</div>
        <strong>Look closely at the ship!</strong> The bottom hull disappears over the curve first while the red mast flag is seen last. Try again!
      `;
      App.setCosmo("thinking", "Watch the ship carefully. The bottom disappears first because the surface curves. Try again!");
    });

    document.getElementById("choice-sphere").addEventListener("click", () => {
      AudioEngine.playChime();
      const fb = document.getElementById("pod1-feedback-box");
      fb.className = "feedback-banner success";
      fb.innerHTML = `
        <strong>Great job! Earth is a sphere.</strong><br/>
        Scientists like Biruni and Galileo also used horizon clues to understand Earth's shape.
        <div style="display:flex; gap:0.75rem; justify-content:center; margin-top:0.8rem; flex-wrap:wrap;">
          <button id="btn-pod1-replay" class="secondary-btn">Replay Evidence</button>
          <button id="btn-pod1-done" class="primary-btn">Enter Layer Workshop</button>
        </div>
      `;
      App.setCosmo("celebrate", "Excellent! Earth is curved like a ball. Your shape file is restored!");
      App.completePod(1);

      document.getElementById("btn-pod1-replay").addEventListener("click", () => {
        document.getElementById("pod1-step-guess").classList.remove("active");
        document.getElementById("pod1-step-evidence").classList.add("active");
      });

      document.getElementById("btn-pod1-done").addEventListener("click", () => {
        App.openPod(2);
      });
    });
  }

  function openEvidenceModal(key, cardEl) {
    const data = CONTENT_EN.evidenceCards[key];
    document.getElementById("modal-ev-title").textContent = data.title;
    document.getElementById("modal-ev-visual").innerHTML = SVG_ASSETS[data.svgKey];
    document.getElementById("modal-ev-desc").textContent = data.description;
    document.getElementById("evidence-modal").classList.remove("hidden");

    AudioEngine.speak(data.description);
    inspected.add(key);
    cardEl.classList.add("inspected");
    cardEl.querySelector(".ev-check").textContent = "Inspected";

    const btnNext = document.getElementById("btn-to-shape-guess");
    btnNext.textContent = `Make a Shape Prediction - ${inspected.size} of 3 Ready`;
    if (inspected.size === 3) {
      btnNext.disabled = false;
    }
  }

  return { init };
})();