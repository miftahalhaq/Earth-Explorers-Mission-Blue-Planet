document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     APPLICATION STATE
  ========================================= */
  const state = {
    introStep: 0,
    tabletRestored: false,
    largeText: localStorage.getItem("ee_text_large") === "true",
    reduceMotion: localStorage.getItem("ee_reduce_motion") === "true",
    podsCompleted: {
      shape: false,
      layers: false,
      orbit: false,
    },
    podShape: {
      inspectedClues: new Set(),
    },
    podLayers: {
      matchedInner: new Set(),
      matchedOuter: new Set(),
      selectedChip: null,
    },
    podOrbit: {
      rotationTested: false,
      isSpinning: false,
      visitedSeasons: new Set(),
      angle: 0,
    },
    quiz: {
      currentIndex: 0,
      score: 0,
      answered: false,
    },
  };

  /* =========================================
     EDUCATIONAL CONTENT DATA
  ========================================= */
  const introSlides = [
    {
      tablet: "assets/images/astro-tablet-full.png",
      voiceKey: "intro1",
      text: "Welcome to the Orbital Science Lab. Our Astro-Tablet keeps every Earth sensor online.",
      button: "NEXT",
      damageEffect: false,
    },
    {
      tablet: "assets/images/astro-tablet-broken.png",
      voiceKey: "intro2",
      text: "Watch out! A cosmic storm just struck the station and knocked three data cartridges loose from the Astro-Tablet!",
      button: "NEXT",
      damageEffect: true,
    },
    {
      tablet: "assets/images/astro-tablet-broken.png",
      voiceKey: "intro3",
      text: "Cadet, complete the three science pods one by one to recover the cartridges and restore the Astro-Tablet.",
      button: "ENTER MISSION CONTROL",
      damageEffect: false,
    },
  ];

  const clueDetails = {
    ship: "As a ship sails away, its lower hull disappears first while the top sail stays visible over the curved ocean.",
    shadow:
      "Two identical sticks placed far apart cast shadows of different lengths because Earth curves away from the Sun.",
    satellite:
      "Satellites and astronauts orbiting in space capture clear photographs showing Earth as a round sphere.",
  };

  const layerZoneDetails = {
    inner: {
      crust: {
        label: "CRUST",
        title: "CRUST OUTER ROCKY SHELL",
        desc: "The thin solid outer layer where continents and ocean floors rest.",
      },
      mantle: {
        label: "MANTLE",
        title: "MANTLE HOT FLOWING ROCK",
        desc: "The thickest layer of Earth made of dense, superheated rock moving slowly beneath the crust.",
      },
      outerCore: {
        label: "OUTER CORE",
        title: "OUTER CORE LIQUID METAL",
        desc: "A swirling ocean of liquid iron and nickel that creates Earth protective magnetic field.",
      },
      innerCore: {
        label: "INNER CORE",
        title: "INNER CORE SOLID METAL SPHERE",
        desc: "A scorching solid ball of iron and nickel at Earth center kept solid by intense pressure.",
      },
    },
    outer: {
      atmosphere: {
        label: "ATMOSPHERE",
        title: "ATMOSPHERE BLANKET OF AIR",
        desc: "The layer of gases surrounding Earth that provides oxygen and shields us from space rays.",
      },
      biosphere: {
        label: "BIOSPHERE",
        title: "BIOSPHERE ZONE OF LIFE",
        desc: "Every living organism on Earth including forests, animals, ocean creatures, and people.",
      },
      hydrosphere: {
        label: "HYDROSPHERE",
        title: "HYDROSPHERE ALL EARTH WATER",
        desc: "Oceans, rivers, lakes, glaciers, and clouds covering more than seventy percent of Earth.",
      },
      lithosphere: {
        label: "LITHOSPHERE",
        title: "LITHOSPHERE ROCK AND LAND",
        desc: "Mountains, valleys, soil, and the solid rocky crust forming the ground beneath our feet.",
      },
    },
  };

  const wrongDropHints = {
    inner: {
      crust: {
        title: "NOT QUITE CHECK LAYER 1 POINTER",
        desc: "This pointer marks the outermost rocky surface where continents and oceans sit.",
      },
      mantle: {
        title: "NOT QUITE CHECK LAYER 2 POINTER",
        desc: "This pointer marks the thick middle layer of hot flowing rock beneath the crust.",
      },
      outerCore: {
        title: "NOT QUITE CHECK LAYER 3 POINTER",
        desc: "This pointer marks the liquid iron and nickel layer wrapping around the center.",
      },
      innerCore: {
        title: "NOT QUITE CHECK LAYER 4 POINTER",
        desc: "This pointer marks the solid metal ball at the very center of Earth.",
      },
    },
    outer: {
      atmosphere: {
        title: "NOT QUITE CHECK SKY POINTER",
        desc: "This pointer marks the blanket of air and clouds high above the ground.",
      },
      lithosphere: {
        title: "NOT QUITE CHECK ROCK POINTER",
        desc: "This pointer marks the rocky mountains, soil, and solid land.",
      },
      biosphere: {
        title: "NOT QUITE CHECK LIFE POINTER",
        desc: "This pointer marks the zone where trees, animals, and living things thrive.",
      },
      hydrosphere: {
        title: "NOT QUITE CHECK WATER POINTER",
        desc: "This pointer marks the oceans, rivers, and water covering Earth.",
      },
    },
  };

  const seasonDetails = {
    march: {
      title: "MARCH EQUINOX EQUAL DAYLIGHT",
      desc: "Neither pole tilts toward the Sun. Both hemispheres receive nearly equal hours of daylight and night.",
    },
    june: {
      title: "JUNE SOLSTICE NORTHERN SUMMER",
      desc: "The North Pole tilts toward the Sun, bringing long sunny summer days to the Northern Hemisphere.",
    },
    september: {
      title: "SEPTEMBER EQUINOX BALANCED SUNLIGHT",
      desc: "Earth reaches the opposite side of its path with balanced sunlight across both hemispheres.",
    },
    december: {
      title: "DECEMBER SOLSTICE SOUTHERN SUMMER",
      desc: "The South Pole tilts toward the Sun, bringing warm summer days to the Southern Hemisphere.",
    },
  };

  const quizQuestions = [
    {
      question:
        "Why does the hull of a distant sailing ship disappear before its top sail?",
      options: [
        "Because ocean water curves around a spherical Earth",
        "Because ships shrink when they move into deep water",
        "Because clouds cover the bottom half of every ship",
        "Because flat oceans tilt upward near the shore",
      ],
      correctIndex: 0,
      explanation:
        "Earth is a sphere, so the curved surface of the ocean hides the lower hull before the tall sails.",
    },
    {
      question:
        "Which inner layer of Earth is a solid metal sphere at the very center?",
      options: [
        "The rocky outer crust",
        "The liquid outer core",
        "The solid inner core",
        "The upper atmosphere",
      ],
      correctIndex: 2,
      explanation:
        "Extreme pressure at Earth center squeezes iron and nickel into a solid inner core.",
    },
    {
      question:
        "Which outer sphere includes all oceans, rivers, lakes, and glaciers?",
      options: ["Lithosphere", "Hydrosphere", "Atmosphere", "Biosphere"],
      correctIndex: 1,
      explanation:
        "The hydrosphere contains all water on, under, and above the surface of Earth.",
    },
    {
      question: "What causes day and night on Earth every 24 hours?",
      options: [
        "The Moon blocking sunlight every evening",
        "Earth spinning once on its tilted axis",
        "The Sun orbiting around Earth once a day",
        "Earth moving closer and farther from the Sun",
      ],
      correctIndex: 1,
      explanation:
        "One complete rotation of Earth on its axis takes 24 hours and turns each side toward and away from the Sun.",
    },
    {
      question:
        "How long does Earth take to complete one full orbit around the Sun?",
      options: ["24 hours", "30 days", "365 days or one year", "100 years"],
      correctIndex: 2,
      explanation:
        "Earth completes one revolution around the Sun in about 365 days, creating our yearly cycle of seasons.",
    },
  ];

  /* =========================================
     CENTERED SETTINGS MODAL & ACCESSIBILITY
  ========================================= */
  const btnSettings = document.getElementById("btn-toggle-settings");
  const settingsModal = document.getElementById("settings-modal");
  const btnCloseSettings = document.getElementById("btn-close-settings");
  const btnMute = document.getElementById("btn-toggle-mute");
  const btnBgm = document.getElementById("btn-toggle-bgm");
  const btnTextSize = document.getElementById("btn-toggle-textsize");
  const btnMotion = document.getElementById("btn-toggle-motion");

  function syncSettingsUI() {
    btnMute.textContent = window.soundFX.isMuted ? "OFF" : "ON";
    btnMute.classList.toggle("is-muted", window.soundFX.isMuted);

    btnBgm.textContent = window.soundFX.bgmEnabled ? "ON" : "OFF";
    btnBgm.classList.toggle("is-muted", !window.soundFX.bgmEnabled);

    document.documentElement.classList.toggle("is-large-text", state.largeText);
    btnTextSize.textContent = state.largeText ? "LARGE" : "STANDARD";
    btnTextSize.classList.toggle("is-active", state.largeText);

    document.body.classList.toggle("reduce-motion", state.reduceMotion);
    btnMotion.textContent = state.reduceMotion ? "ON" : "OFF";
    btnMotion.classList.toggle("is-active", state.reduceMotion);

    if (
      document
        .getElementById("screen-pod-layers")
        .classList.contains("is-active")
    ) {
      requestAnimationFrame(() => updateAllPod2LeaderLines());
    }
  }

  function openSettingsModal() {
    window.soundFX.playSfx("click");
    settingsModal.classList.remove("is-hidden");
  }

  function closeSettingsModal() {
    window.soundFX.playSfx("click");
    settingsModal.classList.add("is-hidden");
  }

  syncSettingsUI();
  window.soundFX.playBgm("lobby");

  btnSettings.addEventListener("click", openSettingsModal);
  btnCloseSettings.addEventListener("click", closeSettingsModal);

  settingsModal.addEventListener("click", (e) => {
    if (e.target === settingsModal) {
      closeSettingsModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !settingsModal.classList.contains("is-hidden")) {
      closeSettingsModal();
    }
  });

  btnMute.addEventListener("click", () => {
    window.soundFX.toggleMute();
    syncSettingsUI();
    if (!window.soundFX.isMuted) window.soundFX.playSfx("click");
  });

  btnBgm.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    window.soundFX.toggleBgm();
    syncSettingsUI();
  });

  btnTextSize.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    state.largeText = !state.largeText;
    localStorage.setItem("ee_text_large", state.largeText);
    syncSettingsUI();
  });

  btnMotion.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    state.reduceMotion = !state.reduceMotion;
    localStorage.setItem("ee_reduce_motion", state.reduceMotion);
    syncSettingsUI();
  });

  /* =========================================
     INTEGRATED TOP COSMO INSTRUCTION STRIP
  ========================================= */
  const cosmoStrip = document.getElementById("cosmo-instruction-strip");
  const cosmoStripImg = document.getElementById("cosmo-strip-img");
  const cosmoStripText = document.getElementById("cosmo-strip-text");

  function updateCosmoInstruction({
    pose = "welcome",
    text,
    voiceKey = null,
    playTyping = true,
    visible = true,
  }) {
    cosmoStrip.classList.toggle("is-hidden", !visible);
    if (!visible) {
      window.soundFX.stopVoice();
      return;
    }

    const poseMap = {
      welcome: "assets/images/cosmo-welcome.png",
      thinking: "assets/images/cosmo-thinking.png",
      celebrate: "assets/images/cosmo-celebrate.png",
    };

    cosmoStripImg.src = poseMap[pose] || poseMap.welcome;
    cosmoStripText.textContent = text;

    cosmoStrip.classList.remove("is-updating");
    void cosmoStrip.offsetWidth;
    cosmoStrip.classList.add("is-updating");

    const voiceStarted = voiceKey ? window.soundFX.playVoice(voiceKey) : false;
    if (!voiceStarted && playTyping) {
      window.soundFX.playSfx("typing");
    }
  }

  /* =========================================
     SCREEN NAVIGATION HELPER
  ========================================= */
  const btnNavDashboard = document.getElementById("btn-nav-dashboard");
  const topbarStatusGroup = document.getElementById("topbar-status-group");
  const frameBackdrop = document.getElementById("frame-backdrop");
  const scrollArea = document.getElementById("app");

  function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((sec) => {
      sec.classList.remove("is-active");
    });

    const target = document.getElementById(screenId);
    if (target) {
      target.classList.add("is-active");
    }

    const isStartOrIntro =
      screenId === "screen-start" || screenId === "screen-intro";
    const isLobbyBackdrop = isStartOrIntro || screenId === "screen-dashboard";

    btnNavDashboard.classList.toggle("is-hidden", isStartOrIntro);
    topbarStatusGroup.classList.toggle("is-hidden", isStartOrIntro);

    if (screenId === "screen-start") {
      updateCosmoInstruction({ visible: false });
    }

    frameBackdrop.className = `backdrop-layer ${isLobbyBackdrop ? "backdrop-lab" : "backdrop-space"}`;
    window.soundFX.playBgm(isLobbyBackdrop ? "lobby" : "mission");

    scrollArea.scrollTo({ top: 0, behavior: "smooth" });
  }

  btnNavDashboard.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    updateDashboardUI();
    showScreen("screen-dashboard");
    updateCosmoInstruction({
      pose: state.tabletRestored ? "celebrate" : "thinking",
      text: state.tabletRestored
        ? "The Astro-Tablet is 100 percent restored! Click Start Final Quiz to earn your medal."
        : "Select the next unlocked science pod below to continue your expedition.",
      playTyping: false,
    });
  });

  /* =========================================
     SCREEN 1 & 2: START & SKIPPABLE INTRO
  ========================================= */
  const introTabletImg = document.getElementById("intro-tablet-img");
  const introStepPill = document.getElementById("intro-step-indicator");
  const introNarration = document.getElementById("intro-narration-text");
  const btnIntroNext = document.getElementById("btn-intro-next");
  const stormFlash = document.getElementById("storm-flash");

  function renderIntroSlide(index) {
    const slide = introSlides[index];
    introTabletImg.src = slide.tablet;
    introStepPill.textContent = `STEP ${index + 1} OF ${introSlides.length}`;
    introNarration.textContent = slide.text;
    btnIntroNext.textContent = slide.button;

    introTabletImg.classList.remove("is-shaking");
    if (slide.damageEffect) {
      window.soundFX.playSfx("glitch");
      stormFlash.classList.add("is-flashing");
      void introTabletImg.offsetWidth;
      introTabletImg.classList.add("is-shaking");
      setTimeout(() => stormFlash.classList.remove("is-flashing"), 320);

      updateCosmoInstruction({
        pose: "thinking",
        voiceKey: slide.voiceKey,
        text: slide.text,
        playTyping: false,
      });
    } else {
      updateCosmoInstruction({
        pose: "welcome",
        voiceKey: slide.voiceKey,
        text: slide.text,
        playTyping: true,
      });
    }
  }

  document.getElementById("btn-start-mission").addEventListener("click", () => {
    window.soundFX.playSfx("click");
    window.soundFX.playBgm("lobby");
    state.introStep = 0;
    showScreen("screen-intro");
    renderIntroSlide(0);
  });

  btnIntroNext.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    if (state.introStep < introSlides.length - 1) {
      state.introStep += 1;
      renderIntroSlide(state.introStep);
    } else {
      enterDashboardFromIntro();
    }
  });

  document.getElementById("btn-skip-intro").addEventListener("click", () => {
    window.soundFX.playSfx("click");
    enterDashboardFromIntro();
  });

  function enterDashboardFromIntro() {
    updateDashboardUI();
    showScreen("screen-dashboard");
    updateCosmoInstruction({
      pose: "thinking",
      voiceKey: "dashStart",
      text: "Start with Pod 01 below. Each completed pod unlocks the next one.",
    });
  }

  /* =========================================
     SCREEN 3: DASHBOARD, SEQUENTIAL PODS & RESTORE
  ========================================= */
  function getCompletedPodCount() {
    return Object.values(state.podsCompleted).filter(Boolean).length;
  }

  function updateDashboardUI() {
    const count = getCompletedPodCount();
    document.getElementById("topbar-cartridge-count").textContent =
      `${count} OF 3 CARTRIDGES`;

    const tabletImg = document.getElementById("dashboard-tablet-img");
    const integrityBadge = document.getElementById("tablet-integrity-label");
    const statusDesc = document.getElementById("dashboard-status-desc");
    const btnRestore = document.getElementById("btn-restore-tablet");
    const btnOpenQuiz = document.getElementById("btn-open-quiz");

    if (state.tabletRestored) {
      tabletImg.src = "assets/images/astro-tablet-full.png";
      integrityBadge.textContent = "100 PERCENT RESTORED";
      integrityBadge.className = "integrity-badge is-restored";
      statusDesc.textContent =
        "Astro-Tablet power is fully restored. Launch the Final Mission Quiz to earn your medal.";
      btnRestore.classList.add("is-hidden");
      btnOpenQuiz.classList.remove("is-hidden");
    } else if (count === 0) {
      tabletImg.src = "assets/images/astro-tablet-broken.png";
      integrityBadge.textContent = "CRITICAL DAMAGE";
      integrityBadge.className = "integrity-badge is-warning";
      statusDesc.textContent =
        "Complete Pod 01 first, then unlock Pod 02 and Pod 03 in sequence.";
    } else if (count === 1) {
      tabletImg.src = "assets/images/astro-tablet-step1.png";
      integrityBadge.textContent = "33 PERCENT RESTORED";
      integrityBadge.className = "integrity-badge is-warning";
      statusDesc.textContent =
        "Slot 1 is docked. Pod 02 is now unlocked below.";
    } else if (count === 2) {
      tabletImg.src = "assets/images/astro-tablet-step2.png";
      integrityBadge.textContent = "66 PERCENT RESTORED";
      integrityBadge.className = "integrity-badge is-warning";
      statusDesc.textContent =
        "Slots 1 and 2 are docked. Pod 03 is now unlocked below.";
    } else {
      tabletImg.src = "assets/images/astro-tablet-step2.png";
      integrityBadge.textContent = "READY TO RESTORE";
      integrityBadge.className = "integrity-badge is-restored";
      statusDesc.textContent =
        "All three cartridges are in place. Press Restore Astro-Tablet below to power up the core.";
    }

    document
      .getElementById("slot-indicator-1")
      .classList.toggle("is-docked", state.podsCompleted.shape);
    document
      .getElementById("slot-indicator-2")
      .classList.toggle("is-docked", state.podsCompleted.layers);
    document
      .getElementById("slot-indicator-3")
      .classList.toggle("is-docked", state.podsCompleted.orbit);

    if (!state.tabletRestored) {
      btnRestore.disabled = count < 3;
    }

    syncSequentialPods();
  }

  function syncSequentialPods() {
    const p1Done = state.podsCompleted.shape;
    document
      .getElementById("pod-card-shape")
      .classList.toggle("is-completed", p1Done);
    const b1 = document.getElementById("pod-status-shape");
    b1.textContent = p1Done ? "CARTRIDGE RESTORED" : "READY TO LAUNCH";
    b1.className = `pod-badge ${p1Done ? "is-done" : "is-pending"}`;
    document.getElementById("btn-launch-shape").textContent = p1Done
      ? "REVIEW POD 01"
      : "ENTER POD 01";

    const p2Unlocked = p1Done;
    const p2Done = state.podsCompleted.layers;
    const card2 = document.getElementById("pod-card-layers");
    const b2 = document.getElementById("pod-status-layers");
    const btn2 = document.getElementById("btn-launch-layers");

    card2.classList.toggle("is-locked-pod", !p2Unlocked);
    card2.classList.toggle("is-completed", p2Done);
    btn2.disabled = !p2Unlocked;

    if (!p2Unlocked) {
      b2.textContent = "LOCKED POD";
      b2.className = "pod-badge is-locked";
      btn2.textContent = "COMPLETE POD 01 FIRST";
    } else {
      b2.textContent = p2Done ? "CARTRIDGE RESTORED" : "UNLOCKED";
      b2.className = `pod-badge ${p2Done ? "is-done" : "is-pending"}`;
      btn2.textContent = p2Done ? "REVIEW POD 02" : "ENTER POD 02";
    }

    const p3Unlocked = p2Done;
    const p3Done = state.podsCompleted.orbit;
    const card3 = document.getElementById("pod-card-orbit");
    const b3 = document.getElementById("pod-status-orbit");
    const btn3 = document.getElementById("btn-launch-orbit");

    card3.classList.toggle("is-locked-pod", !p3Unlocked);
    card3.classList.toggle("is-completed", p3Done);
    btn3.disabled = !p3Unlocked;

    if (!p3Unlocked) {
      b3.textContent = "LOCKED POD";
      b3.className = "pod-badge is-locked";
      btn3.textContent = "COMPLETE POD 02 FIRST";
    } else {
      b3.textContent = p3Done ? "CARTRIDGE RESTORED" : "UNLOCKED";
      b3.className = `pod-badge ${p3Done ? "is-done" : "is-pending"}`;
      btn3.textContent = p3Done ? "REVIEW POD 03" : "ENTER POD 03";
    }
  }

  document
    .getElementById("btn-restore-tablet")
    .addEventListener("click", () => {
      state.tabletRestored = true;
      window.soundFX.playSfx("cartridge");
      setTimeout(() => window.soundFX.playSfx("success"), 350);

      updateDashboardUI();
      const tabletImg = document.getElementById("dashboard-tablet-img");
      tabletImg.classList.remove("is-shaking");
      void tabletImg.offsetWidth;
      tabletImg.classList.add("is-shaking");

      updateCosmoInstruction({
        pose: "celebrate",
        voiceKey: "restored",
        text: "The Astro-Tablet is 100 percent restored! Click Start Final Quiz to earn your medal.",
        playTyping: false,
      });
    });

  document.querySelectorAll(".pod-launch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      window.soundFX.playSfx("click");
      const targetScreen = btn.getAttribute("data-target");
      showScreen(targetScreen);

      if (targetScreen === "screen-pod-shape") {
        updateCosmoInstruction({
          pose: "welcome",
          voiceKey: "pod1Intro",
          text: "Open all three clue cards first to unlock the Earth model selector.",
        });
      } else if (targetScreen === "screen-pod-layers") {
        requestAnimationFrame(() => updateAllPod2LeaderLines());
        updateCosmoInstruction({
          pose: "welcome",
          voiceKey: "pod2Intro",
          text: "Drag or tap each layer label onto the matching pointer of the Earth diagrams.",
        });
      } else if (targetScreen === "screen-pod-orbit") {
        positionEarthOnOrbit(state.podOrbit.angle);
        updateCosmoInstruction({
          pose: "welcome",
          voiceKey: "pod3Intro",
          text: "Notice how Earth's dark shadow always points directly away from the Sun.",
        });
      }
    });
  });

  function completePodAndReturn(podKey, nextMessage, winVoiceKey) {
    if (!state.podsCompleted[podKey]) {
      state.podsCompleted[podKey] = true;
      window.soundFX.playSfx("cartridge");
      setTimeout(() => window.soundFX.playSfx("success"), 400);
    } else {
      window.soundFX.playSfx("click");
    }

    setTimeout(() => {
      updateDashboardUI();
      showScreen("screen-dashboard");
      updateCosmoInstruction({
        pose: "celebrate",
        voiceKey: winVoiceKey,
        text: nextMessage,
        playTyping: false,
      });
    }, 850);
  }

  /* =========================================
     SCREEN 4: POD 1 - HIGH CONTRAST & GATED MODEL
  ========================================= */
  const btnChooseFlat = document.getElementById("btn-choose-flat");
  const btnChooseSphere = document.getElementById("btn-choose-sphere");
  const shapeFeedback = document.getElementById("shape-verdict-feedback");
  const modelChoiceSection = document.getElementById("model-choice-section");

  document.querySelectorAll(".btn-inspect-clue").forEach((btn) => {
    btn.addEventListener("click", () => {
      const clueKey = btn.getAttribute("data-clue");
      window.soundFX.playSfx("grab");

      state.podShape.inspectedClues.add(clueKey);
      document.getElementById(`clue-text-${clueKey}`).textContent =
        clueDetails[clueKey];
      document.getElementById(`clue-badge-${clueKey}`).textContent =
        "CLUE OPENED";
      btn.textContent = "OPENED";

      const card = btn.closest(".evidence-card");
      card.classList.remove("is-unopened");
      card.classList.add("is-opened");

      const total = state.podShape.inspectedClues.size;
      document.getElementById("shape-evidence-counter").textContent =
        `${total} OF 3 CLUES OPENED`;

      if (total === 3) {
        window.soundFX.playSfx("place");
        modelChoiceSection.classList.remove("is-hidden");
        setTimeout(() => {
          modelChoiceSection.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        }, 150);
        updateCosmoInstruction({
          pose: "thinking",
          voiceKey: "pod1Clues",
          text: "All three clues are open! Now select the proven Earth model below.",
        });
      }
    });
  });

  btnChooseFlat.addEventListener("click", () => {
    window.soundFX.playSfx("wrong");
    btnChooseFlat.classList.remove("is-shaking");
    void btnChooseFlat.offsetWidth;
    btnChooseFlat.classList.add("is-shaking");
    shapeFeedback.textContent =
      "On a flat disc, ships would shrink all at once instead of vanishing hull-first over the horizon. Try the spherical model.";
  });

  btnChooseSphere.addEventListener("click", () => {
    btnChooseSphere.classList.add("is-correct");
    shapeFeedback.textContent =
      "Confirmed. Every clue proves Earth is a round sphere.";
    completePodAndReturn(
      "shape",
      "Cartridge 1 is docked! Pod 02 is now unlocked on your dashboard.",
      "pod1Win",
    );
  });

  /* =========================================
     SCREEN 5: POD 2 - DRAG/TAP + FORMATIVE FEEDBACK
  ========================================= */
  const cutawayLitOverlay = document.getElementById("cutaway-lit-img");
  const btnCompleteLayers = document.getElementById("btn-complete-layers");
  let activeDraggedChip = null;

  function drawArenaLeaderLines(arenaId, diagramBoxId, svgId) {
    const arena = document.getElementById(arenaId);
    const diagramBox = document.getElementById(diagramBoxId);
    const svg = document.getElementById(svgId);
    if (!arena || !diagramBox || !svg) return;

    const arenaRect = arena.getBoundingClientRect();
    const imgEl = diagramBox.querySelector("img");
    const imgRect = imgEl
      ? imgEl.getBoundingClientRect()
      : diagramBox.getBoundingClientRect();
    if (arenaRect.width === 0 || arenaRect.height === 0) return;

    svg.setAttribute("viewBox", `0 0 ${arenaRect.width} ${arenaRect.height}`);
    svg.innerHTML = "";

    const targets = arena.querySelectorAll(".drop-target");
    targets.forEach((target) => {
      const tRect = target.getBoundingClientRect();
      const side = target.dataset.side;
      const pinXRatio = parseFloat(target.dataset.pinX || "0.5");
      const pinYRatio = parseFloat(target.dataset.pinY || "0.5");
      const isMatched = target.classList.contains("is-matched");

      const startX =
        side === "left"
          ? tRect.right - arenaRect.left
          : tRect.left - arenaRect.left;
      const startY = tRect.top + tRect.height / 2 - arenaRect.top;

      const endX = imgRect.left - arenaRect.left + imgRect.width * pinXRatio;
      const endY = imgRect.top - arenaRect.top + imgRect.height * pinYRatio;

      const line = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "line",
      );
      line.setAttribute("x1", startX.toFixed(1));
      line.setAttribute("y1", startY.toFixed(1));
      line.setAttribute("x2", endX.toFixed(1));
      line.setAttribute("y2", endY.toFixed(1));
      line.setAttribute(
        "class",
        `leader-line${isMatched ? " is-matched" : ""}`,
      );
      svg.appendChild(line);

      const dot = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle",
      );
      dot.setAttribute("cx", endX.toFixed(1));
      dot.setAttribute("cy", endY.toFixed(1));
      dot.setAttribute("r", "4.5");
      dot.setAttribute("class", `leader-dot${isMatched ? " is-matched" : ""}`);
      svg.appendChild(dot);
    });
  }

  function updateAllPod2LeaderLines() {
    drawArenaLeaderLines(
      "inner-arena",
      "inner-diagram-box",
      "inner-leader-svg",
    );
    drawArenaLeaderLines(
      "outer-arena",
      "outer-diagram-box",
      "outer-leader-svg",
    );
  }

  function handleWrongZoneAttempt(targetEl) {
    window.soundFX.playSfx("wrong");
    targetEl.classList.remove("is-shaking");
    void targetEl.offsetWidth;
    targetEl.classList.add("is-shaking");

    const targetGroup = targetEl.dataset.group;
    const targetZone = targetEl.dataset.zone;
    const readoutId =
      targetGroup === "inner" ? "inner-zone-readout" : "outer-zone-readout";
    const readoutBox = document.getElementById(readoutId);
    const hint = wrongDropHints[targetGroup]?.[targetZone];

    if (readoutBox && hint) {
      readoutBox.classList.add("is-hint-warning");
      readoutBox.innerHTML = `
        <strong class="readout-title">${hint.title}</strong>
        <p class="data-text">${hint.desc}</p>
      `;
    }
  }

  function handleZoneMatch(group, zone, targetEl) {
    const info = layerZoneDetails[group][zone];
    window.soundFX.playSfx("place");

    targetEl.classList.add("is-matched");
    targetEl.innerHTML = `<span>${info.label}</span>`;
    updateAllPod2LeaderLines();

    const chipEl = document.querySelector(
      `.drag-chip[data-group="${group}"][data-zone="${zone}"]`,
    );
    if (chipEl) {
      chipEl.classList.add("is-placed");
      chipEl.classList.remove("is-selected-chip");
    }
    state.podLayers.selectedChip = null;

    const readoutId =
      group === "inner" ? "inner-zone-readout" : "outer-zone-readout";
    const readoutBox = document.getElementById(readoutId);
    readoutBox.classList.remove("is-hint-warning");
    readoutBox.innerHTML = `
      <strong class="readout-title">${info.title}</strong>
      <p class="data-text">${info.desc}</p>
    `;

    if (group === "inner") {
      state.podLayers.matchedInner.add(zone);
      if (state.podLayers.matchedInner.size === 4) {
        cutawayLitOverlay.classList.add("is-visible");
      }
    } else {
      state.podLayers.matchedOuter.add(zone);
    }

    const totalMatched =
      state.podLayers.matchedInner.size + state.podLayers.matchedOuter.size;
    document.getElementById("layers-progress-pill").textContent =
      `${totalMatched} OF 8 ZONES MATCHED`;

    if (totalMatched === 8) {
      btnCompleteLayers.disabled = false;
      document.getElementById("layers-complete-hint").textContent =
        "All 8 layers matched accurately. Restore Cartridge 2 to your Astro-Tablet.";
      updateCosmoInstruction({
        pose: "celebrate",
        voiceKey: "pod2Ready",
        text: "Every layer and sphere is mapped! Press Restore Cartridge 2 below.",
        playTyping: false,
      });
    }
  }

  document.querySelectorAll(".drag-chip").forEach((chip) => {
    chip.addEventListener("dragstart", (e) => {
      activeDraggedChip = chip;
      window.soundFX.playSfx("grab");
      e.dataTransfer.setData(
        "text/plain",
        `${chip.dataset.group}:${chip.dataset.zone}`,
      );
    });

    chip.addEventListener("dragend", () => {
      activeDraggedChip = null;
    });

    chip.addEventListener("click", () => {
      window.soundFX.playSfx("grab");
      document
        .querySelectorAll(".drag-chip")
        .forEach((c) => c.classList.remove("is-selected-chip"));
      chip.classList.add("is-selected-chip");
      state.podLayers.selectedChip = chip;
    });
  });

  document.querySelectorAll(".drop-target").forEach((target) => {
    target.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (!target.classList.contains("is-matched")) {
        target.classList.add("is-drag-over");
      }
    });

    target.addEventListener("dragleave", () => {
      target.classList.remove("is-drag-over");
    });

    target.addEventListener("drop", (e) => {
      e.preventDefault();
      target.classList.remove("is-drag-over");
      if (target.classList.contains("is-matched")) return;

      const raw = e.dataTransfer.getData("text/plain");
      const [dragGroup, dragZone] = raw
        ? raw.split(":")
        : [activeDraggedChip?.dataset.group, activeDraggedChip?.dataset.zone];

      if (
        dragGroup === target.dataset.group &&
        dragZone === target.dataset.zone
      ) {
        handleZoneMatch(dragGroup, dragZone, target);
      } else {
        handleWrongZoneAttempt(target);
      }
    });

    target.addEventListener("click", () => {
      if (
        target.classList.contains("is-matched") ||
        !state.podLayers.selectedChip
      )
        return;
      const dragGroup = state.podLayers.selectedChip.dataset.group;
      const dragZone = state.podLayers.selectedChip.dataset.zone;

      if (
        dragGroup === target.dataset.group &&
        dragZone === target.dataset.zone
      ) {
        handleZoneMatch(dragGroup, dragZone, target);
      } else {
        handleWrongZoneAttempt(target);
      }
    });
  });

  btnCompleteLayers.addEventListener("click", () => {
    completePodAndReturn(
      "layers",
      "Cartridge 2 is docked! Pod 03 is now unlocked on your dashboard.",
      "pod2Win",
    );
  });

  /* =========================================
     SCREEN 6: POD 3 - SUN-TRACKING ORBIT & SHADOW
  ========================================= */
  const orbitStage = document.getElementById("orbit-stage");
  const earthCarrier = document.getElementById("orbit-earth-carrier");
  const orbitEarthImg = document.getElementById("orbit-earth-img");
  const nightShade = document.getElementById("earth-night-shade");
  const orbitSlider = document.getElementById("orbit-angle-slider");
  const orbitDayCounter = document.getElementById("orbit-day-counter");
  const btnToggleRotation = document.getElementById("btn-toggle-rotation");
  const btnCompleteOrbit = document.getElementById("btn-complete-orbit");

  function positionEarthOnOrbit(deg) {
    const rect = orbitStage.getBoundingClientRect();
    const width = rect.width || 600;
    const height = rect.height || 375;

    const centerX = width / 2;
    const centerY = height / 2;
    const rad = (deg * Math.PI) / 180;
    const rx = width * 0.39;
    const ry = height * 0.35;

    const x = centerX + rx * Math.cos(rad);
    const y = centerY + ry * Math.sin(rad);

    earthCarrier.style.left = `${x}px`;
    earthCarrier.style.top = `${y}px`;

    const dx = x - centerX;
    const dy = y - centerY;
    const shadowAngleDeg = Math.atan2(dy, dx) * (180 / Math.PI);
    nightShade.style.transform = `rotate(${shadowAngleDeg}deg)`;

    const dayNumber = Math.max(1, Math.round((deg / 360) * 365) || 1);
    orbitDayCounter.textContent = `DAY ${dayNumber} OF 365`;
  }

  function updateOrbitCheckpointCount() {
    const spinCount = state.podOrbit.rotationTested ? 1 : 0;
    const total = spinCount + state.podOrbit.visitedSeasons.size;
    document.getElementById("orbit-progress-pill").textContent =
      `${total} OF 5 CHECKPOINTS TESTED`;

    if (total === 5) {
      btnCompleteOrbit.disabled = false;
    }
  }

  btnToggleRotation.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    state.podOrbit.isSpinning = !state.podOrbit.isSpinning;
    state.podOrbit.rotationTested = true;

    orbitEarthImg.classList.toggle("is-spinning", state.podOrbit.isSpinning);
    btnToggleRotation.textContent = state.podOrbit.isSpinning
      ? "PAUSE DAY AND NIGHT SPIN"
      : "TEST DAY AND NIGHT SPIN";

    document.getElementById("telemetry-title").textContent =
      "24-HOUR AXIAL ROTATION ACTIVE";
    document.getElementById("telemetry-desc").textContent =
      "As Earth rotates, the side facing the central Sun experiences daytime while the shadow side points away.";

    updateOrbitCheckpointCount();
  });

  orbitSlider.addEventListener("input", (e) => {
    const deg = Number(e.target.value);
    state.podOrbit.angle = deg;
    positionEarthOnOrbit(deg);
  });

  document.querySelectorAll(".season-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.soundFX.playSfx("place");
      const angle = Number(btn.getAttribute("data-angle"));
      const seasonKey = btn.getAttribute("data-season");

      state.podOrbit.angle = angle;
      orbitSlider.value = String(angle);
      positionEarthOnOrbit(angle);

      state.podOrbit.visitedSeasons.add(seasonKey);
      btn.classList.add("is-visited");

      const info = seasonDetails[seasonKey];
      document.getElementById("telemetry-title").textContent = info.title;
      document.getElementById("telemetry-desc").textContent = info.desc;

      updateOrbitCheckpointCount();
    });
  });

  btnCompleteOrbit.addEventListener("click", () => {
    completePodAndReturn(
      "orbit",
      "All three cartridges are docked! Press Restore Astro-Tablet below the slots.",
      "pod3Win",
    );
  });

  window.addEventListener("resize", () => {
    if (
      document
        .getElementById("screen-pod-orbit")
        .classList.contains("is-active")
    ) {
      positionEarthOnOrbit(state.podOrbit.angle);
    }
    if (
      document
        .getElementById("screen-pod-layers")
        .classList.contains("is-active")
    ) {
      updateAllPod2LeaderLines();
    }
  });

  /* =========================================
     SCREEN 7: FINAL 5-QUESTION QUIZ, RECAP & BADGE
  ========================================= */
  const quizActiveBox = document.getElementById("quiz-active-box");
  const quizResultBox = document.getElementById("quiz-result-box");
  const quizQuestionText = document.getElementById("quiz-question-text");
  const quizOptionsList = document.getElementById("quiz-options-list");
  const quizFeedbackPanel = document.getElementById("quiz-feedback-panel");
  const quizFeedbackText = document.getElementById("quiz-feedback-text");
  const btnQuizNext = document.getElementById("btn-quiz-next");

  function startQuiz() {
    state.quiz.currentIndex = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;

    quizActiveBox.classList.remove("is-hidden");
    quizResultBox.classList.add("is-hidden");
    updateCosmoInstruction({
      pose: "thinking",
      text: "Answer at least 4 out of 5 questions to unlock your Mission Recap and Medal.",
      playTyping: false,
    });
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const idx = state.quiz.currentIndex;
    const item = quizQuestions[idx];
    state.quiz.answered = false;

    document.getElementById("quiz-progress-label").textContent =
      `QUESTION ${idx + 1} OF ${quizQuestions.length}`;
    quizQuestionText.textContent = item.question;
    quizFeedbackPanel.classList.add("is-hidden");
    quizOptionsList.innerHTML = "";

    item.options.forEach((optionText, optionIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = optionText;
      btn.addEventListener("click", () => handleQuizAnswer(optionIdx, btn));
      quizOptionsList.appendChild(btn);
    });
  }

  function handleQuizAnswer(selectedIdx, clickedBtn) {
    if (state.quiz.answered) return;
    state.quiz.answered = true;

    const item = quizQuestions[state.quiz.currentIndex];
    const isCorrect = selectedIdx === item.correctIndex;
    const allBtns = quizOptionsList.querySelectorAll(".quiz-option-btn");

    allBtns.forEach((btn, i) => {
      btn.disabled = true;
      if (i === item.correctIndex) {
        btn.classList.add("is-correct");
      }
    });

    if (isCorrect) {
      state.quiz.score += 1;
      window.soundFX.playSfx("success");
      quizFeedbackText.textContent = `Correct. ${item.explanation}`;
    } else {
      clickedBtn.classList.add("is-wrong");
      window.soundFX.playSfx("wrong");
      quizFeedbackText.textContent = `Not quite. ${item.explanation}`;
    }

    btnQuizNext.textContent =
      state.quiz.currentIndex < quizQuestions.length - 1
        ? "NEXT QUESTION"
        : "VIEW RESULTS";
    quizFeedbackPanel.classList.remove("is-hidden");
  }

  btnQuizNext.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    if (state.quiz.currentIndex < quizQuestions.length - 1) {
      state.quiz.currentIndex += 1;
      renderQuizQuestion();
    } else {
      showQuizResults();
    }
  });

  function showQuizResults() {
    quizActiveBox.classList.add("is-hidden");
    quizResultBox.classList.remove("is-hidden");

    const passed = state.quiz.score >= 4;
    const resultTitle = document.getElementById("quiz-result-title");
    const resultMessage = document.getElementById("quiz-result-message");
    const btnViewBadge = document.getElementById("btn-view-badge");
    const summaryBox = document.getElementById("quiz-learning-summary");

    document.getElementById("quiz-score-summary").textContent =
      `SCORE ${state.quiz.score} OF ${quizQuestions.length}`;

    if (passed) {
      window.soundFX.playSfx("success");
      resultTitle.textContent = "MISSION ACCOMPLISHED";
      resultMessage.textContent =
        "Review your expedition discoveries below before claiming your official medal.";
      summaryBox.classList.remove("is-hidden");
      btnViewBadge.classList.remove("is-hidden");
      updateCosmoInstruction({
        pose: "celebrate",
        voiceKey: "quizPass",
        text: "Mission accomplished, Cadet! Review what you discovered and claim your medal.",
        playTyping: false,
      });
    } else {
      window.soundFX.playSfx("wrong");
      resultTitle.textContent = "ALMOST THERE CADET";
      resultMessage.textContent =
        "You need at least 4 correct answers to unlock the mission summary and medal. Try again.";
      summaryBox.classList.add("is-hidden");
      btnViewBadge.classList.add("is-hidden");
      updateCosmoInstruction({
        pose: "thinking",
        voiceKey: "quizFail",
        text: "Almost there, Cadet! Review your notes and try the quiz one more time.",
        playTyping: false,
      });
    }
  }

  document.getElementById("btn-open-quiz").addEventListener("click", () => {
    window.soundFX.playSfx("click");
    showScreen("screen-quiz");
    startQuiz();
  });

  document.getElementById("btn-retry-quiz").addEventListener("click", () => {
    window.soundFX.playSfx("click");
    startQuiz();
  });

  document
    .getElementById("btn-result-dashboard")
    .addEventListener("click", () => {
      window.soundFX.playSfx("click");
      updateDashboardUI();
      showScreen("screen-dashboard");
    });

  /* =========================================
     MASTER BADGE MODAL & RESTART
  ========================================= */
  const badgeModal = document.getElementById("badge-modal");

  document.getElementById("btn-view-badge").addEventListener("click", () => {
    window.soundFX.playSfx("success");
    badgeModal.classList.remove("is-hidden");
  });

  document.getElementById("btn-close-badge").addEventListener("click", () => {
    window.soundFX.playSfx("click");
    badgeModal.classList.add("is-hidden");
  });

  document
    .getElementById("btn-restart-mission")
    .addEventListener("click", () => {
      window.soundFX.playSfx("click");
      window.location.reload();
    });
});
