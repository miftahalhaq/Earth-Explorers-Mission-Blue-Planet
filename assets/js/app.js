/* ANA UYGULAMA KONTROLCÜSÜ */
const App = (() => {
  const completedPods = new Set();

  function setCosmo(mood, text) {
    const avatarBox = document.getElementById("cosmo-avatar-box");
    const dialogueBox = document.getElementById("cosmo-dialogue");

    const moodMap = {
      welcome: SVG_ASSETS.cosmoWelcome,
      thinking: SVG_ASSETS.cosmoThinking,
      celebrate: SVG_ASSETS.cosmoCelebrate
    };

    avatarBox.innerHTML = moodMap[mood] || SVG_ASSETS.cosmoWelcome;
    dialogueBox.textContent = text;
    AudioEngine.speak(text);
  }

  function showView(viewId, title) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById(viewId).classList.add("active");
    if (title) document.getElementById("scene-title").textContent = title;
  }

  function openPod(podNum) {
    document.querySelectorAll(".prog-step").forEach(s => s.classList.remove("active"));

    if (podNum === 1) {
      document.getElementById("prog-pod1").classList.add("active");
      showView("view-pod1", "Kapsül 1: Şekil Laboratuvarı");
      setCosmo("welcome", "Şekil Laboratuvarı'na hoş geldin! Önce 3 kanıt kartına tıklayarak gözlemleri incele.");
    } else if (podNum === 2) {
      document.getElementById("prog-pod2").classList.add("active");
      showView("view-pod2", "Kapsül 2: Katman Atölyesi");
      setCosmo("welcome", "Şimdi Dünya'nın iç katmanlarını merkezden dışa doğru yerleştirelim!");
    } else if (podNum === 3) {
      document.getElementById("prog-pod3").classList.add("active");
      showView("view-pod3", "Kapsül 3: Yörünge Simülatörü");
      setCosmo("welcome", "Yörünge Simülatörü'ne hoş geldin! Kaydırıcı ile Dünya'yı döndür ve gece-gündüzü izle.");
    }
  }

  function completePod(podNum) {
    completedPods.add(podNum);
    const progEl = document.getElementById(`prog-pod${podNum}`);
    if (progEl) progEl.classList.add("done");

    const cardEl = document.getElementById(`card-pod${podNum}`);
    if (cardEl) {
      cardEl.classList.add("completed");
      document.getElementById(`status-pod${podNum}`).textContent = "✅ Tamamlandı";
    }

    // Sonraki kapsülün kilidini aç
    const nextPod = podNum + 1;
    const nextCard = document.getElementById(`card-pod${nextPod}`);
    if (nextCard) {
      nextCard.classList.remove("locked");
      document.getElementById(`status-pod${nextPod}`).textContent = "Açık";
      const nextBtn = document.getElementById(`btn-enter-pod${nextPod}`);
      nextBtn.disabled = false;
      nextBtn.textContent = "Kapsüle Gir";
    }
  }

  function startQuiz() {
    document.querySelectorAll(".prog-step").forEach(s => s.classList.remove("active"));
    document.getElementById("prog-quiz").classList.add("active");
    showView("view-quiz", "Görev Kontrol Testi");
    setCosmo("thinking", "Simülatörde öğrendiklerini kullanarak soruları yanıtla!");
    QuizBadge.start();
  }

  function finishMission() {
    document.getElementById("prog-quiz").classList.add("done");
    showView("view-complete", "Görev Tamamlandı!");
    AudioEngine.playChime();
    setCosmo("celebrate", "Tebrikler Genç Uzay Harbiyelisi! Artık sen bir Usta Gezegen Kaşifisin!");
  }

  function init() {
    // Başlangıç görselleri
    document.getElementById("cosmo-avatar-box").innerHTML = SVG_ASSETS.cosmoWelcome;
    document.getElementById("dash-icon-pod1").innerHTML = SVG_ASSETS.shapeSphere;
    document.getElementById("dash-icon-pod2").innerHTML = SVG_ASSETS.earthCutaway;
    document.getElementById("dash-icon-pod3").innerHTML = SVG_ASSETS.earthOrbit;

    // Navigasyon butonları
    document.getElementById("btn-start-mission").addEventListener("click", () => {
      AudioEngine.playChime();
      showView("view-dashboard", "Görev Kontrol Paneli");
      setCosmo("welcome", "İlk olarak Şekil Laboratuvarı'na gir ve Dünya'nın şeklini araştır!");
    });

    document.getElementById("btn-home").addEventListener("click", () => {
      showView("view-dashboard", "Görev Kontrol Paneli");
    });

    document.getElementById("btn-enter-pod1").addEventListener("click", () => openPod(1));
    document.getElementById("btn-enter-pod2").addEventListener("click", () => openPod(2));
    document.getElementById("btn-enter-pod3").addEventListener("click", () => openPod(3));

    // Ses kontrolleri
    document.getElementById("btn-replay-speech").addEventListener("click", () => AudioEngine.replay());
    document.getElementById("btn-toggle-sound").addEventListener("click", () => {
      const active = AudioEngine.toggle();
      document.getElementById("sound-status-text").textContent = active ? "Ses Açık" : "Ses Kapalı";
    });

    // Alt modülleri başlat
    Pod1Shape.init();
    Pod2Layers.init();
    Pod3Orbit.init();
    QuizBadge.initBadgeActions();
  }

  window.addEventListener("DOMContentLoaded", init);

  return { setCosmo, showView, openPod, completePod, startQuiz, finishMission };
})();