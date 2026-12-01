/* POD 1: ŞEKİL LABORATUVARI MODÜLÜ */
const Pod1Shape = (() => {
  const inspected = new Set();

  function init() {
    document.getElementById("ev-svg-ship").innerHTML = SVG_ASSETS.evidenceShip;
    document.getElementById("ev-svg-shadow").innerHTML = SVG_ASSETS.evidenceShadow;
    document.getElementById("ev-svg-satellite").innerHTML = SVG_ASSETS.evidenceSatellite;
    document.getElementById("svg-choice-flat").innerHTML = SVG_ASSETS.shapeFlat;
    document.getElementById("svg-choice-sphere").innerHTML = SVG_ASSETS.shapeSphere;

    // Kart tıklama olayları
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
      App.setCosmo("thinking", "Kanıtları inceledin! Şimdi söyle bakalım: Dünya'mız hangi şekle benziyor?");
    });

    // Yanlış seçenek: Düz Dünya
    document.getElementById("choice-flat").addEventListener("click", (e) => {
      AudioEngine.playBounce();
      e.currentTarget.classList.add("shake-error");
      setTimeout(() => e.currentTarget.classList.remove("shake-error"), 450);

      const fb = document.getElementById("pod1-feedback-box");
      fb.className = "feedback-banner error";
      fb.textContent = "Tekrar düşün! Ufukta uzaklaşan geminin önce gövdesi kayboluyordu. Yüzey düz olsaydı böyle olur muydu?";
      App.setCosmo("thinking", "Gemiye dikkatlice bak! Önce alt kısmı gözden kayboluyor. Tekrar dene!");
    });

    // Doğru seçenek: Küre Dünya
    document.getElementById("choice-sphere").addEventListener("click", () => {
      AudioEngine.playChime();
      const fb = document.getElementById("pod1-feedback-box");
      fb.className = "feedback-banner success";
      fb.innerHTML = `
        <strong>Harika İş! Dünya bir küre şeklindedir.</strong><br/>
        Biruni ve Galileo gibi bilim insanları da benzer gözlemleri kullanarak Dünya'nın küre olduğunu kanıtlamıştı!
        <br/><br/>
        <button id="btn-pod1-done" class="primary-btn">Katman Atölyesine Geç ➔</button>
      `;
      App.setCosmo("celebrate", "Mükemmel! Biruni ve Galileo gibi sen de kanıtları doğru yorumladın. Şekil dosyası kurtarıldı!");
      App.completePod(1);

      document.getElementById("btn-pod1-done").addEventListener("click", () => {
        App.openPod(2);
      });
    });
  }

  function openEvidenceModal(key, cardEl) {
    const data = CONTENT_TR.evidenceCards[key];
    document.getElementById("modal-ev-title").textContent = data.title;
    document.getElementById("modal-ev-visual").innerHTML = SVG_ASSETS[data.svgKey];
    document.getElementById("modal-ev-desc").textContent = data.description;
    document.getElementById("evidence-modal").classList.remove("hidden");

    AudioEngine.speak(data.description);
    inspected.add(key);
    cardEl.classList.add("inspected");
    cardEl.querySelector(".ev-check").textContent = "✓ İncelendi";

    const btnNext = document.getElementById("btn-to-shape-guess");
    btnNext.textContent = `Tahmin Aşamasına Geç (${inspected.size}/3 İncelendi)`;
    if (inspected.size === 3) {
      btnNext.disabled = false;
    }
  }

  return { init };
})();