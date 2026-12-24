document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     APPLICATION STATE
  ========================================= */
  const studyTopics = ["shape", "layers", "orbit"];

  const introSlidesMeta = [
    {
      tablet: "assets/images/astro-tablet-full.png",
      voiceKey: "intro1",
      isLast: false,
      damageEffect: false,
    },
    {
      tablet: "assets/images/astro-tablet-broken.png",
      voiceKey: "intro2",
      isLast: false,
      damageEffect: true,
    },
    {
      tablet: "assets/images/astro-tablet-broken.png",
      voiceKey: "intro3",
      isLast: true,
      damageEffect: false,
    },
  ];

  const state = {
    lang: localStorage.getItem("ee_lang") === "tr" ? "tr" : "en",
    activeScreen: "screen-start",
    introStep: 0,
    tabletRestored: false,
    captionsEnabled: localStorage.getItem("ee_captions") === "true",
    largeText: localStorage.getItem("ee_text_large") === "true",
    reduceMotion: localStorage.getItem("ee_reduce_motion") === "true",
    shownPopups: new Set(),
    surfaceFallback: {
      intro: false,
      cosmo: false,
      takeaway: false,
    },
    lastCosmoContext: {
      pose: "welcome",
      voiceKey: "start",
      tagKey: "tagBriefing",
    },
    activeNotesTab: "shape",
    prequizStep: 0,
    podsCompleted: {
      shape: false,
      layers: false,
      orbit: false,
    },
    podShape: {
      inspectedClues: new Set(),
      feedbackState: "prompt",
    },
    podLayers: {
      activeStage: "inner",
      matchedInner: new Set(),
      matchedOuter: new Set(),
      selectedChip: null,
      readout: {
        inner: { type: "ready", zone: null },
        outer: { type: "ready", zone: null },
      },
    },
    podOrbit: {
      activeStage: "rotation",
      rotationTested: false,
      isSpinning: false,
      visitedSeasons: new Set(),
      angle: 0,
      telemetry: { type: "ready", seasonKey: null },
    },
    quiz: {
      currentIndex: 0,
      score: 0,
      answered: false,
      selectedIdx: null,
      completedPassed: false,
    },
  };

  function dict() {
    return window.I18N[state.lang] || window.I18N.en;
  }

  function getNested(obj, path) {
    return path
      .split(".")
      .reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  let activeDraggedChip = null;
  let activeTakeawayPodKey = null;
  let activeTakeawayVoiceKey = null;
  let activeVoiceStatus = { playing: false, key: null };

  /* =========================================
     DOM REFERENCES
  ========================================= */
  const missionHeader = document.getElementById("mission-header");
  const btnNavDashboard = document.getElementById("btn-nav-dashboard");
  const topbarStatusGroup = document.getElementById("topbar-status-group");
  const frameBackdrop = document.getElementById("frame-backdrop");
  const scrollArea = document.getElementById("app");

  const btnFieldNotes = document.getElementById("btn-field-notes");
  const missionStepper = document.getElementById("mission-stepper");
  const nextStepText = document.getElementById("next-step-text");
  const dashboardContainer = document.querySelector(".dashboard-container");

  // Intro
  const stormFlash = document.getElementById("storm-flash");
  const introStepPill = document.getElementById("intro-step-indicator");
  const introTabletImg = document.getElementById("intro-tablet-img");
  const introVoiceIndicator = document.getElementById("intro-voice-indicator");
  const introCueText = document.getElementById("intro-cue-text");
  const introNarration = document.getElementById("intro-narration-text");
  const btnIntroReplay = document.getElementById("btn-intro-replay");
  const btnIntroCc = document.getElementById("btn-intro-cc");
  const btnIntroNext = document.getElementById("btn-intro-next");

  // Cosmo Modal
  const cosmoModal = document.getElementById("cosmo-modal");
  const cosmoModalImg = document.getElementById("cosmo-modal-img");
  const cosmoModalTag = document.getElementById("cosmo-modal-tag");
  const cosmoVoiceIndicator = document.getElementById("cosmo-voice-indicator");
  const cosmoModalCue = document.getElementById("cosmo-modal-cue");
  const cosmoModalText = document.getElementById("cosmo-modal-text");
  const btnCosmoHelp = document.getElementById("btn-cosmo-help");
  const btnCosmoCc = document.getElementById("btn-cosmo-cc");
  const btnCosmoReplay = document.getElementById("btn-cosmo-replay");
  const btnCosmoGotIt = document.getElementById("btn-cosmo-gotit");

  // Settings Modal
  const btnSettings = document.getElementById("btn-toggle-settings");
  const settingsModal = document.getElementById("settings-modal");
  const btnCloseSettings = document.getElementById("btn-close-settings");
  const btnMute = document.getElementById("btn-toggle-mute");
  const btnBgm = document.getElementById("btn-toggle-bgm");
  const btnCaptions = document.getElementById("btn-toggle-captions");
  const btnTextSize = document.getElementById("btn-toggle-textsize");
  const btnMotion = document.getElementById("btn-toggle-motion");

  // Fullscreen
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const fsIconEnter = document.getElementById("fs-icon-enter");
  const fsIconExit = document.getElementById("fs-icon-exit");
  const fsBtnLabel = document.getElementById("fs-btn-label");

  // Pod Takeaway Modal
  const podTakeawayModal = document.getElementById("pod-takeaway-modal");
  const takeawayCosmoImg = document.getElementById("takeaway-cosmo-img");
  const takeawayVoiceIndicator = document.getElementById(
    "takeaway-voice-indicator",
  );
  const takeawayTitle = document.getElementById("takeaway-title");
  const takeawayCosmoCue = document.getElementById("takeaway-cosmo-cue");
  const takeawayCosmoLine = document.getElementById("takeaway-cosmo-line");
  const takeawayBullets = document.getElementById("takeaway-bullets");
  const btnTakeawayCc = document.getElementById("btn-takeaway-cc");
  const btnTakeawayReplay = document.getElementById("btn-takeaway-replay");
  const btnTakeawayContinue = document.getElementById("btn-takeaway-continue");

  // Notes Modal (Tabs)
  const notesModal = document.getElementById("notes-modal");
  const notesTabPanel = document.getElementById("notes-tab-panel");
  const btnCloseNotes = document.getElementById("btn-close-notes");

  // Pre-Quiz Modal (Sequential Cards)
  const prequizModal = document.getElementById("prequiz-modal");
  const prequizStepPill = document.getElementById("prequiz-step-pill");
  const prequizCardPanel = document.getElementById("prequiz-card-panel");
  const btnPrequizCancel = document.getElementById("btn-prequiz-cancel");
  const btnPrequizPrev = document.getElementById("btn-prequiz-prev");
  const btnPrequizNext = document.getElementById("btn-prequiz-next");
  const btnPrequizStart = document.getElementById("btn-prequiz-start");

  // Pod 1
  const pod1EvidenceGrid = document.getElementById("pod1-evidence-grid");
  const modelChoiceSection = document.getElementById("model-choice-section");
  const shapeFeedback = document.getElementById("shape-verdict-feedback");
  const btnChooseFlat = document.getElementById("btn-choose-flat");
  const btnChooseSphere = document.getElementById("btn-choose-sphere");

  // Pod 2
  const pod2SubstepA = document.getElementById("pod2-substep-a");
  const pod2SubstepB = document.getElementById("pod2-substep-b");
  const pod2StageInner = document.getElementById("pod2-stage-inner");
  const pod2StageOuter = document.getElementById("pod2-stage-outer");
  const cutawayLitOverlay = document.getElementById("cutaway-lit-img");
  const btnPod2NextStage = document.getElementById("btn-pod2-next-stage");
  const btnPod2PrevStage = document.getElementById("btn-pod2-prev-stage");
  const pod2CompleteBar = document.getElementById("pod2-complete-bar");
  const btnCompleteLayers = document.getElementById("btn-complete-layers");

  // Pod 3
  const pod3SubstepRot = document.getElementById("pod3-substep-rot");
  const pod3SubstepRev = document.getElementById("pod3-substep-rev");
  const pod3StageRotation = document.getElementById("pod3-stage-rotation");
  const pod3StageRevolution = document.getElementById("pod3-stage-revolution");
  const orbitStage = document.getElementById("orbit-stage");
  const earthCarrier = document.getElementById("orbit-earth-carrier");
  const orbitEarthImg = document.getElementById("orbit-earth-img");
  const nightShade = document.getElementById("earth-night-shade");
  const earthSpinBadge = document.getElementById("earth-spin-badge");
  const orbitSliderRow = document.getElementById("orbit-slider-row");
  const orbitSlider = document.getElementById("orbit-angle-slider");
  const orbitDayCounter = document.getElementById("orbit-day-counter");
  const btnToggleRotation = document.getElementById("btn-toggle-rotation");
  const rotReadoutText = document.getElementById("rot-readout-text");
  const btnPod3NextStage = document.getElementById("btn-pod3-next-stage");
  const btnPod3PrevStage = document.getElementById("btn-pod3-prev-stage");
  const btnCompleteOrbit = document.getElementById("btn-complete-orbit");

  // Quiz & Badge
  const quizActiveBox = document.getElementById("quiz-active-box");
  const quizFailBox = document.getElementById("quiz-fail-box");
  const quizQuestionText = document.getElementById("quiz-question-text");
  const quizOptionsList = document.getElementById("quiz-options-list");
  const quizFeedbackPanel = document.getElementById("quiz-feedback-panel");
  const quizFeedbackText = document.getElementById("quiz-feedback-text");
  const btnQuizNext = document.getElementById("btn-quiz-next");
  const btnBadgeHome = document.getElementById("btn-badge-home");

  /* =========================================
     HELPERS: AUDIO-FIRST CAPTIONS & VOICE
  ========================================= */
  function getCompletedPodCount() {
    return Object.values(state.podsCompleted).filter(Boolean).length;
  }

  function isCaptionForced(surfaceKey, voiceKey) {
    return Boolean(
      window.soundFX.isMuted ||
      state.surfaceFallback[surfaceKey] ||
      !voiceKey ||
      !window.soundFX.hasVoiceClip(voiceKey),
    );
  }

  function syncSurfaceCaption(surfaceKey, voiceKey, textEl, ccBtnEl) {
    if (!textEl || !ccBtnEl) return;
    const shouldShow =
      state.captionsEnabled || isCaptionForced(surfaceKey, voiceKey);
    textEl.classList.toggle("is-hidden", !shouldShow);
    ccBtnEl.classList.toggle("is-active", shouldShow);
    ccBtnEl.setAttribute("aria-pressed", String(shouldShow));
  }

  function syncAllCaptions() {
    const introVoiceKey = introSlidesMeta[state.introStep].voiceKey;
    syncSurfaceCaption("intro", introVoiceKey, introNarration, btnIntroCc);
    syncSurfaceCaption(
      "cosmo",
      state.lastCosmoContext.voiceKey,
      cosmoModalText,
      btnCosmoCc,
    );
    syncSurfaceCaption(
      "takeaway",
      activeTakeawayVoiceKey,
      takeawayCosmoLine,
      btnTakeawayCc,
    );
  }

  function toggleGlobalCaptions() {
    window.soundFX.playSfx("click");
    state.captionsEnabled = !state.captionsEnabled;
    localStorage.setItem("ee_captions", String(state.captionsEnabled));
    syncSettingsUI();
    syncAllCaptions();
  }

  function syncVoiceIndicators() {
    const { playing, key } = activeVoiceStatus;
    const introKey = introSlidesMeta[state.introStep].voiceKey;

    introVoiceIndicator.classList.toggle(
      "is-hidden",
      !(playing && state.activeScreen === "screen-intro" && key === introKey),
    );
    cosmoVoiceIndicator.classList.toggle(
      "is-hidden",
      !(
        playing &&
        !cosmoModal.classList.contains("is-hidden") &&
        key === state.lastCosmoContext.voiceKey
      ),
    );
    takeawayVoiceIndicator.classList.toggle(
      "is-hidden",
      !(
        playing &&
        !podTakeawayModal.classList.contains("is-hidden") &&
        key === activeTakeawayVoiceKey
      ),
    );
  }

  window.soundFX.setVoiceStateListener((status) => {
    activeVoiceStatus = {
      playing: Boolean(status.playing),
      key: status.key || null,
    };
    syncVoiceIndicators();
  });

  function playNarratedVoice(
    surfaceKey,
    voiceKey,
    { playTypingFallback = true } = {},
  ) {
    state.surfaceFallback[surfaceKey] = false;

    const played = window.soundFX.playVoice(voiceKey, {
      onStart: () => {
        state.surfaceFallback[surfaceKey] = false;
        syncAllCaptions();
      },
      onFallback: (reason) => {
        state.surfaceFallback[surfaceKey] = true;
        syncAllCaptions();
        if (playTypingFallback && reason !== "muted") {
          window.soundFX.playSfx("typing");
        }
      },
    });

    if (!played) {
      state.surfaceFallback[surfaceKey] = true;
    }
    syncAllCaptions();
    syncVoiceIndicators();
    return played;
  }

  /* =========================================
     SIGNALING STEPPER & NEXT-STEP BANNER
  ========================================= */
  function clearNextActionHighlights() {
    document.querySelectorAll(".is-next-action").forEach((el) => {
      el.classList.remove("is-next-action");
    });
  }

  function renderSignalingUI() {
    const sg = dict().signaling;
    const hideStepper =
      state.activeScreen === "screen-start" ||
      state.activeScreen === "screen-intro" ||
      state.activeScreen === "screen-badge-complete";
    missionStepper.classList.toggle("is-hidden", hideStepper);

    const hideNotesBtn =
      state.activeScreen === "screen-start" ||
      state.activeScreen === "screen-badge-complete" ||
      (state.activeScreen === "screen-quiz" &&
        !quizActiveBox.classList.contains("is-hidden"));
    btnFieldNotes.classList.toggle("is-hidden", hideNotesBtn);

    clearNextActionHighlights();
    const count = getCompletedPodCount();
    const doneMap = {
      dashboard: state.activeScreen !== "screen-dashboard",
      shape: state.podsCompleted.shape,
      layers: state.podsCompleted.layers,
      orbit: state.podsCompleted.orbit,
      restore: state.tabletRestored,
      quiz: state.quiz.completedPassed,
      badge: state.quiz.completedPassed,
    };

    const currentStepKey =
      state.activeScreen === "screen-dashboard"
        ? state.tabletRestored
          ? "quiz"
          : count === 3
            ? "restore"
            : "dashboard"
        : state.activeScreen === "screen-pod-shape"
          ? "shape"
          : state.activeScreen === "screen-pod-layers"
            ? "layers"
            : state.activeScreen === "screen-pod-orbit"
              ? "orbit"
              : state.activeScreen === "screen-quiz"
                ? "quiz"
                : "dashboard";

    missionStepper.querySelectorAll(".stepper-item").forEach((item) => {
      const key = item.dataset.step;
      item.classList.toggle("is-current", key === currentStepKey);
      item.classList.toggle(
        "is-done",
        key !== currentStepKey && Boolean(doneMap[key]),
      );
    });

    if (dashboardContainer) {
      dashboardContainer.classList.toggle(
        "prioritize-pods",
        count < 3 && !state.tabletRestored,
      );
    }

    ["pod-card-shape", "pod-card-layers", "pod-card-orbit"].forEach((id) => {
      const card = document.getElementById(id);
      if (card) card.setAttribute("data-next-label", sg.nextBadge);
    });

    if (state.activeScreen === "screen-dashboard") {
      if (state.tabletRestored) {
        nextStepText.textContent = sg.nextDashQuiz;
        document
          .getElementById("btn-open-quiz")
          .classList.add("is-next-action");
      } else if (count === 0) {
        nextStepText.textContent = sg.nextDashPod1;
        document
          .getElementById("pod-card-shape")
          .classList.add("is-next-action");
      } else if (count === 1) {
        nextStepText.textContent = sg.nextDashPod2;
        document
          .getElementById("pod-card-layers")
          .classList.add("is-next-action");
      } else if (count === 2) {
        nextStepText.textContent = sg.nextDashPod3;
        document
          .getElementById("pod-card-orbit")
          .classList.add("is-next-action");
      } else {
        nextStepText.textContent = sg.nextDashRestore;
        document
          .getElementById("btn-restore-tablet")
          .classList.add("is-next-action");
      }
    } else if (state.activeScreen === "screen-pod-shape") {
      const opened = state.podShape.inspectedClues.size;
      nextStepText.textContent =
        opened < 3 ? sg.nextPod1Clues(opened) : sg.nextPod1Model;
    } else if (state.activeScreen === "screen-pod-layers") {
      const inCount = state.podLayers.matchedInner.size;
      const outCount = state.podLayers.matchedOuter.size;
      if (state.podLayers.activeStage === "inner") {
        if (inCount < 4) {
          nextStepText.textContent = sg.nextPod2Inner(inCount);
        } else {
          nextStepText.textContent = sg.nextPod2NextStage;
          btnPod2NextStage.classList.add("is-next-action");
        }
      } else if (outCount < 4) {
        nextStepText.textContent = sg.nextPod2Outer(outCount);
      } else {
        nextStepText.textContent = sg.nextPod2Done;
        btnCompleteLayers.classList.add("is-next-action");
      }
    } else if (state.activeScreen === "screen-pod-orbit") {
      const seasonCount = state.podOrbit.visitedSeasons.size;
      if (state.podOrbit.activeStage === "rotation") {
        if (!state.podOrbit.rotationTested) {
          nextStepText.textContent = sg.nextPod3Spin;
        } else {
          nextStepText.textContent = sg.nextPod3NextStage;
          btnPod3NextStage.classList.add("is-next-action");
        }
      } else if (seasonCount < 4) {
        nextStepText.textContent = sg.nextPod3Seasons(seasonCount);
      } else {
        nextStepText.textContent = sg.nextPod3Done;
        btnCompleteOrbit.classList.add("is-next-action");
      }
    } else if (state.activeScreen === "screen-quiz") {
      nextStepText.textContent = sg.nextQuiz;
    }
  }

  /* =========================================
     SHARED STUDY CARD RENDERER (NOTES & PRE-QUIZ)
  ========================================= */
  function renderStudyCardInto(containerEl, topicKey) {
    if (!containerEl) return;
    const card = dict().studyCards[topicKey];
    if (!card) return;

    containerEl.innerHTML = `
      <h3 class="study-panel-title">${card.title}</h3>
      <div class="micro-card-list">
        ${card.items
          .map(
            (it) => `
          <div class="micro-card-item">
            <span class="micro-card-term">${it.term}</span>
            <span class="micro-card-sub">${it.sub}</span>
            <span class="micro-card-fact">${it.fact}</span>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }

  function renderNotesModal() {
    document.querySelectorAll("#notes-tabs .study-tab-btn").forEach((btn) => {
      const isActive = btn.dataset.tab === state.activeNotesTab;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    renderStudyCardInto(notesTabPanel, state.activeNotesTab);
  }

  function renderPrequizModal() {
    const pq = dict().prequizModal;
    const total = studyTopics.length;
    const step = state.prequizStep;

    prequizStepPill.textContent = pq.stepOf(step + 1, total);
    document.querySelectorAll("#prequiz-dots .prequiz-dot").forEach((dot) => {
      const idx = Number(dot.dataset.dot);
      dot.classList.toggle("is-active", idx === step);
      dot.classList.toggle("is-done", idx < step);
    });

    renderStudyCardInto(prequizCardPanel, studyTopics[step]);

    btnPrequizPrev.disabled = step === 0;
    const isLast = step === total - 1;
    btnPrequizNext.classList.toggle("is-hidden", isLast);
    btnPrequizStart.classList.toggle("is-hidden", !isLast);
    if (!isLast) {
      btnPrequizNext.textContent = pq.nextOf(step + 2, total);
    }
  }

  /* =========================================
     COSMO POP-UP MODAL (AUDIO-FIRST + KEYWORD CUE)
  ========================================= */
  function setCosmoContext({
    pose = "welcome",
    voiceKey = "start",
    tagKey = "tagBriefing",
  }) {
    state.lastCosmoContext = { pose, voiceKey, tagKey };
  }

  function renderCosmoModalContent() {
    const t = dict();
    const { pose, voiceKey, tagKey } = state.lastCosmoContext;
    const poseMap = {
      welcome: "assets/images/cosmo-welcome.png",
      thinking: "assets/images/cosmo-thinking.png",
      celebrate: "assets/images/cosmo-celebrate.png",
    };

    cosmoModalImg.src = poseMap[pose] || poseMap.welcome;
    cosmoModalTag.textContent = t.cosmo[tagKey] || t.cosmo.tagBriefing;
    cosmoModalCue.textContent = t.cosmoCues[voiceKey] || "";
    cosmoModalText.textContent = t.cosmoLines[voiceKey] || "";
    syncSurfaceCaption("cosmo", voiceKey, cosmoModalText, btnCosmoCc);
  }

  function showCosmoPopup({
    pose = "welcome",
    voiceKey,
    tagKey = "tagBriefing",
    playTypingFallback = true,
  }) {
    setCosmoContext({ pose, voiceKey, tagKey });
    renderCosmoModalContent();
    cosmoModal.classList.remove("is-hidden");
    playNarratedVoice("cosmo", voiceKey, { playTypingFallback });
  }

  function closeCosmoPopup() {
    window.soundFX.stopVoice();
    cosmoModal.classList.add("is-hidden");
    syncVoiceIndicators();
    if (state.activeScreen === "screen-pod-layers") {
      schedulePod2LeaderLines();
    }
  }

  btnCosmoHelp.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    showCosmoPopup({ ...state.lastCosmoContext, tagKey: "tagHelp" });
  });

  btnCosmoCc.addEventListener("click", toggleGlobalCaptions);

  btnCosmoReplay.addEventListener("click", () => {
    playNarratedVoice("cosmo", state.lastCosmoContext.voiceKey, {
      playTypingFallback: true,
    });
  });

  btnCosmoGotIt.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    closeCosmoPopup();
  });

  cosmoModal.addEventListener("click", (e) => {
    if (e.target === cosmoModal) closeCosmoPopup();
  });

  /* =========================================
     SETTINGS & ACCESSIBILITY MODAL
  ========================================= */
  function syncSettingsUI() {
    const s = dict().settings;

    btnMute.textContent = window.soundFX.isMuted ? s.off : s.on;
    btnMute.classList.toggle("is-muted", window.soundFX.isMuted);

    btnBgm.textContent = window.soundFX.bgmEnabled ? s.on : s.off;
    btnBgm.classList.toggle("is-muted", !window.soundFX.bgmEnabled);

    btnCaptions.textContent = state.captionsEnabled ? s.on : s.off;
    btnCaptions.classList.toggle("is-muted", !state.captionsEnabled);

    document.documentElement.classList.toggle("is-large-text", state.largeText);
    btnTextSize.textContent = state.largeText ? s.large : s.standard;
    btnTextSize.classList.toggle("is-muted", !state.largeText);

    document.body.classList.toggle("reduce-motion", state.reduceMotion);
    btnMotion.textContent = state.reduceMotion ? s.on : s.off;
    btnMotion.classList.toggle("is-muted", !state.reduceMotion);

    if (state.activeScreen === "screen-pod-layers") {
      schedulePod2LeaderLines();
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

  btnSettings.addEventListener("click", openSettingsModal);
  btnCloseSettings.addEventListener("click", closeSettingsModal);

  settingsModal.addEventListener("click", (e) => {
    if (e.target === settingsModal) closeSettingsModal();
  });

  btnMute.addEventListener("click", () => {
    window.soundFX.toggleMute();
    syncSettingsUI();
    syncAllCaptions();
    syncVoiceIndicators();
    if (!window.soundFX.isMuted) window.soundFX.playSfx("click");
  });

  btnBgm.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    window.soundFX.toggleBgm();
    syncSettingsUI();
  });

  btnCaptions.addEventListener("click", toggleGlobalCaptions);

  btnTextSize.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    state.largeText = !state.largeText;
    localStorage.setItem("ee_text_large", String(state.largeText));
    syncSettingsUI();
  });

  btnMotion.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    state.reduceMotion = !state.reduceMotion;
    localStorage.setItem("ee_reduce_motion", String(state.reduceMotion));
    syncSettingsUI();
  });

  /* =========================================
     TAKEAWAY, NOTES & PRE-QUIZ MODALS
  ========================================= */
  function openPodTakeawayModal(podKey, winVoiceKey, shouldPlayVoice = true) {
    const t = dict();
    const tm = t.takeawayModal;
    activeTakeawayPodKey = podKey;
    activeTakeawayVoiceKey = winVoiceKey;

    takeawayCosmoImg.src = "assets/images/cosmo-celebrate.png";
    takeawayCosmoCue.textContent = t.cosmoCues[winVoiceKey] || "";
    takeawayCosmoLine.textContent = t.cosmoLines[winVoiceKey] || "";

    const config =
      podKey === "shape"
        ? {
            title: tm.shapeTitle,
            bullets: tm.shapeBullets,
            btn: tm.continuePod2,
          }
        : podKey === "layers"
          ? {
              title: tm.layersTitle,
              bullets: tm.layersBullets,
              btn: tm.continuePod3,
            }
          : {
              title: tm.orbitTitle,
              bullets: tm.orbitBullets,
              btn: tm.continueRestore,
            };

    takeawayTitle.textContent = config.title;
    takeawayBullets.innerHTML = config.bullets
      .map((b) => `<p class="takeaway-bullet">${b}</p>`)
      .join("");
    btnTakeawayContinue.textContent = config.btn;
    podTakeawayModal.classList.remove("is-hidden");

    if (shouldPlayVoice) {
      playNarratedVoice("takeaway", winVoiceKey, { playTypingFallback: false });
    } else {
      syncSurfaceCaption(
        "takeaway",
        winVoiceKey,
        takeawayCosmoLine,
        btnTakeawayCc,
      );
    }
  }

  function finishTakeawayAndReturn() {
    window.soundFX.playSfx("click");
    window.soundFX.stopVoice();
    podTakeawayModal.classList.add("is-hidden");
    activeTakeawayPodKey = null;
    activeTakeawayVoiceKey = null;
    syncVoiceIndicators();
    updateDashboardUI();
    showScreen("screen-dashboard");
  }

  btnTakeawayCc.addEventListener("click", toggleGlobalCaptions);

  btnTakeawayReplay.addEventListener("click", () => {
    if (activeTakeawayVoiceKey) {
      playNarratedVoice("takeaway", activeTakeawayVoiceKey, {
        playTypingFallback: true,
      });
    }
  });

  btnTakeawayContinue.addEventListener("click", finishTakeawayAndReturn);

  btnFieldNotes.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    if (state.activeScreen === "screen-pod-shape")
      state.activeNotesTab = "shape";
    else if (state.activeScreen === "screen-pod-layers")
      state.activeNotesTab = "layers";
    else if (state.activeScreen === "screen-pod-orbit")
      state.activeNotesTab = "orbit";
    renderNotesModal();
    notesModal.classList.remove("is-hidden");
  });

  document.querySelectorAll("#notes-tabs .study-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.soundFX.playSfx("click");
      state.activeNotesTab = btn.dataset.tab;
      renderNotesModal();
    });
  });

  btnCloseNotes.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    notesModal.classList.add("is-hidden");
  });

  notesModal.addEventListener("click", (e) => {
    if (e.target === notesModal) notesModal.classList.add("is-hidden");
  });

  btnPrequizCancel.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    prequizModal.classList.add("is-hidden");
  });

  btnPrequizPrev.addEventListener("click", () => {
    if (state.prequizStep === 0) return;
    window.soundFX.playSfx("click");
    state.prequizStep -= 1;
    renderPrequizModal();
  });

  btnPrequizNext.addEventListener("click", () => {
    if (state.prequizStep >= studyTopics.length - 1) return;
    window.soundFX.playSfx("click");
    state.prequizStep += 1;
    renderPrequizModal();
  });

  btnPrequizStart.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    prequizModal.classList.add("is-hidden");
    showScreen("screen-quiz");
    startQuiz();
  });

  prequizModal.addEventListener("click", (e) => {
    if (e.target === prequizModal) prequizModal.classList.add("is-hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!settingsModal.classList.contains("is-hidden")) {
      closeSettingsModal();
    } else if (!notesModal.classList.contains("is-hidden")) {
      notesModal.classList.add("is-hidden");
    } else if (!prequizModal.classList.contains("is-hidden")) {
      prequizModal.classList.add("is-hidden");
    } else if (!podTakeawayModal.classList.contains("is-hidden")) {
      finishTakeawayAndReturn();
    } else if (!cosmoModal.classList.contains("is-hidden")) {
      closeCosmoPopup();
    }
  });

  /* =========================================
     FULLSCREEN TOGGLE (BOTTOM RIGHT)
  ========================================= */
  const fsSupported = Boolean(
    document.documentElement.requestFullscreen ||
    document.documentElement.webkitRequestFullscreen,
  );

  function getFullscreenElement() {
    return (
      document.fullscreenElement || document.webkitFullscreenElement || null
    );
  }

  function syncFullscreenUI() {
    if (!fsSupported) {
      btnFullscreen.classList.add("is-hidden");
      return;
    }

    const isFs = Boolean(getFullscreenElement());
    document.body.classList.toggle("is-fullscreen", isFs);
    fsIconEnter.classList.toggle("is-hidden", isFs);
    fsIconExit.classList.toggle("is-hidden", !isFs);

    const fsText = isFs ? dict().fullscreen.exit : dict().fullscreen.enter;
    fsBtnLabel.textContent = fsText;
    btnFullscreen.setAttribute("aria-label", fsText);
    btnFullscreen.title = fsText;

    if (state.activeScreen === "screen-pod-layers") {
      schedulePod2LeaderLines();
    }
    if (state.activeScreen === "screen-pod-orbit") {
      requestAnimationFrame(() => positionEarthOnOrbit(state.podOrbit.angle));
      setTimeout(() => positionEarthOnOrbit(state.podOrbit.angle), 260);
    }
  }

  btnFullscreen.addEventListener("click", () => {
    if (!fsSupported) return;
    window.soundFX.playSfx("click");

    if (!getFullscreenElement()) {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        el.requestFullscreen().catch(() => {});
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
  });

  document.addEventListener("fullscreenchange", syncFullscreenUI);
  document.addEventListener("webkitfullscreenchange", syncFullscreenUI);

  /* =========================================
     LANGUAGE SWITCHING (EN / TR) WITHOUT RESET
  ========================================= */
  function applyStaticI18n() {
    const t = dict();
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNested(t, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isCurrent = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", String(isCurrent));
    });
  }

  function applyLanguage(newLang, playClickSound = false) {
    state.lang = newLang === "tr" ? "tr" : "en";
    localStorage.setItem("ee_lang", state.lang);
    window.soundFX.setLanguage(state.lang);

    state.surfaceFallback.intro = false;
    state.surfaceFallback.cosmo = false;
    state.surfaceFallback.takeaway = false;

    if (playClickSound) {
      window.soundFX.playSfx("click");
    }

    applyStaticI18n();
    syncSettingsUI();
    syncFullscreenUI();
    renderIntroTextOnly();
    updateDashboardUI();
    renderPod1UI();
    renderPod2UI();
    renderPod3UI();
    renderQuizUI();
    renderBadgeUI();
    renderCosmoModalContent();

    if (!notesModal.classList.contains("is-hidden")) {
      renderNotesModal();
    }
    if (!prequizModal.classList.contains("is-hidden")) {
      renderPrequizModal();
    }
    if (
      !podTakeawayModal.classList.contains("is-hidden") &&
      activeTakeawayPodKey &&
      activeTakeawayVoiceKey
    ) {
      openPodTakeawayModal(activeTakeawayPodKey, activeTakeawayVoiceKey, false);
    }

    syncAllCaptions();
    syncVoiceIndicators();
    renderSignalingUI();

    if (state.activeScreen === "screen-pod-layers") {
      schedulePod2LeaderLines();
    }
    if (state.activeScreen === "screen-pod-orbit") {
      requestAnimationFrame(() => positionEarthOnOrbit(state.podOrbit.angle));
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang !== state.lang) {
        applyLanguage(targetLang, true);
      }
    });
  });

  /* =========================================
     SCREEN NAVIGATION
  ========================================= */
  function showScreen(screenId) {
    state.activeScreen = screenId;

    document.querySelectorAll(".screen").forEach((sec) => {
      sec.classList.remove("is-active");
    });

    const target = document.getElementById(screenId);
    if (target) target.classList.add("is-active");

    const isMinimalHeader = screenId === "screen-start";
    const hideDashboardNav =
      screenId === "screen-start" ||
      screenId === "screen-intro" ||
      screenId === "screen-badge-complete";
    const isLobbyBackdrop =
      screenId === "screen-start" ||
      screenId === "screen-intro" ||
      screenId === "screen-dashboard";

    missionHeader.classList.toggle("is-minimal-header", isMinimalHeader);
    btnNavDashboard.classList.toggle("is-hidden", hideDashboardNav);
    topbarStatusGroup.classList.toggle("is-hidden", hideDashboardNav);

    frameBackdrop.className = `backdrop-layer ${isLobbyBackdrop ? "backdrop-lab" : "backdrop-space"}`;
    window.soundFX.playBgm(isLobbyBackdrop ? "lobby" : "mission");

    syncVoiceIndicators();
    renderSignalingUI();
    scrollArea.scrollTo({ top: 0, behavior: "smooth" });
  }

  btnNavDashboard.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    window.soundFX.stopVoice();
    updateDashboardUI();
    showScreen("screen-dashboard");
    setCosmoContext({
      pose: state.tabletRestored ? "celebrate" : "thinking",
      voiceKey: state.tabletRestored ? "restored" : "dashStart",
      tagKey: "tagHelp",
    });
  });

  /* =========================================
     SCREEN 1 & 2: START & SKIPPABLE INTRO
  ========================================= */
  function renderIntroTextOnly() {
    const t = dict();
    const meta = introSlidesMeta[state.introStep];
    introStepPill.textContent = t.intro.stepOf(
      state.introStep + 1,
      introSlidesMeta.length,
    );
    introCueText.textContent = t.cosmoCues[meta.voiceKey] || "";
    introNarration.textContent = t.cosmoLines[meta.voiceKey] || "";
    btnIntroNext.textContent = meta.isLast ? t.intro.enterDash : t.intro.next;
    syncSurfaceCaption("intro", meta.voiceKey, introNarration, btnIntroCc);
  }

  function renderIntroSlide(index) {
    state.introStep = index;
    const meta = introSlidesMeta[index];
    introTabletImg.src = meta.tablet;
    renderIntroTextOnly();

    setCosmoContext({
      pose: meta.damageEffect ? "thinking" : "welcome",
      voiceKey: meta.voiceKey,
      tagKey: "tagBriefing",
    });

    introTabletImg.classList.remove("is-shaking");
    if (meta.damageEffect) {
      window.soundFX.playSfx("glitch");
      stormFlash.classList.add("is-flashing");
      void introTabletImg.offsetWidth;
      introTabletImg.classList.add("is-shaking");
      setTimeout(() => stormFlash.classList.remove("is-flashing"), 320);
      playNarratedVoice("intro", meta.voiceKey, { playTypingFallback: false });
    } else {
      playNarratedVoice("intro", meta.voiceKey, { playTypingFallback: true });
    }
  }

  document.getElementById("btn-start-mission").addEventListener("click", () => {
    window.soundFX.playSfx("click");
    window.soundFX.playBgm("lobby");
    showScreen("screen-intro");
    renderIntroSlide(0);
  });

  btnIntroCc.addEventListener("click", toggleGlobalCaptions);

  btnIntroReplay.addEventListener("click", () => {
    const meta = introSlidesMeta[state.introStep];
    playNarratedVoice("intro", meta.voiceKey, { playTypingFallback: true });
  });

  btnIntroNext.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    if (state.introStep < introSlidesMeta.length - 1) {
      renderIntroSlide(state.introStep + 1);
    } else {
      enterDashboardFromIntro();
    }
  });

  document.getElementById("btn-skip-intro").addEventListener("click", () => {
    window.soundFX.playSfx("click");
    enterDashboardFromIntro();
  });

  function enterDashboardFromIntro() {
    window.soundFX.stopVoice();
    updateDashboardUI();
    showScreen("screen-dashboard");

    if (!state.shownPopups.has("dashStart")) {
      state.shownPopups.add("dashStart");
      showCosmoPopup({
        pose: "thinking",
        voiceKey: "dashStart",
        tagKey: "tagBriefing",
      });
    } else {
      setCosmoContext({
        pose: "thinking",
        voiceKey: "dashStart",
        tagKey: "tagHelp",
      });
    }
  }

  /* =========================================
     SCREEN 3: DASHBOARD & SEQUENTIAL PODS
  ========================================= */
  function updateDashboardUI() {
    const t = dict();
    const d = t.dash;
    const count = getCompletedPodCount();

    document.getElementById("topbar-cartridge-count").textContent =
      t.nav.cartridgeCount(count);

    const tabletImg = document.getElementById("dashboard-tablet-img");
    const integrityBadge = document.getElementById("tablet-integrity-label");
    const btnRestore = document.getElementById("btn-restore-tablet");
    const btnOpenQuiz = document.getElementById("btn-open-quiz");

    if (state.tabletRestored) {
      tabletImg.src = "assets/images/astro-tablet-full.png";
      integrityBadge.textContent = d.integrityRestored;
      integrityBadge.className = "integrity-badge is-restored";
      btnRestore.classList.add("is-hidden");
      btnOpenQuiz.classList.remove("is-hidden");
    } else {
      btnRestore.classList.remove("is-hidden");
      btnOpenQuiz.classList.add("is-hidden");

      if (count === 0) {
        tabletImg.src = "assets/images/astro-tablet-broken.png";
        integrityBadge.textContent = d.integrityCritical;
        integrityBadge.className = "integrity-badge is-warning";
      } else if (count === 1) {
        tabletImg.src = "assets/images/astro-tablet-step1.png";
        integrityBadge.textContent = d.integrityPercent(33);
        integrityBadge.className = "integrity-badge is-warning";
      } else if (count === 2) {
        tabletImg.src = "assets/images/astro-tablet-step2.png";
        integrityBadge.textContent = d.integrityPercent(66);
        integrityBadge.className = "integrity-badge is-warning";
      } else {
        tabletImg.src = "assets/images/astro-tablet-step2.png";
        integrityBadge.textContent = d.integrityReady;
        integrityBadge.className = "integrity-badge is-restored";
      }

      btnRestore.disabled = count < 3;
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

    // Pod 1
    const p1Done = state.podsCompleted.shape;
    document
      .getElementById("pod-card-shape")
      .classList.toggle("is-completed", p1Done);
    const b1 = document.getElementById("pod-status-shape");
    b1.textContent = p1Done ? d.restored : d.ready;
    b1.className = `pod-badge ${p1Done ? "is-done" : "is-pending"}`;
    document.getElementById("btn-launch-shape").textContent = p1Done
      ? d.reviewPod(1)
      : d.enterPod(1);

    // Pod 2
    const p2Unlocked = p1Done;
    const p2Done = state.podsCompleted.layers;
    const card2 = document.getElementById("pod-card-layers");
    const b2 = document.getElementById("pod-status-layers");
    const btn2 = document.getElementById("btn-launch-layers");

    card2.classList.toggle("is-locked-pod", !p2Unlocked);
    card2.classList.toggle("is-completed", p2Done);
    btn2.disabled = !p2Unlocked;

    if (!p2Unlocked) {
      b2.textContent = d.locked;
      b2.className = "pod-badge is-locked";
      btn2.textContent = d.completeFirst(1);
    } else {
      b2.textContent = p2Done ? d.restored : d.unlocked;
      b2.className = `pod-badge ${p2Done ? "is-done" : "is-pending"}`;
      btn2.textContent = p2Done ? d.reviewPod(2) : d.enterPod(2);
    }

    // Pod 3
    const p3Unlocked = p2Done;
    const p3Done = state.podsCompleted.orbit;
    const card3 = document.getElementById("pod-card-orbit");
    const b3 = document.getElementById("pod-status-orbit");
    const btn3 = document.getElementById("btn-launch-orbit");

    card3.classList.toggle("is-locked-pod", !p3Unlocked);
    card3.classList.toggle("is-completed", p3Done);
    btn3.disabled = !p3Unlocked;

    if (!p3Unlocked) {
      b3.textContent = d.locked;
      b3.className = "pod-badge is-locked";
      btn3.textContent = d.completeFirst(2);
    } else {
      b3.textContent = p3Done ? d.restored : d.unlocked;
      b3.className = `pod-badge ${p3Done ? "is-done" : "is-pending"}`;
      btn3.textContent = p3Done ? d.reviewPod(3) : d.enterPod(3);
    }

    renderSignalingUI();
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

      showCosmoPopup({
        pose: "celebrate",
        voiceKey: "restored",
        tagKey: "tagSuccess",
        playTypingFallback: false,
      });
    });

  document.querySelectorAll(".pod-launch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      window.soundFX.playSfx("click");
      const targetScreen = btn.getAttribute("data-target");
      showScreen(targetScreen);

      const popupMap = {
        "screen-pod-shape": "pod1Intro",
        "screen-pod-layers": "pod2Intro",
        "screen-pod-orbit": "pod3Intro",
      };
      const voiceKey = popupMap[targetScreen];

      if (targetScreen === "screen-pod-layers") {
        const resumeStage =
          state.podLayers.matchedInner.size === 4 &&
          state.podLayers.matchedOuter.size < 4
            ? "outer"
            : "inner";
        setPod2Stage(resumeStage, { skipScroll: true });
      } else if (targetScreen === "screen-pod-orbit") {
        const resumeStage =
          state.podOrbit.rotationTested &&
          state.podOrbit.visitedSeasons.size < 4
            ? "revolution"
            : "rotation";
        setPod3Stage(resumeStage);
      }

      if (voiceKey && !state.shownPopups.has(voiceKey)) {
        state.shownPopups.add(voiceKey);
        showCosmoPopup({ pose: "welcome", voiceKey, tagKey: "tagBriefing" });
      } else if (voiceKey) {
        setCosmoContext({ pose: "welcome", voiceKey, tagKey: "tagHelp" });
      }
    });
  });

  function completePodAndReturn(podKey, winVoiceKey) {
    if (!state.podsCompleted[podKey]) {
      state.podsCompleted[podKey] = true;
      window.soundFX.playSfx("cartridge");
      setTimeout(() => window.soundFX.playSfx("success"), 350);
    } else {
      window.soundFX.playSfx("click");
    }

    setCosmoContext({
      pose: "celebrate",
      voiceKey: winVoiceKey,
      tagKey: "tagSuccess",
    });
    setTimeout(() => openPodTakeawayModal(podKey, winVoiceKey, true), 260);
  }

  /* =========================================
     SCREEN 4: POD 1 - CLUES, SPATIAL TAGS & COMPACT STEP 2
  ========================================= */
  function renderPod1UI() {
    const p1 = dict().pod1;
    const total = state.podShape.inspectedClues.size;
    document.getElementById("shape-evidence-counter").textContent =
      p1.counter(total);

    const step1 = document.getElementById("pod1-step1");
    const step2 = document.getElementById("pod1-step2");
    if (step1 && step2) {
      step1.classList.toggle("is-current", total < 3);
      step1.classList.toggle("is-done", total === 3);
      step2.classList.toggle("is-current", total === 3);
    }

    ["ship", "shadow", "satellite"].forEach((key) => {
      const opened = state.podShape.inspectedClues.has(key);
      const clueData = p1.clues[key];
      const textEl = document.getElementById(`clue-text-${key}`);
      const badgeEl = document.getElementById(`clue-badge-${key}`);
      const keywordEl = document.getElementById(`clue-keyword-${key}`);
      const btnEl = document.querySelector(
        `.btn-inspect-clue[data-clue="${key}"]`,
      );
      const cardEl = btnEl.closest(".evidence-card");

      textEl.textContent = opened ? clueData.detail : clueData.locked;
      badgeEl.textContent = opened ? p1.badgeOpened : p1.badgeUnopened;
      if (keywordEl) {
        keywordEl.textContent = clueData.keyword || "";
        keywordEl.classList.toggle("is-hidden", !opened);
      }
      btnEl.textContent = opened ? p1.btnOpened : clueData.openBtn;
      cardEl.classList.toggle("is-opened", opened);
      cardEl.classList.toggle("is-unopened", !opened);
    });

    const allOpen = total === 3;
    pod1EvidenceGrid.classList.toggle("is-compact", allOpen);
    modelChoiceSection.classList.toggle("is-hidden", !allOpen);

    if (state.podShape.feedbackState === "wrong") {
      shapeFeedback.textContent = p1.flatWrong;
    } else if (state.podShape.feedbackState === "correct") {
      shapeFeedback.textContent = p1.sphereCorrect;
      btnChooseSphere.classList.add("is-correct");
    } else {
      shapeFeedback.textContent = p1.modelPrompt;
    }

    renderSignalingUI();
  }

  document.querySelectorAll(".btn-inspect-clue").forEach((btn) => {
    btn.addEventListener("click", () => {
      const clueKey = btn.getAttribute("data-clue");
      const alreadyOpen = state.podShape.inspectedClues.has(clueKey);
      window.soundFX.playSfx("grab");

      state.podShape.inspectedClues.add(clueKey);
      renderPod1UI();

      if (!alreadyOpen && state.podShape.inspectedClues.size === 3) {
        window.soundFX.playSfx("place");
        setCosmoContext({
          pose: "thinking",
          voiceKey: "pod1Clues",
          tagKey: "tagHelp",
        });
        playNarratedVoice("cosmo", "pod1Clues", { playTypingFallback: false });

        modelChoiceSection.classList.remove("pulse-attention");
        void modelChoiceSection.offsetWidth;
        modelChoiceSection.classList.add("pulse-attention");

        setTimeout(() => {
          modelChoiceSection.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        }, 120);
      }
    });
  });

  btnChooseFlat.addEventListener("click", () => {
    window.soundFX.playSfx("wrong");
    state.podShape.feedbackState = "wrong";
    renderPod1UI();
    btnChooseFlat.classList.remove("is-shaking");
    void btnChooseFlat.offsetWidth;
    btnChooseFlat.classList.add("is-shaking");
  });

  btnChooseSphere.addEventListener("click", () => {
    state.podShape.feedbackState = "correct";
    renderPod1UI();
    completePodAndReturn("shape", "pod1Win");
  });

  /* =========================================
     SCREEN 5: POD 2 - 2-STAGE MICRO-SEGMENTED MAPPING
  ========================================= */
  function renderPrimerItems(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el || !Array.isArray(items)) return;
    el.innerHTML = items
      .map(
        (it) => `
      <div class="primer-item">
        <strong>${it.name}</strong>
        <span class="primer-sub">${it.sub}</span>
        <div>${it.fact}</div>
      </div>
    `,
      )
      .join("");
  }

  function setPod2Stage(stage, { skipScroll = false } = {}) {
    const canEnterOuter =
      state.podLayers.matchedInner.size === 4 || state.podsCompleted.layers;
    const nextStage = stage === "outer" && canEnterOuter ? "outer" : "inner";
    state.podLayers.activeStage = nextStage;

    state.podLayers.selectedChip = null;
    document
      .querySelectorAll(".drag-chip")
      .forEach((c) => c.classList.remove("is-selected-chip"));

    pod2StageInner.classList.toggle("is-hidden", nextStage !== "inner");
    pod2StageOuter.classList.toggle("is-hidden", nextStage !== "outer");

    syncPod2TargetHighlights();
    renderPod2UI();
    schedulePod2LeaderLines();

    if (!skipScroll) {
      scrollArea.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function syncPod2TargetHighlights() {
    const selected = state.podLayers.selectedChip;
    const activeGroup = selected ? selected.dataset.group : null;

    document.querySelectorAll(".drop-target").forEach((target) => {
      const isMatched = target.classList.contains("is-matched");
      if (!activeGroup || isMatched) {
        target.classList.remove("is-awaiting-drop", "is-dimmed");
        return;
      }
      target.classList.toggle(
        "is-awaiting-drop",
        target.dataset.group === activeGroup,
      );
      target.classList.toggle(
        "is-dimmed",
        target.dataset.group !== activeGroup,
      );
    });
  }

  function renderReadoutBox(group) {
    const p2 = dict().pod2;
    const readoutId =
      group === "inner" ? "inner-zone-readout" : "outer-zone-readout";
    const box = document.getElementById(readoutId);
    if (!box) return;
    const rState = state.podLayers.readout[group];

    box.classList.remove("is-hint-warning");
    if (rState.type === "ready") {
      box.innerHTML = `
        <strong class="readout-title">${group === "inner" ? p2.innerReadyTitle : p2.outerReadyTitle}</strong>
        <p class="data-text">${group === "inner" ? p2.innerReadyDesc : p2.outerReadyDesc}</p>
      `;
    } else if (rState.type === "match" && rState.zone) {
      const info = p2.layers[group][rState.zone];
      box.innerHTML = `
        <strong class="readout-title">${info.title}</strong>
        <p class="data-text">${info.desc}</p>
      `;
    } else if (rState.type === "wrong" && rState.zone) {
      const hint = p2.wrongHints[group][rState.zone];
      box.classList.add("is-hint-warning");
      box.innerHTML = `
        <strong class="readout-title">${hint.title}</strong>
        <p class="data-text">${hint.desc}</p>
      `;
    }
  }

  function renderPod2UI() {
    const p2 = dict().pod2;
    const p2e = dict().pod2Extra;

    renderPrimerItems("pod2-inner-primer", p2e.innerItems);
    renderPrimerItems("pod2-outer-primer", p2e.outerItems);

    const innerCount = state.podLayers.matchedInner.size;
    const outerCount = state.podLayers.matchedOuter.size;
    const totalMatched = innerCount + outerCount;
    const canEnterOuter = innerCount === 4 || state.podsCompleted.layers;

    pod2SubstepA.textContent = p2e.substepA(innerCount);
    pod2SubstepB.textContent = p2e.substepB(outerCount);
    pod2SubstepB.disabled = !canEnterOuter;

    pod2SubstepA.classList.toggle(
      "is-current",
      state.podLayers.activeStage === "inner",
    );
    pod2SubstepA.classList.toggle(
      "is-done",
      innerCount === 4 && state.podLayers.activeStage !== "inner",
    );
    pod2SubstepB.classList.toggle(
      "is-current",
      state.podLayers.activeStage === "outer",
    );
    pod2SubstepB.classList.toggle(
      "is-done",
      outerCount === 4 && state.podLayers.activeStage !== "outer",
    );

    const partA = document.getElementById("parta-progress");
    const partB = document.getElementById("partb-progress");
    if (partA) partA.textContent = p2e.partProg(innerCount, 4);
    if (partB) partB.textContent = p2e.partProg(outerCount, 4);

    document.querySelectorAll(".drag-chip").forEach((chip) => {
      const group = chip.dataset.group;
      const zone = chip.dataset.zone;
      chip.textContent = p2.layers[group][zone].label;
      const isMatched =
        group === "inner"
          ? state.podLayers.matchedInner.has(zone)
          : state.podLayers.matchedOuter.has(zone);
      chip.classList.toggle("is-placed", isMatched);
    });

    document.querySelectorAll(".drop-target").forEach((target) => {
      const group = target.dataset.group;
      const zone = target.dataset.zone;
      const isMatched =
        group === "inner"
          ? state.podLayers.matchedInner.has(zone)
          : state.podLayers.matchedOuter.has(zone);

      target.classList.toggle("is-matched", isMatched);
      const labelText = isMatched
        ? p2.layers[group][zone].label
        : p2.defaultTargets[zone];
      target.innerHTML = `<span>${labelText}</span>`;
    });

    cutawayLitOverlay.classList.toggle("is-visible", innerCount === 4);
    document.getElementById("layers-progress-pill").textContent =
      p2.progress(totalMatched);

    btnPod2NextStage.disabled = !canEnterOuter;
    btnCompleteLayers.disabled = totalMatched < 8;
    pod2CompleteBar.classList.toggle("is-ready-complete", totalMatched === 8);

    renderReadoutBox("inner");
    renderReadoutBox("outer");
    syncPod2TargetHighlights();
    renderSignalingUI();

    if (state.activeScreen === "screen-pod-layers") {
      requestAnimationFrame(() => updateAllPod2LeaderLines());
    }
  }

  function drawArenaLeaderLines(arenaId, diagramBoxId, svgId) {
    const arena = document.getElementById(arenaId);
    const diagramBox = document.getElementById(diagramBoxId);
    const svg = document.getElementById(svgId);
    if (!arena || !diagramBox || !svg) return;

    const arenaRect = arena.getBoundingClientRect();
    if (arenaRect.width < 10 || arenaRect.height < 10) return;

    const baseImg = diagramBox.querySelector(
      ".diagram-asset-img:not(.cutaway-lit-overlay)",
    );
    const rawImgRect = baseImg ? baseImg.getBoundingClientRect() : null;
    const imgRect =
      rawImgRect && rawImgRect.width > 10 && rawImgRect.height > 10
        ? rawImgRect
        : diagramBox.getBoundingClientRect();

    const w = arenaRect.width.toFixed(1);
    const h = arenaRect.height.toFixed(1);
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.innerHTML = "";

    const svgNS = "http://www.w3.org/2000/svg";

    arena.querySelectorAll(".drop-target").forEach((target) => {
      const tRect = target.getBoundingClientRect();
      if (tRect.width === 0 || tRect.height === 0) return;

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

      // Dark backing casing so dashed lines remain clear over bright/dark art
      const casing = document.createElementNS(svgNS, "line");
      casing.setAttribute("x1", startX.toFixed(1));
      casing.setAttribute("y1", startY.toFixed(1));
      casing.setAttribute("x2", endX.toFixed(1));
      casing.setAttribute("y2", endY.toFixed(1));
      casing.setAttribute("stroke", "rgba(5, 8, 20, 0.85)");
      casing.setAttribute("stroke-width", "5.5");
      casing.setAttribute("stroke-linecap", "round");
      if (!isMatched) casing.setAttribute("stroke-dasharray", "7 5");
      casing.setAttribute(
        "class",
        `leader-line-casing${isMatched ? " is-matched" : ""}`,
      );
      svg.appendChild(casing);

      // Primary dashed (or solid teal when matched) pointer line
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", startX.toFixed(1));
      line.setAttribute("y1", startY.toFixed(1));
      line.setAttribute("x2", endX.toFixed(1));
      line.setAttribute("y2", endY.toFixed(1));
      line.setAttribute("stroke", isMatched ? "#5BC0BE" : "#F4A261");
      line.setAttribute("stroke-width", "2.8");
      line.setAttribute("stroke-linecap", "round");
      line.setAttribute("fill", "none");
      if (!isMatched) line.setAttribute("stroke-dasharray", "7 5");
      line.setAttribute(
        "class",
        `leader-line${isMatched ? " is-matched" : ""}`,
      );
      svg.appendChild(line);

      // Anchor dot on drop-target box edge
      const anchorDot = document.createElementNS(svgNS, "circle");
      anchorDot.setAttribute("cx", startX.toFixed(1));
      anchorDot.setAttribute("cy", startY.toFixed(1));
      anchorDot.setAttribute("r", "3.5");
      anchorDot.setAttribute("fill", isMatched ? "#5BC0BE" : "#F4A261");
      anchorDot.setAttribute("stroke", "#050814");
      anchorDot.setAttribute("stroke-width", "1.8");
      anchorDot.setAttribute(
        "class",
        `leader-dot-anchor${isMatched ? " is-matched" : ""}`,
      );
      svg.appendChild(anchorDot);

      // Target pointer dot on Earth diagram
      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", endX.toFixed(1));
      dot.setAttribute("cy", endY.toFixed(1));
      dot.setAttribute("r", "5.5");
      dot.setAttribute("fill", isMatched ? "#5BC0BE" : "#FACC15");
      dot.setAttribute("stroke", "#050814");
      dot.setAttribute("stroke-width", "2.2");
      dot.setAttribute("class", `leader-dot${isMatched ? " is-matched" : ""}`);
      svg.appendChild(dot);
    });
  }

  function updateAllPod2LeaderLines() {
    if (state.podLayers.activeStage === "inner") {
      drawArenaLeaderLines(
        "inner-arena",
        "inner-diagram-box",
        "inner-leader-svg",
      );
    } else {
      drawArenaLeaderLines(
        "outer-arena",
        "outer-diagram-box",
        "outer-leader-svg",
      );
    }
  }

  function schedulePod2LeaderLines() {
    updateAllPod2LeaderLines();
    requestAnimationFrame(() => updateAllPod2LeaderLines());
    setTimeout(() => updateAllPod2LeaderLines(), 180);
    setTimeout(() => updateAllPod2LeaderLines(), 420);
  }

  document
    .querySelectorAll("#inner-diagram-box img, #outer-diagram-box img")
    .forEach((img) => {
      img.addEventListener("load", () => {
        if (state.activeScreen === "screen-pod-layers")
          schedulePod2LeaderLines();
      });
    });

  if (typeof ResizeObserver !== "undefined") {
    const pod2Observer = new ResizeObserver(() => {
      if (state.activeScreen === "screen-pod-layers") {
        requestAnimationFrame(() => updateAllPod2LeaderLines());
      }
    });
    [
      "inner-arena",
      "outer-arena",
      "inner-diagram-box",
      "outer-diagram-box",
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) pod2Observer.observe(el);
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (state.activeScreen === "screen-pod-layers")
        updateAllPod2LeaderLines();
    });
  }

  pod2SubstepA.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    setPod2Stage("inner");
  });

  pod2SubstepB.addEventListener("click", () => {
    if (pod2SubstepB.disabled) return;
    window.soundFX.playSfx("click");
    setPod2Stage("outer");
  });

  btnPod2NextStage.addEventListener("click", () => {
    if (btnPod2NextStage.disabled) return;
    window.soundFX.playSfx("click");
    setPod2Stage("outer");
  });

  btnPod2PrevStage.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    setPod2Stage("inner");
  });

  function handleWrongZoneAttempt(targetEl) {
    window.soundFX.playSfx("wrong");
    targetEl.classList.remove("is-shaking");
    void targetEl.offsetWidth;
    targetEl.classList.add("is-shaking");

    const group = targetEl.dataset.group;
    const zone = targetEl.dataset.zone;
    state.podLayers.readout[group] = { type: "wrong", zone };
    renderReadoutBox(group);
  }

  function handleZoneMatch(group, zone) {
    window.soundFX.playSfx("place");
    if (group === "inner") {
      state.podLayers.matchedInner.add(zone);
    } else {
      state.podLayers.matchedOuter.add(zone);
    }

    document
      .querySelectorAll(".drag-chip")
      .forEach((c) => c.classList.remove("is-selected-chip"));
    state.podLayers.selectedChip = null;
    state.podLayers.readout[group] = { type: "match", zone };

    renderPod2UI();
    schedulePod2LeaderLines();

    if (
      group === "inner" &&
      state.podLayers.matchedInner.size === 4 &&
      state.podLayers.activeStage === "inner"
    ) {
      btnPod2NextStage.classList.remove("pulse-attention");
      void btnPod2NextStage.offsetWidth;
      btnPod2NextStage.classList.add("pulse-attention");
      setTimeout(() => {
        btnPod2NextStage.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 150);
    }

    const totalMatched =
      state.podLayers.matchedInner.size + state.podLayers.matchedOuter.size;
    if (totalMatched === 8) {
      setCosmoContext({
        pose: "celebrate",
        voiceKey: "pod2Ready",
        tagKey: "tagHelp",
      });
      playNarratedVoice("cosmo", "pod2Ready", { playTypingFallback: false });
      btnCompleteLayers.classList.remove("pulse-attention");
      void btnCompleteLayers.offsetWidth;
      btnCompleteLayers.classList.add("pulse-attention");
      setTimeout(() => {
        pod2CompleteBar.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 150);
    }
  }

  document.querySelectorAll(".drag-chip").forEach((chip) => {
    chip.addEventListener("dragstart", (e) => {
      activeDraggedChip = chip;
      state.podLayers.selectedChip = chip;
      document
        .querySelectorAll(".drag-chip")
        .forEach((c) => c.classList.remove("is-selected-chip"));
      chip.classList.add("is-selected-chip");
      syncPod2TargetHighlights();
      window.soundFX.playSfx("grab");
      e.dataTransfer.setData(
        "text/plain",
        `${chip.dataset.group}:${chip.dataset.zone}`,
      );
    });

    chip.addEventListener("dragend", () => {
      activeDraggedChip = null;
      if (state.podLayers.selectedChip === chip) {
        state.podLayers.selectedChip = null;
        chip.classList.remove("is-selected-chip");
      }
      syncPod2TargetHighlights();
    });

    chip.addEventListener("click", () => {
      window.soundFX.playSfx("grab");
      const isAlreadySelected = state.podLayers.selectedChip === chip;
      document
        .querySelectorAll(".drag-chip")
        .forEach((c) => c.classList.remove("is-selected-chip"));

      if (isAlreadySelected) {
        state.podLayers.selectedChip = null;
      } else {
        chip.classList.add("is-selected-chip");
        state.podLayers.selectedChip = chip;
      }
      syncPod2TargetHighlights();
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
        handleZoneMatch(dragGroup, dragZone);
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
        handleZoneMatch(dragGroup, dragZone);
      } else {
        handleWrongZoneAttempt(target);
      }
    });
  });

  btnCompleteLayers.addEventListener("click", () => {
    completePodAndReturn("layers", "pod2Win");
  });

  /* =========================================
     SCREEN 6: POD 3 - 2-STAGE ROTATION & REVOLUTION
  ========================================= */
  function setPod3Stage(stage) {
    const canEnterRev =
      state.podOrbit.rotationTested || state.podsCompleted.orbit;
    const nextStage =
      stage === "revolution" && canEnterRev ? "revolution" : "rotation";
    state.podOrbit.activeStage = nextStage;

    pod3StageRotation.classList.toggle("is-hidden", nextStage !== "rotation");
    pod3StageRevolution.classList.toggle(
      "is-hidden",
      nextStage !== "revolution",
    );
    orbitSliderRow.classList.toggle("is-hidden", nextStage !== "revolution");
    earthSpinBadge.classList.toggle("is-hidden", nextStage !== "rotation");

    renderPod3UI();
    requestAnimationFrame(() => positionEarthOnOrbit(state.podOrbit.angle));
    setTimeout(() => positionEarthOnOrbit(state.podOrbit.angle), 180);
  }

  function updateOrbitVisualSignals(x, y, centerX, centerY, width, height) {
    const raySvg = document.getElementById("orbit-sun-ray-svg");
    const dayLabel = document.getElementById("earth-day-label");
    const nightLabel = document.getElementById("earth-night-label");

    const dx = x - centerX;
    const dy = y - centerY;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;

    if (raySvg) {
      raySvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      const rSun = Math.min(width, height) * 0.14;
      const rEarth = 34;
      const sx = centerX + ux * rSun;
      const sy = centerY + uy * rSun;
      const ex = x - ux * rEarth;
      const ey = y - uy * rEarth;
      raySvg.innerHTML = `
        <line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}"
          stroke="rgba(250, 204, 21, 0.72)" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round" />
      `;
    }

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
    const p3e = dict().pod3Extra;

    if (dayLabel && nightLabel) {
      dayLabel.textContent = p3e.dayLabel;
      nightLabel.textContent = p3e.nightLabel;
      dayLabel.style.left = `${clamp(x - ux * 46, 30, width - 30)}px`;
      dayLabel.style.top = `${clamp(y - uy * 46, 16, height - 16)}px`;
      nightLabel.style.left = `${clamp(x + ux * 46, 30, width - 30)}px`;
      nightLabel.style.top = `${clamp(y + uy * 46, 16, height - 16)}px`;
    }

    if (earthSpinBadge) {
      // Place perpendicular to the Sun-Earth line so it never collides with DAY/NIGHT
      earthSpinBadge.textContent = p3e.spinBadge;
      const px = -uy;
      const py = ux;
      earthSpinBadge.style.left = `${clamp(x + px * 42, 24, width - 24)}px`;
      earthSpinBadge.style.top = `${clamp(y + py * 42, 16, height - 16)}px`;
    }
  }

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
    orbitDayCounter.textContent = dict().pod3.dayCounter(dayNumber);
    updateOrbitVisualSignals(x, y, centerX, centerY, width, height);
  }

  function renderPod3UI() {
    const p3 = dict().pod3;
    const p3e = dict().pod3Extra;
    const canEnterRev =
      state.podOrbit.rotationTested || state.podsCompleted.orbit;
    const total =
      (state.podOrbit.rotationTested ? 1 : 0) +
      state.podOrbit.visitedSeasons.size;

    document.getElementById("orbit-progress-pill").textContent =
      p3.progress(total);
    btnToggleRotation.textContent = state.podOrbit.isSpinning
      ? p3.rotPauseBtn
      : p3.rotStartBtn;
    rotReadoutText.textContent = state.podOrbit.rotationTested
      ? p3.telRotActive
      : p3.telRotReady;

    pod3SubstepRev.disabled = !canEnterRev;
    btnPod3NextStage.disabled = !canEnterRev;

    pod3SubstepRot.classList.toggle(
      "is-current",
      state.podOrbit.activeStage === "rotation",
    );
    pod3SubstepRot.classList.toggle(
      "is-done",
      state.podOrbit.rotationTested &&
        state.podOrbit.activeStage !== "rotation",
    );
    pod3SubstepRev.classList.toggle(
      "is-current",
      state.podOrbit.activeStage === "revolution",
    );
    pod3SubstepRev.classList.toggle(
      "is-done",
      state.podOrbit.visitedSeasons.size === 4 &&
        state.podOrbit.activeStage !== "revolution",
    );

    document
      .querySelectorAll("#orbit-checklist .check-pill")
      .forEach((pill) => {
        const key = pill.dataset.check;
        const done = state.podOrbit.visitedSeasons.has(key);
        pill.classList.toggle("is-checked", done);
        pill.textContent = `${done ? "✓" : "○"} ${p3e.checks[key]}`;
      });

    const dayNumber = Math.max(
      1,
      Math.round((state.podOrbit.angle / 360) * 365) || 1,
    );
    orbitDayCounter.textContent = p3.dayCounter(dayNumber);

    const telTitle = document.getElementById("telemetry-title");
    const telDesc = document.getElementById("telemetry-desc");
    if (
      state.podOrbit.telemetry.type === "season" &&
      state.podOrbit.telemetry.seasonKey
    ) {
      const info = p3.seasons[state.podOrbit.telemetry.seasonKey];
      telTitle.textContent = info.title;
      telDesc.textContent = info.desc;
    } else {
      telTitle.textContent = p3.telReadyTitle;
      telDesc.textContent = p3.telReadyDesc;
    }

    btnCompleteOrbit.disabled = total < 5;
    renderSignalingUI();
  }

  pod3SubstepRot.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    setPod3Stage("rotation");
  });

  pod3SubstepRev.addEventListener("click", () => {
    if (pod3SubstepRev.disabled) return;
    window.soundFX.playSfx("click");
    setPod3Stage("revolution");
  });

  btnPod3NextStage.addEventListener("click", () => {
    if (btnPod3NextStage.disabled) return;
    window.soundFX.playSfx("click");
    setPod3Stage("revolution");
  });

  btnPod3PrevStage.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    setPod3Stage("rotation");
  });

  btnToggleRotation.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    const wasTested = state.podOrbit.rotationTested;
    state.podOrbit.isSpinning = !state.podOrbit.isSpinning;
    state.podOrbit.rotationTested = true;

    orbitEarthImg.classList.toggle("is-spinning", state.podOrbit.isSpinning);
    renderPod3UI();

    if (!wasTested) {
      btnPod3NextStage.classList.remove("pulse-attention");
      void btnPod3NextStage.offsetWidth;
      btnPod3NextStage.classList.add("pulse-attention");
    }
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
      state.podOrbit.telemetry = { type: "season", seasonKey };
      renderPod3UI();

      if (
        state.podOrbit.visitedSeasons.size === 4 &&
        state.podOrbit.rotationTested
      ) {
        btnCompleteOrbit.classList.remove("pulse-attention");
        void btnCompleteOrbit.offsetWidth;
        btnCompleteOrbit.classList.add("pulse-attention");
      }
    });
  });

  btnCompleteOrbit.addEventListener("click", () => {
    completePodAndReturn("orbit", "pod3Win");
  });

  window.addEventListener("resize", () => {
    if (state.activeScreen === "screen-pod-orbit") {
      positionEarthOnOrbit(state.podOrbit.angle);
    }
    if (state.activeScreen === "screen-pod-layers") {
      updateAllPod2LeaderLines();
    }
  });

  /* =========================================
     SCREEN 7 & 8: QUIZ & CLEAN BADGE SCREEN
  ========================================= */
  function startQuiz() {
    state.quiz.currentIndex = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.selectedIdx = null;
    state.quiz.completedPassed = false;

    quizActiveBox.classList.remove("is-hidden");
    quizFailBox.classList.add("is-hidden");
    setCosmoContext({
      pose: "thinking",
      voiceKey: "restored",
      tagKey: "tagHelp",
    });
    renderQuizUI();
    renderSignalingUI();
  }

  function renderQuizUI() {
    const qData = dict().quiz;
    const total = qData.questions.length;

    if (
      state.activeScreen === "screen-quiz" &&
      !quizFailBox.classList.contains("is-hidden")
    ) {
      document.getElementById("quiz-fail-score").textContent = qData.failScore(
        state.quiz.score,
        total,
      );
      return;
    }

    const idx = state.quiz.currentIndex;
    const item = qData.questions[idx];
    document.getElementById("quiz-progress-label").textContent = qData.progress(
      idx + 1,
      total,
    );
    quizQuestionText.textContent = item.question;
    quizOptionsList.innerHTML = "";

    item.options.forEach((optionText, optionIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = optionText;

      if (state.quiz.answered) {
        btn.disabled = true;
        if (optionIdx === item.correctIndex) {
          btn.classList.add("is-correct");
        } else if (optionIdx === state.quiz.selectedIdx) {
          btn.classList.add("is-wrong");
        }
      } else {
        btn.addEventListener("click", () => handleQuizAnswer(optionIdx));
      }

      quizOptionsList.appendChild(btn);
    });

    if (state.quiz.answered) {
      const isCorrect = state.quiz.selectedIdx === item.correctIndex;
      const prefix = isCorrect ? qData.correctPrefix : qData.wrongPrefix;
      quizFeedbackText.textContent = `${prefix} ${item.explanation}`;
      btnQuizNext.textContent =
        idx < total - 1 ? qData.nextBtn : qData.viewResultsBtn;
      quizFeedbackPanel.classList.remove("is-hidden");
    } else {
      quizFeedbackPanel.classList.add("is-hidden");
    }
  }

  function handleQuizAnswer(selectedIdx) {
    if (state.quiz.answered) return;
    state.quiz.answered = true;
    state.quiz.selectedIdx = selectedIdx;

    const item = dict().quiz.questions[state.quiz.currentIndex];
    if (selectedIdx === item.correctIndex) {
      state.quiz.score += 1;
      window.soundFX.playSfx("success");
    } else {
      window.soundFX.playSfx("wrong");
    }

    renderQuizUI();
  }

  function renderBadgeUI() {
    const bData = dict().badge;
    const total = dict().quiz.questions.length;
    document.getElementById("final-score-pill").textContent = bData.score(
      state.quiz.score,
      total,
    );
  }

  btnQuizNext.addEventListener("click", () => {
    window.soundFX.playSfx("click");
    const total = dict().quiz.questions.length;

    if (state.quiz.currentIndex < total - 1) {
      state.quiz.currentIndex += 1;
      state.quiz.answered = false;
      state.quiz.selectedIdx = null;
      renderQuizUI();
    } else if (state.quiz.score >= 4) {
      state.quiz.completedPassed = true;
      window.soundFX.playSfx("success");
      renderBadgeUI();
      showScreen("screen-badge-complete");
      setCosmoContext({
        pose: "celebrate",
        voiceKey: "quizPass",
        tagKey: "tagSuccess",
      });
      playNarratedVoice("cosmo", "quizPass", { playTypingFallback: false });
    } else {
      window.soundFX.playSfx("wrong");
      quizActiveBox.classList.add("is-hidden");
      quizFailBox.classList.remove("is-hidden");
      document.getElementById("quiz-fail-score").textContent =
        dict().quiz.failScore(state.quiz.score, total);
      renderSignalingUI();
      showCosmoPopup({
        pose: "thinking",
        voiceKey: "quizFail",
        tagKey: "tagHelp",
        playTypingFallback: false,
      });
    }
  });

  document.getElementById("btn-open-quiz").addEventListener("click", () => {
    window.soundFX.playSfx("click");
    state.prequizStep = 0;
    renderPrequizModal();
    prequizModal.classList.remove("is-hidden");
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
      setCosmoContext({
        pose: "thinking",
        voiceKey: "restored",
        tagKey: "tagHelp",
      });
    });

  /* =========================================
     RETURN TO HOME FROM BADGE SCREEN
  ========================================= */
  function resetMissionToHome() {
    window.soundFX.playSfx("click");
    window.soundFX.stopVoice();
    closeCosmoPopup();
    settingsModal.classList.add("is-hidden");
    podTakeawayModal.classList.add("is-hidden");
    notesModal.classList.add("is-hidden");
    prequizModal.classList.add("is-hidden");
    activeTakeawayPodKey = null;
    activeTakeawayVoiceKey = null;

    state.introStep = 0;
    state.tabletRestored = false;
    state.shownPopups.clear();
    state.surfaceFallback = { intro: false, cosmo: false, takeaway: false };
    state.activeNotesTab = "shape";
    state.prequizStep = 0;

    state.podsCompleted = { shape: false, layers: false, orbit: false };
    state.podShape.inspectedClues.clear();
    state.podShape.feedbackState = "prompt";

    state.podLayers = {
      activeStage: "inner",
      matchedInner: new Set(),
      matchedOuter: new Set(),
      selectedChip: null,
      readout: {
        inner: { type: "ready", zone: null },
        outer: { type: "ready", zone: null },
      },
    };

    state.podOrbit = {
      activeStage: "rotation",
      rotationTested: false,
      isSpinning: false,
      visitedSeasons: new Set(),
      angle: 0,
      telemetry: { type: "ready", seasonKey: null },
    };

    state.quiz = {
      currentIndex: 0,
      score: 0,
      answered: false,
      selectedIdx: null,
      completedPassed: false,
    };

    pod1EvidenceGrid.classList.remove("is-compact");
    modelChoiceSection.classList.add("is-hidden");
    modelChoiceSection.classList.remove("pulse-attention");
    btnChooseSphere.classList.remove("is-correct");
    btnChooseFlat.classList.remove("is-shaking");
    btnPod2NextStage.classList.remove("pulse-attention");
    btnCompleteLayers.classList.remove("pulse-attention");
    btnPod3NextStage.classList.remove("pulse-attention");
    btnCompleteOrbit.classList.remove("pulse-attention");
    document
      .querySelectorAll(".drag-chip")
      .forEach((chip) => chip.classList.remove("is-selected-chip"));
    document
      .querySelectorAll(".season-btn")
      .forEach((btn) => btn.classList.remove("is-visited"));
    orbitEarthImg.classList.remove("is-spinning");
    orbitSlider.value = "0";
    quizActiveBox.classList.remove("is-hidden");
    quizFailBox.classList.add("is-hidden");

    renderIntroTextOnly();
    updateDashboardUI();
    renderPod1UI();
    setPod2Stage("inner", { skipScroll: true });
    setPod3Stage("rotation");
    renderQuizUI();
    syncPod2TargetHighlights();
    syncAllCaptions();
    syncVoiceIndicators();
    setCosmoContext({
      pose: "welcome",
      voiceKey: "start",
      tagKey: "tagBriefing",
    });
    showScreen("screen-start");
  }

  if (btnBadgeHome) {
    btnBadgeHome.addEventListener("click", resetMissionToHome);
  }

  /* =========================================
     INITIAL BOOT
  ========================================= */
  applyLanguage(state.lang, false);
  setPod2Stage("inner", { skipScroll: true });
  setPod3Stage("rotation");
  window.soundFX.playBgm("lobby");
  showScreen("screen-start");
  setCosmoContext({
    pose: "welcome",
    voiceKey: "start",
    tagKey: "tagBriefing",
  });
});
