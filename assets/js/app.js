/* MAIN APPLICATION CONTROLLER */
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
      showView("view-pod1", "Pod 1: The Shape Lab");
      setCosmo("welcome", "Welcome to the Shape Lab! Tap each evidence card to inspect the clues.");
    } else if (podNum === 2) {
      document.getElementById("prog-pod2").classList.add("active");
      showView("view-pod2", "Pod 2: The Layer Workshop");
      setCosmo("welcome", "Let's rebuild Earth's internal layers from the center outward!");
    } else if (podNum === 3) {
      document.getElementById("prog-pod3").classList.add("active");
      showView("view-pod3", "Pod 3: The Orbit Simulator");
      setCosmo("welcome", "Spin Earth on its axis and watch how sunlight reaches different places.");
    }
  }

  function completePod(podNum) {
    completedPods.add(podNum);
    const progEl = document.getElementById(`prog-pod${podNum}`);
    if (progEl) progEl.classList.add("done");

    const cardEl = document.getElementById(`card-pod${podNum}`);
    if (cardEl) {
      cardEl.classList.add("completed");
      document.getElementById(`status-pod${podNum}`).textContent = "Completed";
    }

    const nextPod = podNum + 1;
    const nextCard = document.getElementById(`card-pod${nextPod}`);
    if (nextCard) {
      nextCard.classList.remove("locked");
      document.getElementById(`status-pod${nextPod}`).textContent = "Unlocked";
      const nextBtn = document.getElementById(`btn-enter-pod${nextPod}`);
      nextBtn.disabled = false;
      nextBtn.textContent = "Enter Pod";
    }
  }

  function startQuiz() {
    document.querySelectorAll(".prog-step").forEach(s => s.classList.remove("active"));
    document.getElementById("prog-quiz").classList.add("active");
    showView("view-quiz", "Mission Check");
    setCosmo("thinking", "Use what you observed in the simulator to answer each question!");
    QuizBadge.start();
  }

  function finishMission() {
    document.getElementById("prog-quiz").classList.add("done");
    showView("view-complete", "Mission Complete");
    AudioEngine.playChime();
    setCosmo("celebrate", "Mission complete, Junior Space Cadet! You are now a Master Planet Explorer!");
  }

  function init() {
    document.getElementById("cosmo-avatar-box").innerHTML = SVG_ASSETS.cosmoWelcome;
    document.getElementById("dash-icon-pod1").innerHTML = SVG_ASSETS.shapeSphere;
    document.getElementById("dash-icon-pod2").innerHTML = SVG_ASSETS.earthCutaway;
    document.getElementById("dash-icon-pod3").innerHTML = SVG_ASSETS.earthOrbit;

    document.getElementById("btn-start-mission").addEventListener("click", () => {
      AudioEngine.playChime();
      showView("view-dashboard", "Mission Control Dashboard");
      setCosmo("welcome", "First, enter the Shape Lab to investigate Earth's shape!");
    });

    document.getElementById("btn-home").addEventListener("click", () => {
      showView("view-dashboard", "Mission Control Dashboard");
    });

    document.getElementById("btn-enter-pod1").addEventListener("click", () => openPod(1));
    document.getElementById("btn-enter-pod2").addEventListener("click", () => openPod(2));
    document.getElementById("btn-enter-pod3").addEventListener("click", () => openPod(3));

    document.getElementById("btn-replay-speech").addEventListener("click", () => AudioEngine.replay());
    document.getElementById("btn-toggle-sound").addEventListener("click", () => {
      const active = AudioEngine.toggle();
      document.getElementById("sound-status-text").textContent = active ? "Sound On" : "Sound Off";
    });

    Pod1Shape.init();
    Pod2Layers.init();
    Pod3Orbit.init();
    QuizBadge.initBadgeActions();
  }

  window.addEventListener("DOMContentLoaded", init);

  return { setCosmo, showView, openPod, completePod, startQuiz, finishMission };
})();