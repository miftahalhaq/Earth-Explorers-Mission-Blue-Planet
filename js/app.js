document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     APPLICATION STATE
  ========================================= */
  const state = {
    lang: localStorage.getItem('ee_lang') === 'tr' ? 'tr' : 'en',
    activeScreen: 'screen-start',
    introStep: 0,
    tabletRestored: false,
    largeText: localStorage.getItem('ee_text_large') === 'true',
    reduceMotion: localStorage.getItem('ee_reduce_motion') === 'true',
    shownPopups: new Set(),
    lastCosmoContext: {
      pose: 'welcome',
      voiceKey: 'start',
      tagKey: 'tagBriefing'
    },
    podsCompleted: {
      shape: false,
      layers: false,
      orbit: false
    },
    podShape: {
      inspectedClues: new Set(),
      feedbackState: 'prompt'
    },
    podLayers: {
      matchedInner: new Set(),
      matchedOuter: new Set(),
      selectedChip: null,
      readout: {
        inner: { type: 'ready', zone: null },
        outer: { type: 'ready', zone: null }
      }
    },
    podOrbit: {
      rotationTested: false,
      isSpinning: false,
      visitedSeasons: new Set(),
      angle: 0,
      telemetry: { type: 'ready', seasonKey: null }
    },
    quiz: {
      currentIndex: 0,
      score: 0,
      answered: false,
      selectedIdx: null,
      completedPassed: false
    }
  };

  function dict() {
    return window.I18N[state.lang] || window.I18N.en;
  }

  function getNested(obj, path) {
    return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  const introSlidesMeta = [
    { tablet: 'assets/images/astro-tablet-full.png', voiceKey: 'intro1', isLast: false, damageEffect: false },
    { tablet: 'assets/images/astro-tablet-broken.png', voiceKey: 'intro2', isLast: false, damageEffect: true },
    { tablet: 'assets/images/astro-tablet-broken.png', voiceKey: 'intro3', isLast: true, damageEffect: false }
  ];

  let activeDraggedChip = null;
  let activeTakeawayPodKey = null;
  let activeTakeawayVoiceKey = null;

  /* =========================================
     DOM REFERENCES
  ========================================= */
  const missionHeader = document.getElementById('mission-header');
  const btnNavDashboard = document.getElementById('btn-nav-dashboard');
  const topbarStatusGroup = document.getElementById('topbar-status-group');
  const frameBackdrop = document.getElementById('frame-backdrop');
  const scrollArea = document.getElementById('app');

  const btnFieldNotes = document.getElementById('btn-field-notes');
  const missionStepper = document.getElementById('mission-stepper');
  const nextStepText = document.getElementById('next-step-text');
  const dashboardContainer = document.querySelector('.dashboard-container');

  const cosmoModal = document.getElementById('cosmo-modal');
  const cosmoModalImg = document.getElementById('cosmo-modal-img');
  const cosmoModalTag = document.getElementById('cosmo-modal-tag');
  const cosmoModalText = document.getElementById('cosmo-modal-text');
  const btnCosmoHelp = document.getElementById('btn-cosmo-help');
  const btnCosmoReplay = document.getElementById('btn-cosmo-replay');
  const btnCosmoGotIt = document.getElementById('btn-cosmo-gotit');

  const btnSettings = document.getElementById('btn-toggle-settings');
  const settingsModal = document.getElementById('settings-modal');
  const btnCloseSettings = document.getElementById('btn-close-settings');
  const btnMute = document.getElementById('btn-toggle-mute');
  const btnBgm = document.getElementById('btn-toggle-bgm');
  const btnTextSize = document.getElementById('btn-toggle-textsize');
  const btnMotion = document.getElementById('btn-toggle-motion');

  const btnFullscreen = document.getElementById('btn-fullscreen');
  const fsIconEnter = document.getElementById('fs-icon-enter');
  const fsIconExit = document.getElementById('fs-icon-exit');
  const fsBtnLabel = document.getElementById('fs-btn-label');

  const podTakeawayModal = document.getElementById('pod-takeaway-modal');
  const takeawayCosmoImg = document.getElementById('takeaway-cosmo-img');
  const takeawayTitle = document.getElementById('takeaway-title');
  const takeawayCosmoLine = document.getElementById('takeaway-cosmo-line');
  const takeawayBullets = document.getElementById('takeaway-bullets');
  const btnTakeawayReplay = document.getElementById('btn-takeaway-replay');
  const btnTakeawayContinue = document.getElementById('btn-takeaway-continue');

  const notesModal = document.getElementById('notes-modal');
  const notesModalBody = document.getElementById('notes-modal-body');
  const btnCloseNotes = document.getElementById('btn-close-notes');

  const prequizModal = document.getElementById('prequiz-modal');
  const prequizModalBody = document.getElementById('prequiz-modal-body');
  const btnPrequizCancel = document.getElementById('btn-prequiz-cancel');
  const btnPrequizStart = document.getElementById('btn-prequiz-start');

  const introTabletImg = document.getElementById('intro-tablet-img');
  const introStepPill = document.getElementById('intro-step-indicator');
  const introNarration = document.getElementById('intro-narration-text');
  const btnIntroNext = document.getElementById('btn-intro-next');
  const stormFlash = document.getElementById('storm-flash');

  const btnChooseFlat = document.getElementById('btn-choose-flat');
  const btnChooseSphere = document.getElementById('btn-choose-sphere');
  const shapeFeedback = document.getElementById('shape-verdict-feedback');
  const modelChoiceSection = document.getElementById('model-choice-section');

  const pod2Primer = document.getElementById('pod2-primer');
  const cutawayLitOverlay = document.getElementById('cutaway-lit-img');
  const btnCompleteLayers = document.getElementById('btn-complete-layers');

  const orbitStage = document.getElementById('orbit-stage');
  const earthCarrier = document.getElementById('orbit-earth-carrier');
  const orbitEarthImg = document.getElementById('orbit-earth-img');
  const nightShade = document.getElementById('earth-night-shade');
  const orbitSlider = document.getElementById('orbit-angle-slider');
  const orbitDayCounter = document.getElementById('orbit-day-counter');
  const btnToggleRotation = document.getElementById('btn-toggle-rotation');
  const btnCompleteOrbit = document.getElementById('btn-complete-orbit');

  const quizActiveBox = document.getElementById('quiz-active-box');
  const quizFailBox = document.getElementById('quiz-fail-box');
  const quizQuestionText = document.getElementById('quiz-question-text');
  const quizOptionsList = document.getElementById('quiz-options-list');
  const quizFeedbackPanel = document.getElementById('quiz-feedback-panel');
  const quizFeedbackText = document.getElementById('quiz-feedback-text');
  const btnQuizNext = document.getElementById('btn-quiz-next');

  const btnBadgeHome = document.getElementById('btn-badge-home');

  /* =========================================
     HELPERS
  ========================================= */
  function getCompletedPodCount() {
    return Object.values(state.podsCompleted).filter(Boolean).length;
  }

  /* =========================================
     SIGNALING STEPPER & NEXT-STEP CUES
  ========================================= */
  function clearNextActionHighlights() {
    document.querySelectorAll('.is-next-action').forEach((el) => {
      el.classList.remove('is-next-action');
    });
  }

  function renderSignalingUI() {
    const sg = dict().signaling;
    const hideStepper = state.activeScreen === 'screen-start' || state.activeScreen === 'screen-intro';
    missionStepper.classList.toggle('is-hidden', hideStepper);

    const hideNotesBtn = state.activeScreen === 'screen-start'
      || state.activeScreen === 'screen-badge-complete'
      || (state.activeScreen === 'screen-quiz' && !quizActiveBox.classList.contains('is-hidden'));
    btnFieldNotes.classList.toggle('is-hidden', hideNotesBtn);

    clearNextActionHighlights();
    const count = getCompletedPodCount();
    const doneMap = {
      dashboard: state.activeScreen !== 'screen-dashboard',
      shape: state.podsCompleted.shape,
      layers: state.podsCompleted.layers,
      orbit: state.podsCompleted.orbit,
      restore: state.tabletRestored,
      quiz: state.quiz.completedPassed,
      badge: state.quiz.completedPassed
    };

    const currentStepKey = state.activeScreen === 'screen-dashboard'
      ? (state.tabletRestored ? 'quiz' : (count === 3 ? 'restore' : 'dashboard'))
      : state.activeScreen === 'screen-pod-shape' ? 'shape'
      : state.activeScreen === 'screen-pod-layers' ? 'layers'
      : state.activeScreen === 'screen-pod-orbit' ? 'orbit'
      : state.activeScreen === 'screen-quiz' ? 'quiz'
      : state.activeScreen === 'screen-badge-complete' ? 'badge'
      : 'dashboard';

    missionStepper.querySelectorAll('.stepper-item').forEach((item) => {
      const key = item.dataset.step;
      item.classList.toggle('is-current', key === currentStepKey);
      item.classList.toggle('is-done', key !== currentStepKey && !!doneMap[key]);
    });

    if (dashboardContainer) {
      dashboardContainer.classList.toggle('prioritize-pods', count < 3 && !state.tabletRestored);
    }

    ['pod-card-shape', 'pod-card-layers', 'pod-card-orbit'].forEach((id) => {
      const card = document.getElementById(id);
      if (card) card.setAttribute('data-next-label', sg.nextBadge);
    });

    if (state.activeScreen === 'screen-dashboard') {
      if (state.tabletRestored) {
        nextStepText.textContent = sg.nextDashQuiz;
        document.getElementById('btn-open-quiz').classList.add('is-next-action');
      } else if (count === 0) {
        nextStepText.textContent = sg.nextDashPod1;
        document.getElementById('pod-card-shape').classList.add('is-next-action');
      } else if (count === 1) {
        nextStepText.textContent = sg.nextDashPod2;
        document.getElementById('pod-card-layers').classList.add('is-next-action');
      } else if (count === 2) {
        nextStepText.textContent = sg.nextDashPod3;
        document.getElementById('pod-card-orbit').classList.add('is-next-action');
      } else {
        nextStepText.textContent = sg.nextDashRestore;
        document.getElementById('btn-restore-tablet').classList.add('is-next-action');
      }
    } else if (state.activeScreen === 'screen-pod-shape') {
      const opened = state.podShape.inspectedClues.size;
      nextStepText.textContent = opened < 3 ? sg.nextPod1Clues(opened) : sg.nextPod1Model;
    } else if (state.activeScreen === 'screen-pod-layers') {
      const matched = state.podLayers.matchedInner.size + state.podLayers.matchedOuter.size;
      nextStepText.textContent = matched < 8 ? sg.nextPod2Map(matched) : sg.nextPod2Done;
      if (matched === 8) btnCompleteLayers.classList.add('is-next-action');
    } else if (state.activeScreen === 'screen-pod-orbit') {
      const checks = (state.podOrbit.rotationTested ? 1 : 0) + state.podOrbit.visitedSeasons.size;
      nextStepText.textContent = checks < 5 ? sg.nextPod3Explore(checks) : sg.nextPod3Done;
      if (checks === 5) btnCompleteOrbit.classList.add('is-next-action');
    } else if (state.activeScreen === 'screen-quiz') {
      nextStepText.textContent = sg.nextQuiz;
    } else if (state.activeScreen === 'screen-badge-complete') {
      nextStepText.textContent = sg.nextBadgeHome;
    }
  }

  function renderStudySectionsInto(containerEl) {
    if (!containerEl) return;
    const tm = dict().takeawayModal;
    containerEl.innerHTML = `
      <div class="study-note-card">
        <h4>${tm.shapeTitle}</h4>
        ${tm.shapeBullets.map((b) => `<p>${b}</p>`).join('')}
      </div>
      <div class="study-note-card">
        <h4>${tm.layersTitle}</h4>
        ${tm.layersBullets.map((b) => `<p>${b}</p>`).join('')}
      </div>
      <div class="study-note-card">
        <h4>${tm.orbitTitle}</h4>
        ${tm.orbitBullets.map((b) => `<p>${b}</p>`).join('')}
      </div>
    `;
  }

  /* =========================================
     COSMO POP-UP MODAL (OPTION A)
  ========================================= */
  function setCosmoContext({ pose = 'welcome', voiceKey = 'start', tagKey = 'tagBriefing' }) {
    state.lastCosmoContext = { pose, voiceKey, tagKey };
  }

  function renderCosmoModalContent() {
    const t = dict();
    const { pose, voiceKey, tagKey } = state.lastCosmoContext;
    const poseMap = {
      welcome: 'assets/images/cosmo-welcome.png',
      thinking: 'assets/images/cosmo-thinking.png',
      celebrate: 'assets/images/cosmo-celebrate.png'
    };

    cosmoModalImg.src = poseMap[pose] || poseMap.welcome;
    cosmoModalTag.textContent = t.cosmo[tagKey] || t.cosmo.tagBriefing;
    cosmoModalText.textContent = t.cosmoLines[voiceKey] || '';
  }

  function showCosmoPopup({ pose = 'welcome', voiceKey, tagKey = 'tagBriefing', playTypingFallback = true }) {
    setCosmoContext({ pose, voiceKey, tagKey });
    renderCosmoModalContent();
    cosmoModal.classList.remove('is-hidden');

    const voicePlayed = window.soundFX.playVoice(voiceKey);
    if (!voicePlayed && playTypingFallback) {
      window.soundFX.playSfx('typing');
    }
  }

  function closeCosmoPopup() {
    window.soundFX.stopVoice();
    cosmoModal.classList.add('is-hidden');
    if (state.activeScreen === 'screen-pod-layers') {
      schedulePod2LeaderLines();
    }
  }

  btnCosmoHelp.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    showCosmoPopup({ ...state.lastCosmoContext, tagKey: 'tagHelp' });
  });

  btnCosmoReplay.addEventListener('click', () => {
    const voicePlayed = window.soundFX.playVoice(state.lastCosmoContext.voiceKey);
    if (!voicePlayed) {
      window.soundFX.playSfx('typing');
    }
  });

  btnCosmoGotIt.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    closeCosmoPopup();
  });

  cosmoModal.addEventListener('click', (e) => {
    if (e.target === cosmoModal) closeCosmoPopup();
  });

  /* =========================================
     SETTINGS & ACCESSIBILITY MODAL
  ========================================= */
  function syncSettingsUI() {
    const s = dict().settings;

    btnMute.textContent = window.soundFX.isMuted ? s.off : s.on;
    btnMute.classList.toggle('is-muted', window.soundFX.isMuted);

    btnBgm.textContent = window.soundFX.bgmEnabled ? s.on : s.off;
    btnBgm.classList.toggle('is-muted', !window.soundFX.bgmEnabled);

    document.documentElement.classList.toggle('is-large-text', state.largeText);
    btnTextSize.textContent = state.largeText ? s.large : s.standard;
    btnTextSize.classList.toggle('is-muted', !state.largeText);

    document.body.classList.toggle('reduce-motion', state.reduceMotion);
    btnMotion.textContent = state.reduceMotion ? s.on : s.off;
    btnMotion.classList.toggle('is-muted', !state.reduceMotion);

    if (state.activeScreen === 'screen-pod-layers') {
      schedulePod2LeaderLines();
    }
  }

  function openSettingsModal() {
    window.soundFX.playSfx('click');
    settingsModal.classList.remove('is-hidden');
  }

  function closeSettingsModal() {
    window.soundFX.playSfx('click');
    settingsModal.classList.add('is-hidden');
  }

  btnSettings.addEventListener('click', openSettingsModal);
  btnCloseSettings.addEventListener('click', closeSettingsModal);

  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) closeSettingsModal();
  });

  btnMute.addEventListener('click', () => {
    window.soundFX.toggleMute();
    syncSettingsUI();
    if (!window.soundFX.isMuted) window.soundFX.playSfx('click');
  });

  btnBgm.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    window.soundFX.toggleBgm();
    syncSettingsUI();
  });

  btnTextSize.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    state.largeText = !state.largeText;
    localStorage.setItem('ee_text_large', state.largeText);
    syncSettingsUI();
  });

  btnMotion.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    state.reduceMotion = !state.reduceMotion;
    localStorage.setItem('ee_reduce_motion', state.reduceMotion);
    syncSettingsUI();
  });

  /* =========================================
     TAKEAWAY, FIELD NOTES & PRE-QUIZ MODALS
  ========================================= */
  function openPodTakeawayModal(podKey, winVoiceKey, shouldPlayVoice = true) {
    const tm = dict().takeawayModal;
    activeTakeawayPodKey = podKey;
    activeTakeawayVoiceKey = winVoiceKey;
    takeawayCosmoImg.src = 'assets/images/cosmo-celebrate.png';
    takeawayCosmoLine.textContent = dict().cosmoLines[winVoiceKey] || '';

    const config = podKey === 'shape'
      ? { title: tm.shapeTitle, bullets: tm.shapeBullets, btn: tm.continuePod2 }
      : podKey === 'layers'
      ? { title: tm.layersTitle, bullets: tm.layersBullets, btn: tm.continuePod3 }
      : { title: tm.orbitTitle, bullets: tm.orbitBullets, btn: tm.continueRestore };

    takeawayTitle.textContent = config.title;
    takeawayBullets.innerHTML = config.bullets.map((b) => `<p class="takeaway-bullet">${b}</p>`).join('');
    btnTakeawayContinue.textContent = config.btn;
    podTakeawayModal.classList.remove('is-hidden');

    if (shouldPlayVoice) {
      window.soundFX.playVoice(winVoiceKey);
    }
  }

  function finishTakeawayAndReturn() {
    window.soundFX.playSfx('click');
    window.soundFX.stopVoice();
    podTakeawayModal.classList.add('is-hidden');
    activeTakeawayPodKey = null;
    activeTakeawayVoiceKey = null;
    updateDashboardUI();
    showScreen('screen-dashboard');
  }

  btnTakeawayReplay.addEventListener('click', () => {
    if (activeTakeawayVoiceKey) {
      const ok = window.soundFX.playVoice(activeTakeawayVoiceKey);
      if (!ok) window.soundFX.playSfx('typing');
    }
  });

  btnTakeawayContinue.addEventListener('click', finishTakeawayAndReturn);

  btnFieldNotes.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    renderStudySectionsInto(notesModalBody);
    notesModal.classList.remove('is-hidden');
  });

  btnCloseNotes.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    notesModal.classList.add('is-hidden');
  });

  notesModal.addEventListener('click', (e) => {
    if (e.target === notesModal) notesModal.classList.add('is-hidden');
  });

  btnPrequizCancel.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    prequizModal.classList.add('is-hidden');
  });

  btnPrequizStart.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    prequizModal.classList.add('is-hidden');
    showScreen('screen-quiz');
    startQuiz();
  });

  prequizModal.addEventListener('click', (e) => {
    if (e.target === prequizModal) prequizModal.classList.add('is-hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!settingsModal.classList.contains('is-hidden')) {
      closeSettingsModal();
    } else if (!notesModal.classList.contains('is-hidden')) {
      notesModal.classList.add('is-hidden');
    } else if (!prequizModal.classList.contains('is-hidden')) {
      prequizModal.classList.add('is-hidden');
    } else if (!podTakeawayModal.classList.contains('is-hidden')) {
      finishTakeawayAndReturn();
    } else if (!cosmoModal.classList.contains('is-hidden')) {
      closeCosmoPopup();
    }
  });

  /* =========================================
     FULLSCREEN TOGGLE (BOTTOM RIGHT)
  ========================================= */
  const fsSupported = !!(
    document.documentElement.requestFullscreen ||
    document.documentElement.webkitRequestFullscreen
  );

  function getFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function syncFullscreenUI() {
    if (!fsSupported) {
      btnFullscreen.classList.add('is-hidden');
      return;
    }

    const isFs = !!getFullscreenElement();
    document.body.classList.toggle('is-fullscreen', isFs);
    fsIconEnter.classList.toggle('is-hidden', isFs);
    fsIconExit.classList.toggle('is-hidden', !isFs);

    const fsText = isFs ? dict().fullscreen.exit : dict().fullscreen.enter;
    fsBtnLabel.textContent = fsText;
    btnFullscreen.setAttribute('aria-label', fsText);
    btnFullscreen.title = fsText;

    if (state.activeScreen === 'screen-pod-layers') {
      schedulePod2LeaderLines();
    }
    if (state.activeScreen === 'screen-pod-orbit') {
      requestAnimationFrame(() => positionEarthOnOrbit(state.podOrbit.angle));
      setTimeout(() => positionEarthOnOrbit(state.podOrbit.angle), 260);
    }
  }

  btnFullscreen.addEventListener('click', () => {
    if (!fsSupported) return;
    window.soundFX.playSfx('click');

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

  document.addEventListener('fullscreenchange', syncFullscreenUI);
  document.addEventListener('webkitfullscreenchange', syncFullscreenUI);

  /* =========================================
     LANGUAGE SWITCHING (EN / TR) WITHOUT RESET
  ========================================= */
  function applyStaticI18n() {
    const t = dict();
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getNested(t, key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-lang') === state.lang;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  }

  function applyLanguage(newLang, playClickSound = false) {
    state.lang = newLang === 'tr' ? 'tr' : 'en';
    localStorage.setItem('ee_lang', state.lang);
    window.soundFX.setLanguage(state.lang);

    if (playClickSound) {
      window.soundFX.playSfx('click');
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
    renderSignalingUI();

    if (!notesModal.classList.contains('is-hidden')) {
      renderStudySectionsInto(notesModalBody);
    }
    if (!prequizModal.classList.contains('is-hidden')) {
      renderStudySectionsInto(prequizModalBody);
    }
    if (!podTakeawayModal.classList.contains('is-hidden') && activeTakeawayPodKey && activeTakeawayVoiceKey) {
      openPodTakeawayModal(activeTakeawayPodKey, activeTakeawayVoiceKey, false);
    }

    if (state.activeScreen === 'screen-pod-layers') {
      schedulePod2LeaderLines();
    }
    if (state.activeScreen === 'screen-pod-orbit') {
      requestAnimationFrame(() => positionEarthOnOrbit(state.podOrbit.angle));
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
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

    document.querySelectorAll('.screen').forEach((sec) => {
      sec.classList.remove('is-active');
    });

    const target = document.getElementById(screenId);
    if (target) target.classList.add('is-active');

    // Keep solid header above stepper on Badge screen so they never overlap
    const isMinimalHeader = screenId === 'screen-start';
    const hideDashboardNav = screenId === 'screen-start'
      || screenId === 'screen-intro'
      || screenId === 'screen-badge-complete';
    const isLobbyBackdrop = screenId === 'screen-start'
      || screenId === 'screen-intro'
      || screenId === 'screen-dashboard';

    missionHeader.classList.toggle('is-minimal-header', isMinimalHeader);
    btnNavDashboard.classList.toggle('is-hidden', hideDashboardNav);
    topbarStatusGroup.classList.toggle('is-hidden', hideDashboardNav);

    frameBackdrop.className = `backdrop-layer ${isLobbyBackdrop ? 'backdrop-lab' : 'backdrop-space'}`;
    window.soundFX.playBgm(isLobbyBackdrop ? 'lobby' : 'mission');

    renderSignalingUI();
    scrollArea.scrollTo({ top: 0, behavior: 'smooth' });
  }

  btnNavDashboard.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    updateDashboardUI();
    showScreen('screen-dashboard');
    setCosmoContext({
      pose: state.tabletRestored ? 'celebrate' : 'thinking',
      voiceKey: state.tabletRestored ? 'restored' : 'dashStart',
      tagKey: 'tagHelp'
    });
  });

  /* =========================================
     SCREEN 1 & 2: START & SKIPPABLE INTRO
  ========================================= */
  function renderIntroTextOnly() {
    const t = dict();
    const meta = introSlidesMeta[state.introStep];
    introStepPill.textContent = t.intro.stepOf(state.introStep + 1, introSlidesMeta.length);
    introNarration.textContent = t.cosmoLines[meta.voiceKey];
    btnIntroNext.textContent = meta.isLast ? t.intro.enterDash : t.intro.next;
  }

  function renderIntroSlide(index) {
    state.introStep = index;
    const meta = introSlidesMeta[index];
    introTabletImg.src = meta.tablet;
    renderIntroTextOnly();

    setCosmoContext({
      pose: meta.damageEffect ? 'thinking' : 'welcome',
      voiceKey: meta.voiceKey,
      tagKey: 'tagBriefing'
    });

    introTabletImg.classList.remove('is-shaking');
    if (meta.damageEffect) {
      window.soundFX.playSfx('glitch');
      stormFlash.classList.add('is-flashing');
      void introTabletImg.offsetWidth;
      introTabletImg.classList.add('is-shaking');
      setTimeout(() => stormFlash.classList.remove('is-flashing'), 320);
      window.soundFX.playVoice(meta.voiceKey);
    } else {
      const played = window.soundFX.playVoice(meta.voiceKey);
      if (!played) window.soundFX.playSfx('typing');
    }
  }

  document.getElementById('btn-start-mission').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    window.soundFX.playBgm('lobby');
    showScreen('screen-intro');
    renderIntroSlide(0);
  });

  btnIntroNext.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    if (state.introStep < introSlidesMeta.length - 1) {
      renderIntroSlide(state.introStep + 1);
    } else {
      enterDashboardFromIntro();
    }
  });

  document.getElementById('btn-skip-intro').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    enterDashboardFromIntro();
  });

  function enterDashboardFromIntro() {
    window.soundFX.stopVoice();
    updateDashboardUI();
    showScreen('screen-dashboard');

    if (!state.shownPopups.has('dashStart')) {
      state.shownPopups.add('dashStart');
      showCosmoPopup({ pose: 'thinking', voiceKey: 'dashStart', tagKey: 'tagBriefing' });
    } else {
      setCosmoContext({ pose: 'thinking', voiceKey: 'dashStart', tagKey: 'tagHelp' });
    }
  }

  /* =========================================
     SCREEN 3: DASHBOARD & SEQUENTIAL PODS
  ========================================= */
  function updateDashboardUI() {
    const t = dict();
    const d = t.dash;
    const count = getCompletedPodCount();

    document.getElementById('topbar-cartridge-count').textContent = t.nav.cartridgeCount(count);

    const tabletImg = document.getElementById('dashboard-tablet-img');
    const integrityBadge = document.getElementById('tablet-integrity-label');
    const statusDesc = document.getElementById('dashboard-status-desc');
    const btnRestore = document.getElementById('btn-restore-tablet');
    const btnOpenQuiz = document.getElementById('btn-open-quiz');

    if (state.tabletRestored) {
      tabletImg.src = 'assets/images/astro-tablet-full.png';
      integrityBadge.textContent = d.integrityRestored;
      integrityBadge.className = 'integrity-badge is-restored';
      statusDesc.textContent = d.descRestored;
      btnRestore.classList.add('is-hidden');
      btnOpenQuiz.classList.remove('is-hidden');
    } else {
      btnRestore.classList.remove('is-hidden');
      btnOpenQuiz.classList.add('is-hidden');

      if (count === 0) {
        tabletImg.src = 'assets/images/astro-tablet-broken.png';
        integrityBadge.textContent = d.integrityCritical;
        integrityBadge.className = 'integrity-badge is-warning';
        statusDesc.textContent = d.desc0;
      } else if (count === 1) {
        tabletImg.src = 'assets/images/astro-tablet-step1.png';
        integrityBadge.textContent = d.integrityPercent(33);
        integrityBadge.className = 'integrity-badge is-warning';
        statusDesc.textContent = d.desc1;
      } else if (count === 2) {
        tabletImg.src = 'assets/images/astro-tablet-step2.png';
        integrityBadge.textContent = d.integrityPercent(66);
        integrityBadge.className = 'integrity-badge is-warning';
        statusDesc.textContent = d.desc2;
      } else {
        tabletImg.src = 'assets/images/astro-tablet-step2.png';
        integrityBadge.textContent = d.integrityReady;
        integrityBadge.className = 'integrity-badge is-restored';
        statusDesc.textContent = d.desc3;
      }

      btnRestore.disabled = count < 3;
    }

    document.getElementById('slot-indicator-1').classList.toggle('is-docked', state.podsCompleted.shape);
    document.getElementById('slot-indicator-2').classList.toggle('is-docked', state.podsCompleted.layers);
    document.getElementById('slot-indicator-3').classList.toggle('is-docked', state.podsCompleted.orbit);

    // Pod 1
    const p1Done = state.podsCompleted.shape;
    document.getElementById('pod-card-shape').classList.toggle('is-completed', p1Done);
    const b1 = document.getElementById('pod-status-shape');
    b1.textContent = p1Done ? d.restored : d.ready;
    b1.className = `pod-badge ${p1Done ? 'is-done' : 'is-pending'}`;
    document.getElementById('btn-launch-shape').textContent = p1Done ? d.reviewPod(1) : d.enterPod(1);

    // Pod 2
    const p2Unlocked = p1Done;
    const p2Done = state.podsCompleted.layers;
    const card2 = document.getElementById('pod-card-layers');
    const b2 = document.getElementById('pod-status-layers');
    const btn2 = document.getElementById('btn-launch-layers');

    card2.classList.toggle('is-locked-pod', !p2Unlocked);
    card2.classList.toggle('is-completed', p2Done);
    btn2.disabled = !p2Unlocked;

    if (!p2Unlocked) {
      b2.textContent = d.locked;
      b2.className = 'pod-badge is-locked';
      btn2.textContent = d.completeFirst(1);
    } else {
      b2.textContent = p2Done ? d.restored : d.unlocked;
      b2.className = `pod-badge ${p2Done ? 'is-done' : 'is-pending'}`;
      btn2.textContent = p2Done ? d.reviewPod(2) : d.enterPod(2);
    }

    // Pod 3
    const p3Unlocked = p2Done;
    const p3Done = state.podsCompleted.orbit;
    const card3 = document.getElementById('pod-card-orbit');
    const b3 = document.getElementById('pod-status-orbit');
    const btn3 = document.getElementById('btn-launch-orbit');

    card3.classList.toggle('is-locked-pod', !p3Unlocked);
    card3.classList.toggle('is-completed', p3Done);
    btn3.disabled = !p3Unlocked;

    if (!p3Unlocked) {
      b3.textContent = d.locked;
      b3.className = 'pod-badge is-locked';
      btn3.textContent = d.completeFirst(2);
    } else {
      b3.textContent = p3Done ? d.restored : d.unlocked;
      b3.className = `pod-badge ${p3Done ? 'is-done' : 'is-pending'}`;
      btn3.textContent = p3Done ? d.reviewPod(3) : d.enterPod(3);
    }

    renderSignalingUI();
  }

  document.getElementById('btn-restore-tablet').addEventListener('click', () => {
    state.tabletRestored = true;
    window.soundFX.playSfx('cartridge');
    setTimeout(() => window.soundFX.playSfx('success'), 350);

    updateDashboardUI();
    const tabletImg = document.getElementById('dashboard-tablet-img');
    tabletImg.classList.remove('is-shaking');
    void tabletImg.offsetWidth;
    tabletImg.classList.add('is-shaking');

    showCosmoPopup({
      pose: 'celebrate',
      voiceKey: 'restored',
      tagKey: 'tagSuccess',
      playTypingFallback: false
    });
  });

  document.querySelectorAll('.pod-launch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      window.soundFX.playSfx('click');
      const targetScreen = btn.getAttribute('data-target');
      showScreen(targetScreen);

      const popupMap = {
        'screen-pod-shape': 'pod1Intro',
        'screen-pod-layers': 'pod2Intro',
        'screen-pod-orbit': 'pod3Intro'
      };
      const voiceKey = popupMap[targetScreen];

      if (targetScreen === 'screen-pod-layers') {
        schedulePod2LeaderLines();
      } else if (targetScreen === 'screen-pod-orbit') {
        requestAnimationFrame(() => positionEarthOnOrbit(state.podOrbit.angle));
      }

      if (voiceKey && !state.shownPopups.has(voiceKey)) {
        state.shownPopups.add(voiceKey);
        showCosmoPopup({ pose: 'welcome', voiceKey, tagKey: 'tagBriefing' });
      } else if (voiceKey) {
        setCosmoContext({ pose: 'welcome', voiceKey, tagKey: 'tagHelp' });
      }
    });
  });

  function completePodAndReturn(podKey, winVoiceKey) {
    if (!state.podsCompleted[podKey]) {
      state.podsCompleted[podKey] = true;
      window.soundFX.playSfx('cartridge');
      setTimeout(() => window.soundFX.playSfx('success'), 350);
    } else {
      window.soundFX.playSfx('click');
    }

    setCosmoContext({ pose: 'celebrate', voiceKey: winVoiceKey, tagKey: 'tagSuccess' });
    setTimeout(() => openPodTakeawayModal(podKey, winVoiceKey, true), 260);
  }

  /* =========================================
     SCREEN 4: POD 1 - CLUES & MODEL CHOICE
  ========================================= */
  function renderPod1Extras() {
    const p1e = dict().pod1Extra;
    const total = state.podShape.inspectedClues.size;
    const step1 = document.getElementById('pod1-step1');
    const step2 = document.getElementById('pod1-step2');

    if (step1 && step2) {
      step1.classList.toggle('is-current', total < 3);
      step1.classList.toggle('is-done', total === 3);
      step2.classList.toggle('is-current', total === 3);
    }

    const strip = document.getElementById('pod1-takeaway-strip');
    if (strip) {
      strip.innerHTML = `
        <div class="mini-fact-card"><strong>${p1e.shipShortTitle}</strong>${p1e.shipShortDesc}</div>
        <div class="mini-fact-card"><strong>${p1e.shadowShortTitle}</strong>${p1e.shadowShortDesc}</div>
        <div class="mini-fact-card"><strong>${p1e.satShortTitle}</strong>${p1e.satShortDesc}</div>
      `;
    }
  }

  function renderPod1UI() {
    const p1 = dict().pod1;
    const total = state.podShape.inspectedClues.size;
    document.getElementById('shape-evidence-counter').textContent = p1.counter(total);

    ['ship', 'shadow', 'satellite'].forEach((key) => {
      const opened = state.podShape.inspectedClues.has(key);
      const clueData = p1.clues[key];
      const textEl = document.getElementById(`clue-text-${key}`);
      const badgeEl = document.getElementById(`clue-badge-${key}`);
      const btnEl = document.querySelector(`.btn-inspect-clue[data-clue="${key}"]`);
      const cardEl = btnEl.closest('.evidence-card');

      textEl.textContent = opened ? clueData.detail : clueData.locked;
      badgeEl.textContent = opened ? p1.badgeOpened : p1.badgeUnopened;
      btnEl.textContent = opened ? p1.btnOpened : clueData.openBtn;
      cardEl.classList.toggle('is-opened', opened);
      cardEl.classList.toggle('is-unopened', !opened);
    });

    if (total === 3) {
      modelChoiceSection.classList.remove('is-hidden');
    }

    if (state.podShape.feedbackState === 'wrong') {
      shapeFeedback.textContent = p1.flatWrong;
    } else if (state.podShape.feedbackState === 'correct') {
      shapeFeedback.textContent = p1.sphereCorrect;
      btnChooseSphere.classList.add('is-correct');
    } else {
      shapeFeedback.textContent = p1.modelPrompt;
    }

    renderPod1Extras();
    renderSignalingUI();
  }

  document.querySelectorAll('.btn-inspect-clue').forEach((btn) => {
    btn.addEventListener('click', () => {
      const clueKey = btn.getAttribute('data-clue');
      const alreadyOpen = state.podShape.inspectedClues.has(clueKey);
      window.soundFX.playSfx('grab');

      state.podShape.inspectedClues.add(clueKey);
      renderPod1UI();

      if (!alreadyOpen && state.podShape.inspectedClues.size === 3) {
        window.soundFX.playSfx('place');
        setCosmoContext({ pose: 'thinking', voiceKey: 'pod1Clues', tagKey: 'tagHelp' });
        window.soundFX.playVoice('pod1Clues');

        modelChoiceSection.classList.remove('pulse-attention');
        void modelChoiceSection.offsetWidth;
        modelChoiceSection.classList.add('pulse-attention');

        setTimeout(() => {
          modelChoiceSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
      }
    });
  });

  btnChooseFlat.addEventListener('click', () => {
    window.soundFX.playSfx('wrong');
    state.podShape.feedbackState = 'wrong';
    renderPod1UI();
    btnChooseFlat.classList.remove('is-shaking');
    void btnChooseFlat.offsetWidth;
    btnChooseFlat.classList.add('is-shaking');
  });

  btnChooseSphere.addEventListener('click', () => {
    state.podShape.feedbackState = 'correct';
    renderPod1UI();
    completePodAndReturn('shape', 'pod1Win');
  });

  /* =========================================
     SCREEN 5: POD 2 - PRIMER, DRAG/TAP & LEADER LINES
  ========================================= */
  function renderPod2Extras() {
    const p2e = dict().pod2Extra;
    const primerBody = document.getElementById('pod2-primer-body');
    if (primerBody) {
      primerBody.innerHTML = `
        <div>
          <p class="primer-col-title">${p2e.innerColTitle}</p>
          <div class="primer-items-grid">
            ${p2e.innerItems.map((it) => `
              <div class="primer-item">
                <strong>${it.name}</strong>
                <span class="primer-sub">${it.sub}</span>
                <div>${it.fact}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div>
          <p class="primer-col-title">${p2e.outerColTitle}</p>
          <div class="primer-items-grid">
            ${p2e.outerItems.map((it) => `
              <div class="primer-item">
                <strong>${it.name}</strong>
                <span class="primer-sub">${it.sub}</span>
                <div>${it.fact}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    const partA = document.getElementById('parta-progress');
    const partB = document.getElementById('partb-progress');
    if (partA) partA.textContent = p2e.partProg(state.podLayers.matchedInner.size, 4);
    if (partB) partB.textContent = p2e.partProg(state.podLayers.matchedOuter.size, 4);

    const completeBar = document.getElementById('pod2-complete-bar');
    if (completeBar) {
      const done = state.podLayers.matchedInner.size + state.podLayers.matchedOuter.size === 8;
      completeBar.classList.toggle('is-ready-complete', done);
    }
  }

  function syncPod2TargetHighlights() {
    const selected = state.podLayers.selectedChip;
    const activeGroup = selected ? selected.dataset.group : null;

    document.querySelectorAll('.drop-target').forEach((target) => {
      const isMatched = target.classList.contains('is-matched');
      if (!activeGroup || isMatched) {
        target.classList.remove('is-awaiting-drop', 'is-dimmed');
        return;
      }
      target.classList.toggle('is-awaiting-drop', target.dataset.group === activeGroup);
      target.classList.toggle('is-dimmed', target.dataset.group !== activeGroup);
    });
  }

  function renderReadoutBox(group) {
    const p2 = dict().pod2;
    const readoutId = group === 'inner' ? 'inner-zone-readout' : 'outer-zone-readout';
    const box = document.getElementById(readoutId);
    const rState = state.podLayers.readout[group];

    box.classList.remove('is-hint-warning');
    if (rState.type === 'ready') {
      box.innerHTML = `
        <strong class="readout-title">${group === 'inner' ? p2.innerReadyTitle : p2.outerReadyTitle}</strong>
        <p class="data-text">${group === 'inner' ? p2.innerReadyDesc : p2.outerReadyDesc}</p>
      `;
    } else if (rState.type === 'match' && rState.zone) {
      const info = p2.layers[group][rState.zone];
      box.innerHTML = `
        <strong class="readout-title">${info.title}</strong>
        <p class="data-text">${info.desc}</p>
      `;
    } else if (rState.type === 'wrong' && rState.zone) {
      const hint = p2.wrongHints[group][rState.zone];
      box.classList.add('is-hint-warning');
      box.innerHTML = `
        <strong class="readout-title">${hint.title}</strong>
        <p class="data-text">${hint.desc}</p>
      `;
    }
  }

  function renderPod2UI() {
    const p2 = dict().pod2;

    document.querySelectorAll('.drag-chip').forEach((chip) => {
      const group = chip.dataset.group;
      const zone = chip.dataset.zone;
      chip.textContent = p2.layers[group][zone].label;
      const isMatched = group === 'inner'
        ? state.podLayers.matchedInner.has(zone)
        : state.podLayers.matchedOuter.has(zone);
      chip.classList.toggle('is-placed', isMatched);
    });

    document.querySelectorAll('.drop-target').forEach((target) => {
      const group = target.dataset.group;
      const zone = target.dataset.zone;
      const isMatched = group === 'inner'
        ? state.podLayers.matchedInner.has(zone)
        : state.podLayers.matchedOuter.has(zone);

      target.classList.toggle('is-matched', isMatched);
      const labelText = isMatched ? p2.layers[group][zone].label : p2.defaultTargets[zone];
      target.innerHTML = `<span>${labelText}</span>`;
    });

    cutawayLitOverlay.classList.toggle('is-visible', state.podLayers.matchedInner.size === 4);

    const totalMatched = state.podLayers.matchedInner.size + state.podLayers.matchedOuter.size;
    document.getElementById('layers-progress-pill').textContent = p2.progress(totalMatched);
    document.getElementById('layers-complete-hint').textContent =
      totalMatched === 8 ? p2.hintComplete : p2.hintIncomplete;
    btnCompleteLayers.disabled = totalMatched < 8;

    renderReadoutBox('inner');
    renderReadoutBox('outer');
    renderPod2Extras();
    syncPod2TargetHighlights();
    renderSignalingUI();

    if (state.activeScreen === 'screen-pod-layers') {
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

    const baseImg = diagramBox.querySelector('.diagram-asset-img:not(.cutaway-lit-overlay)');
    const rawImgRect = baseImg ? baseImg.getBoundingClientRect() : null;
    const imgRect = (rawImgRect && rawImgRect.width > 10 && rawImgRect.height > 10)
      ? rawImgRect
      : diagramBox.getBoundingClientRect();

    const w = arenaRect.width.toFixed(1);
    const h = arenaRect.height.toFixed(1);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = '';

    const svgNS = 'http://www.w3.org/2000/svg';

    arena.querySelectorAll('.drop-target').forEach((target) => {
      const tRect = target.getBoundingClientRect();
      if (tRect.width === 0 || tRect.height === 0) return;

      const side = target.dataset.side;
      const pinXRatio = parseFloat(target.dataset.pinX || '0.5');
      const pinYRatio = parseFloat(target.dataset.pinY || '0.5');
      const isMatched = target.classList.contains('is-matched');

      const startX = side === 'left'
        ? tRect.right - arenaRect.left
        : tRect.left - arenaRect.left;
      const startY = tRect.top + tRect.height / 2 - arenaRect.top;

      const endX = imgRect.left - arenaRect.left + imgRect.width * pinXRatio;
      const endY = imgRect.top - arenaRect.top + imgRect.height * pinYRatio;

      // Dark backing casing so dashed lines stay crisp over artwork
      const casing = document.createElementNS(svgNS, 'line');
      casing.setAttribute('x1', startX.toFixed(1));
      casing.setAttribute('y1', startY.toFixed(1));
      casing.setAttribute('x2', endX.toFixed(1));
      casing.setAttribute('y2', endY.toFixed(1));
      casing.setAttribute('stroke', 'rgba(5, 8, 20, 0.85)');
      casing.setAttribute('stroke-width', '5.5');
      casing.setAttribute('stroke-linecap', 'round');
      if (!isMatched) casing.setAttribute('stroke-dasharray', '7 5');
      casing.setAttribute('class', `leader-line-casing${isMatched ? ' is-matched' : ''}`);
      svg.appendChild(casing);

      // Visible dashed (or solid teal when matched) pointer line
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', startX.toFixed(1));
      line.setAttribute('y1', startY.toFixed(1));
      line.setAttribute('x2', endX.toFixed(1));
      line.setAttribute('y2', endY.toFixed(1));
      line.setAttribute('stroke', isMatched ? '#5BC0BE' : '#F4A261');
      line.setAttribute('stroke-width', '2.8');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('fill', 'none');
      if (!isMatched) line.setAttribute('stroke-dasharray', '7 5');
      line.setAttribute('class', `leader-line${isMatched ? ' is-matched' : ''}`);
      svg.appendChild(line);

      // Anchor dot on drop-target box edge
      const anchorDot = document.createElementNS(svgNS, 'circle');
      anchorDot.setAttribute('cx', startX.toFixed(1));
      anchorDot.setAttribute('cy', startY.toFixed(1));
      anchorDot.setAttribute('r', '3.5');
      anchorDot.setAttribute('fill', isMatched ? '#5BC0BE' : '#F4A261');
      anchorDot.setAttribute('stroke', '#050814');
      anchorDot.setAttribute('stroke-width', '1.8');
      anchorDot.setAttribute('class', `leader-dot-anchor${isMatched ? ' is-matched' : ''}`);
      svg.appendChild(anchorDot);

      // Target pointer dot on Earth diagram
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', endX.toFixed(1));
      dot.setAttribute('cy', endY.toFixed(1));
      dot.setAttribute('r', '5.5');
      dot.setAttribute('fill', isMatched ? '#5BC0BE' : '#FACC15');
      dot.setAttribute('stroke', '#050814');
      dot.setAttribute('stroke-width', '2.2');
      dot.setAttribute('class', `leader-dot${isMatched ? ' is-matched' : ''}`);
      svg.appendChild(dot);
    });
  }

  function updateAllPod2LeaderLines() {
    drawArenaLeaderLines('inner-arena', 'inner-diagram-box', 'inner-leader-svg');
    drawArenaLeaderLines('outer-arena', 'outer-diagram-box', 'outer-leader-svg');
  }

  function schedulePod2LeaderLines() {
    updateAllPod2LeaderLines();
    requestAnimationFrame(() => updateAllPod2LeaderLines());
    setTimeout(() => updateAllPod2LeaderLines(), 180);
    setTimeout(() => updateAllPod2LeaderLines(), 450);
  }

  if (pod2Primer) {
    pod2Primer.addEventListener('toggle', () => {
      if (state.activeScreen === 'screen-pod-layers') {
        schedulePod2LeaderLines();
      }
    });
  }

  document.querySelectorAll('#inner-diagram-box img, #outer-diagram-box img').forEach((img) => {
    img.addEventListener('load', () => {
      if (state.activeScreen === 'screen-pod-layers') schedulePod2LeaderLines();
    });
  });

  if (typeof ResizeObserver !== 'undefined') {
    const pod2Observer = new ResizeObserver(() => {
      if (state.activeScreen === 'screen-pod-layers') {
        requestAnimationFrame(() => updateAllPod2LeaderLines());
      }
    });
    ['inner-arena', 'outer-arena', 'inner-diagram-box', 'outer-diagram-box'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) pod2Observer.observe(el);
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (state.activeScreen === 'screen-pod-layers') updateAllPod2LeaderLines();
    });
  }

  function handleWrongZoneAttempt(targetEl) {
    window.soundFX.playSfx('wrong');
    targetEl.classList.remove('is-shaking');
    void targetEl.offsetWidth;
    targetEl.classList.add('is-shaking');

    const group = targetEl.dataset.group;
    const zone = targetEl.dataset.zone;
    state.podLayers.readout[group] = { type: 'wrong', zone };
    renderReadoutBox(group);
  }

  function handleZoneMatch(group, zone) {
    window.soundFX.playSfx('place');
    if (group === 'inner') {
      state.podLayers.matchedInner.add(zone);
    } else {
      state.podLayers.matchedOuter.add(zone);
    }

    document.querySelectorAll('.drag-chip').forEach((c) => c.classList.remove('is-selected-chip'));
    state.podLayers.selectedChip = null;
    state.podLayers.readout[group] = { type: 'match', zone };

    renderPod2UI();
    schedulePod2LeaderLines();

    const totalMatched = state.podLayers.matchedInner.size + state.podLayers.matchedOuter.size;
    if (totalMatched === 8) {
      setCosmoContext({ pose: 'celebrate', voiceKey: 'pod2Ready', tagKey: 'tagHelp' });
      window.soundFX.playVoice('pod2Ready');
      btnCompleteLayers.classList.remove('pulse-attention');
      void btnCompleteLayers.offsetWidth;
      btnCompleteLayers.classList.add('pulse-attention');

      setTimeout(() => {
        document.getElementById('pod2-complete-bar')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 150);
    }
  }

  document.querySelectorAll('.drag-chip').forEach((chip) => {
    chip.addEventListener('dragstart', (e) => {
      activeDraggedChip = chip;
      state.podLayers.selectedChip = chip;
      document.querySelectorAll('.drag-chip').forEach((c) => c.classList.remove('is-selected-chip'));
      chip.classList.add('is-selected-chip');
      syncPod2TargetHighlights();
      window.soundFX.playSfx('grab');
      e.dataTransfer.setData('text/plain', `${chip.dataset.group}:${chip.dataset.zone}`);
    });

    chip.addEventListener('dragend', () => {
      activeDraggedChip = null;
      if (state.podLayers.selectedChip === chip) {
        state.podLayers.selectedChip = null;
        chip.classList.remove('is-selected-chip');
      }
      syncPod2TargetHighlights();
    });

    chip.addEventListener('click', () => {
      window.soundFX.playSfx('grab');
      const isAlreadySelected = state.podLayers.selectedChip === chip;
      document.querySelectorAll('.drag-chip').forEach((c) => c.classList.remove('is-selected-chip'));

      if (isAlreadySelected) {
        state.podLayers.selectedChip = null;
      } else {
        chip.classList.add('is-selected-chip');
        state.podLayers.selectedChip = chip;
      }
      syncPod2TargetHighlights();
    });
  });

  document.querySelectorAll('.drop-target').forEach((target) => {
    target.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (!target.classList.contains('is-matched')) {
        target.classList.add('is-drag-over');
      }
    });

    target.addEventListener('dragleave', () => {
      target.classList.remove('is-drag-over');
    });

    target.addEventListener('drop', (e) => {
      e.preventDefault();
      target.classList.remove('is-drag-over');
      if (target.classList.contains('is-matched')) return;

      const raw = e.dataTransfer.getData('text/plain');
      const [dragGroup, dragZone] = raw ? raw.split(':') : [
        activeDraggedChip?.dataset.group,
        activeDraggedChip?.dataset.zone
      ];

      if (dragGroup === target.dataset.group && dragZone === target.dataset.zone) {
        handleZoneMatch(dragGroup, dragZone);
      } else {
        handleWrongZoneAttempt(target);
      }
    });

    target.addEventListener('click', () => {
      if (target.classList.contains('is-matched') || !state.podLayers.selectedChip) return;
      const dragGroup = state.podLayers.selectedChip.dataset.group;
      const dragZone = state.podLayers.selectedChip.dataset.zone;

      if (dragGroup === target.dataset.group && dragZone === target.dataset.zone) {
        handleZoneMatch(dragGroup, dragZone);
      } else {
        handleWrongZoneAttempt(target);
      }
    });
  });

  btnCompleteLayers.addEventListener('click', () => {
    completePodAndReturn('layers', 'pod2Win');
  });

  /* =========================================
     SCREEN 6: POD 3 - ORBIT, SUN RAYS & COMPARISON
  ========================================= */
  function updateOrbitVisualSignals(x, y, centerX, centerY, width, height) {
    const raySvg = document.getElementById('orbit-sun-ray-svg');
    const dayLabel = document.getElementById('earth-day-label');
    const nightLabel = document.getElementById('earth-night-label');

    const dx = x - centerX;
    const dy = y - centerY;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;

    if (raySvg) {
      raySvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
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

    if (dayLabel && nightLabel) {
      const p3e = dict().pod3Extra;
      dayLabel.textContent = p3e.dayLabel;
      nightLabel.textContent = p3e.nightLabel;
      const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
      dayLabel.style.left = `${clamp(x - ux * 44, 30, width - 30)}px`;
      dayLabel.style.top = `${clamp(y - uy * 44, 16, height - 16)}px`;
      nightLabel.style.left = `${clamp(x + ux * 46, 30, width - 30)}px`;
      nightLabel.style.top = `${clamp(y + uy * 46, 16, height - 16)}px`;
    }
  }

  function renderPod3Extras() {
    const p3e = dict().pod3Extra;
    const checks = {
      rotation: state.podOrbit.rotationTested,
      march: state.podOrbit.visitedSeasons.has('march'),
      june: state.podOrbit.visitedSeasons.has('june'),
      september: state.podOrbit.visitedSeasons.has('september'),
      december: state.podOrbit.visitedSeasons.has('december')
    };

    document.querySelectorAll('#orbit-checklist .check-pill').forEach((pill) => {
      const key = pill.dataset.check;
      const done = !!checks[key];
      pill.classList.toggle('is-checked', done);
      pill.textContent = `${done ? '✓' : '○'} ${p3e.checks[key]}`;
    });

    const compCard = document.getElementById('pod3-comparison-card');
    if (compCard) {
      compCard.innerHTML = `
        <strong class="section-tag">${p3e.compTitle}</strong>
        <div class="comparison-grid">
          <div class="comparison-item">
            <strong>${p3e.rotCardTitle}</strong>
            <span class="comparison-meta">${p3e.rotCardPeriod}</span>
            <p class="narrative-text">${p3e.rotCardEffect}</p>
            <p class="data-text">${p3e.rotCardDetail}</p>
          </div>
          <div class="comparison-item is-revolution">
            <strong>${p3e.revCardTitle}</strong>
            <span class="comparison-meta">${p3e.revCardPeriod}</span>
            <p class="narrative-text">${p3e.revCardEffect}</p>
            <p class="data-text">${p3e.revCardDetail}</p>
          </div>
        </div>
        <p class="scale-note">${p3e.viewNote}</p>
      `;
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
    const spinCount = state.podOrbit.rotationTested ? 1 : 0;
    const total = spinCount + state.podOrbit.visitedSeasons.size;

    document.getElementById('orbit-progress-pill').textContent = p3.progress(total);
    btnToggleRotation.textContent = state.podOrbit.isSpinning ? p3.rotPauseBtn : p3.rotStartBtn;
    btnCompleteOrbit.disabled = total < 5;

    const dayNumber = Math.max(1, Math.round((state.podOrbit.angle / 360) * 365) || 1);
    orbitDayCounter.textContent = p3.dayCounter(dayNumber);

    const telTitle = document.getElementById('telemetry-title');
    const telDesc = document.getElementById('telemetry-desc');

    if (state.podOrbit.telemetry.type === 'rotation') {
      telTitle.textContent = p3.telRotTitle;
      telDesc.textContent = p3.telRotDesc;
    } else if (state.podOrbit.telemetry.type === 'season' && state.podOrbit.telemetry.seasonKey) {
      const info = p3.seasons[state.podOrbit.telemetry.seasonKey];
      telTitle.textContent = info.title;
      telDesc.textContent = info.desc;
    } else {
      telTitle.textContent = p3.telReadyTitle;
      telDesc.textContent = p3.telReadyDesc;
    }

    renderPod3Extras();
    renderSignalingUI();
  }

  btnToggleRotation.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    state.podOrbit.isSpinning = !state.podOrbit.isSpinning;
    state.podOrbit.rotationTested = true;
    state.podOrbit.telemetry = { type: 'rotation', seasonKey: null };

    orbitEarthImg.classList.toggle('is-spinning', state.podOrbit.isSpinning);
    renderPod3UI();
  });

  orbitSlider.addEventListener('input', (e) => {
    const deg = Number(e.target.value);
    state.podOrbit.angle = deg;
    positionEarthOnOrbit(deg);
  });

  document.querySelectorAll('.season-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.soundFX.playSfx('place');
      const angle = Number(btn.getAttribute('data-angle'));
      const seasonKey = btn.getAttribute('data-season');

      state.podOrbit.angle = angle;
      orbitSlider.value = String(angle);
      positionEarthOnOrbit(angle);

      state.podOrbit.visitedSeasons.add(seasonKey);
      btn.classList.add('is-visited');
      state.podOrbit.telemetry = { type: 'season', seasonKey };
      renderPod3UI();
    });
  });

  btnCompleteOrbit.addEventListener('click', () => {
    completePodAndReturn('orbit', 'pod3Win');
  });

  window.addEventListener('resize', () => {
    if (state.activeScreen === 'screen-pod-orbit') {
      positionEarthOnOrbit(state.podOrbit.angle);
    }
    if (state.activeScreen === 'screen-pod-layers') {
      updateAllPod2LeaderLines();
    }
  });

  /* =========================================
     SCREEN 7 & 8: QUIZ & DIRECT BADGE SCREEN
  ========================================= */
  function startQuiz() {
    state.quiz.currentIndex = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.selectedIdx = null;
    state.quiz.completedPassed = false;

    quizActiveBox.classList.remove('is-hidden');
    quizFailBox.classList.add('is-hidden');
    setCosmoContext({ pose: 'thinking', voiceKey: 'restored', tagKey: 'tagHelp' });
    renderQuizUI();
    renderSignalingUI();
  }

  function renderQuizUI() {
    const qData = dict().quiz;
    const total = qData.questions.length;

    if (state.activeScreen === 'screen-quiz' && !quizFailBox.classList.contains('is-hidden')) {
      document.getElementById('quiz-fail-score').textContent = qData.failScore(state.quiz.score, total);
      return;
    }

    const idx = state.quiz.currentIndex;
    const item = qData.questions[idx];
    document.getElementById('quiz-progress-label').textContent = qData.progress(idx + 1, total);
    quizQuestionText.textContent = item.question;
    quizOptionsList.innerHTML = '';

    item.options.forEach((optionText, optionIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.textContent = optionText;

      if (state.quiz.answered) {
        btn.disabled = true;
        if (optionIdx === item.correctIndex) {
          btn.classList.add('is-correct');
        } else if (optionIdx === state.quiz.selectedIdx) {
          btn.classList.add('is-wrong');
        }
      } else {
        btn.addEventListener('click', () => handleQuizAnswer(optionIdx));
      }

      quizOptionsList.appendChild(btn);
    });

    if (state.quiz.answered) {
      const isCorrect = state.quiz.selectedIdx === item.correctIndex;
      const prefix = isCorrect ? qData.correctPrefix : qData.wrongPrefix;
      quizFeedbackText.textContent = `${prefix} ${item.explanation}`;
      btnQuizNext.textContent = idx < total - 1 ? qData.nextBtn : qData.viewResultsBtn;
      quizFeedbackPanel.classList.remove('is-hidden');
    } else {
      quizFeedbackPanel.classList.add('is-hidden');
    }
  }

  function handleQuizAnswer(selectedIdx) {
    if (state.quiz.answered) return;
    state.quiz.answered = true;
    state.quiz.selectedIdx = selectedIdx;

    const item = dict().quiz.questions[state.quiz.currentIndex];
    if (selectedIdx === item.correctIndex) {
      state.quiz.score += 1;
      window.soundFX.playSfx('success');
    } else {
      window.soundFX.playSfx('wrong');
    }

    renderQuizUI();
  }

  function renderBadgeUI() {
    const bData = dict().badge;
    const total = dict().quiz.questions.length;
    document.getElementById('final-score-pill').textContent = bData.score(state.quiz.score, total);
  }

  btnQuizNext.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    const total = dict().quiz.questions.length;

    if (state.quiz.currentIndex < total - 1) {
      state.quiz.currentIndex += 1;
      state.quiz.answered = false;
      state.quiz.selectedIdx = null;
      renderQuizUI();
    } else if (state.quiz.score >= 4) {
      state.quiz.completedPassed = true;
      window.soundFX.playSfx('success');
      renderBadgeUI();
      showScreen('screen-badge-complete');
      setCosmoContext({ pose: 'celebrate', voiceKey: 'quizPass', tagKey: 'tagSuccess' });
      window.soundFX.playVoice('quizPass');
    } else {
      window.soundFX.playSfx('wrong');
      quizActiveBox.classList.add('is-hidden');
      quizFailBox.classList.remove('is-hidden');
      document.getElementById('quiz-fail-score').textContent =
        dict().quiz.failScore(state.quiz.score, total);
      renderSignalingUI();
      showCosmoPopup({
        pose: 'thinking',
        voiceKey: 'quizFail',
        tagKey: 'tagHelp',
        playTypingFallback: false
      });
    }
  });

  document.getElementById('btn-open-quiz').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    renderStudySectionsInto(prequizModalBody);
    prequizModal.classList.remove('is-hidden');
  });

  document.getElementById('btn-retry-quiz').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    startQuiz();
  });

  document.getElementById('btn-result-dashboard').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    updateDashboardUI();
    showScreen('screen-dashboard');
    setCosmoContext({ pose: 'thinking', voiceKey: 'restored', tagKey: 'tagHelp' });
  });

  /* =========================================
     RETURN TO HOME FROM BADGE SCREEN
  ========================================= */
  function resetMissionToHome() {
    window.soundFX.playSfx('click');
    window.soundFX.stopVoice();
    closeCosmoPopup();
    settingsModal.classList.add('is-hidden');
    podTakeawayModal.classList.add('is-hidden');
    notesModal.classList.add('is-hidden');
    prequizModal.classList.add('is-hidden');
    activeTakeawayPodKey = null;
    activeTakeawayVoiceKey = null;

    state.introStep = 0;
    state.tabletRestored = false;
    state.shownPopups.clear();
    state.podsCompleted = { shape: false, layers: false, orbit: false };
    state.podShape.inspectedClues.clear();
    state.podShape.feedbackState = 'prompt';
    state.podLayers.matchedInner.clear();
    state.podLayers.matchedOuter.clear();
    state.podLayers.selectedChip = null;
    state.podLayers.readout = {
      inner: { type: 'ready', zone: null },
      outer: { type: 'ready', zone: null }
    };
    state.podOrbit = {
      rotationTested: false,
      isSpinning: false,
      visitedSeasons: new Set(),
      angle: 0,
      telemetry: { type: 'ready', seasonKey: null }
    };
    state.quiz = {
      currentIndex: 0,
      score: 0,
      answered: false,
      selectedIdx: null,
      completedPassed: false
    };

    modelChoiceSection.classList.add('is-hidden');
    modelChoiceSection.classList.remove('pulse-attention');
    btnChooseSphere.classList.remove('is-correct');
    btnChooseFlat.classList.remove('is-shaking');
    btnCompleteLayers.classList.remove('pulse-attention');
    if (pod2Primer) pod2Primer.open = true;
    document.querySelectorAll('.drag-chip').forEach((chip) => chip.classList.remove('is-selected-chip'));
    document.querySelectorAll('.season-btn').forEach((btn) => btn.classList.remove('is-visited'));
    orbitEarthImg.classList.remove('is-spinning');
    orbitSlider.value = '0';
    quizActiveBox.classList.remove('is-hidden');
    quizFailBox.classList.add('is-hidden');

    renderIntroTextOnly();
    updateDashboardUI();
    renderPod1UI();
    renderPod2UI();
    renderPod3UI();
    renderQuizUI();
    syncPod2TargetHighlights();
    setCosmoContext({ pose: 'welcome', voiceKey: 'start', tagKey: 'tagBriefing' });
    showScreen('screen-start');
  }

  if (btnBadgeHome) {
    btnBadgeHome.addEventListener('click', resetMissionToHome);
  }

  /* =========================================
     INITIAL BOOT
  ========================================= */
  applyLanguage(state.lang, false);
  window.soundFX.playBgm('lobby');
  showScreen('screen-start');
  setCosmoContext({ pose: 'welcome', voiceKey: 'start', tagKey: 'tagBriefing' });
});
