document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     APPLICATION STATE
  ========================================= */
  const state = {
    introStep: 0,
    podsCompleted: {
      shape: false,
      layers: false,
      orbit: false
    },
    podShape: {
      inspectedClues: new Set()
    },
    podLayers: {
      scannedInner: new Set(),
      scannedOuter: new Set()
    },
    podOrbit: {
      rotationTested: false,
      isSpinning: false,
      visitedSeasons: new Set(),
      angle: 0
    },
    quiz: {
      currentIndex: 0,
      score: 0,
      answered: false
    }
  };

  /* =========================================
     EDUCATIONAL CONTENT DATA
  ========================================= */
  const introSlides = [
    {
      tablet: 'assets/images/astro-tablet-full.png',
      cosmo: 'assets/images/cosmo-welcome.png',
      text: 'Welcome to the Orbital Science Lab. Our Astro-Tablet keeps every Earth sensor online.',
      button: 'NEXT',
      damageEffect: false
    },
    {
      tablet: 'assets/images/astro-tablet-broken.png',
      cosmo: 'assets/images/cosmo-thinking.png',
      text: 'Alert. A cosmic storm struck the station and knocked three data cartridges loose from the Astro-Tablet.',
      button: 'NEXT',
      damageEffect: true
    },
    {
      tablet: 'assets/images/astro-tablet-broken.png',
      cosmo: 'assets/images/cosmo-welcome.png',
      text: 'Cadet, explore all three science pods to recover the missing data and restore the Astro-Tablet.',
      button: 'ENTER MISSION CONTROL',
      damageEffect: false
    }
  ];

  const clueDetails = {
    ship: 'As a ship sails away, its lower hull disappears first while the top sail stays visible over the curved ocean.',
    shadow: 'Two identical sticks placed far apart cast shadows of different lengths because Earth curves away from the Sun.',
    satellite: 'Satellites and astronauts orbiting in space capture clear photographs showing Earth as a round sphere.'
  };

  const layerZoneDetails = {
    inner: {
      crust: {
        title: 'CRUST OUTER ROCKY SHELL',
        desc: 'The thin solid outer layer where continents and ocean floors rest. It is about 5 to 70 kilometers thick.'
      },
      mantle: {
        title: 'MANTLE HOT FLOWING ROCK',
        desc: 'The thickest layer of Earth made of dense, superheated rock that moves slowly beneath the crust.'
      },
      outerCore: {
        title: 'OUTER CORE LIQUID METAL',
        desc: 'A swirling ocean of liquid iron and nickel that creates Earth protective magnetic field.'
      },
      innerCore: {
        title: 'INNER CORE SOLID METAL SPHERE',
        desc: 'A scorching solid ball of iron and nickel at Earth center kept solid by intense pressure.'
      }
    },
    outer: {
      atmosphere: {
        title: 'ATMOSPHERE BLANKET OF AIR',
        desc: 'The layer of gases surrounding Earth that provides oxygen to breathe and shields us from harsh space rays.'
      },
      biosphere: {
        title: 'BIOSPHERE ZONE OF LIFE',
        desc: 'Every living organism on Earth including forests, animals, ocean creatures, and people.'
      },
      hydrosphere: {
        title: 'HYDROSPHERE ALL EARTH WATER',
        desc: 'Oceans, rivers, lakes, glaciers, and clouds that cover more than seventy percent of Earth surface.'
      },
      lithosphere: {
        title: 'LITHOSPHERE ROCK AND LAND',
        desc: 'Mountains, valleys, soil, and the solid rocky crust forming the ground beneath our feet.'
      }
    }
  };

  const seasonDetails = {
    march: {
      title: 'MARCH EQUINOX EQUAL DAYLIGHT',
      desc: 'Neither pole tilts toward the Sun. Both hemispheres receive nearly equal hours of daylight and night.'
    },
    june: {
      title: 'JUNE SOLSTICE NORTHERN SUMMER',
      desc: 'The North Pole tilts toward the Sun, bringing long sunny summer days to the Northern Hemisphere.'
    },
    september: {
      title: 'SEPTEMBER EQUINOX BALANCED SUNLIGHT',
      desc: 'Earth reaches the opposite side of its path with balanced sunlight across both hemispheres.'
    },
    december: {
      title: 'DECEMBER SOLSTICE SOUTHERN SUMMER',
      desc: 'The South Pole tilts toward the Sun, bringing warm summer days to the Southern Hemisphere.'
    }
  };

  const quizQuestions = [
    {
      question: 'Why does the hull of a distant sailing ship disappear before its top sail?',
      options: [
        'Because ocean water curves around a spherical Earth',
        'Because ships shrink when they move into deep water',
        'Because clouds cover the bottom half of every ship',
        'Because flat oceans tilt upward near the shore'
      ],
      correctIndex: 0,
      explanation: 'Earth is a sphere, so the curved surface of the ocean hides the lower hull before the tall sails.'
    },
    {
      question: 'Which inner layer of Earth is a solid metal sphere at the very center?',
      options: [
        'The rocky outer crust',
        'The liquid outer core',
        'The solid inner core',
        'The upper atmosphere'
      ],
      correctIndex: 2,
      explanation: 'Extreme pressure at Earth center squeezes iron and nickel into a solid inner core.'
    },
    {
      question: 'Which outer sphere includes all oceans, rivers, lakes, and glaciers?',
      options: [
        'Lithosphere',
        'Hydrosphere',
        'Atmosphere',
        'Biosphere'
      ],
      correctIndex: 1,
      explanation: 'The hydrosphere contains all water on, under, and above the surface of Earth.'
    },
    {
      question: 'What causes day and night on Earth every 24 hours?',
      options: [
        'The Moon blocking sunlight every evening',
        'Earth spinning once on its tilted axis',
        'The Sun orbiting around Earth once a day',
        'Earth moving closer and farther from the Sun'
      ],
      correctIndex: 1,
      explanation: 'One complete rotation of Earth on its axis takes 24 hours and turns each side toward and away from the Sun.'
    },
    {
      question: 'How long does Earth take to complete one full orbit around the Sun?',
      options: [
        '24 hours',
        '30 days',
        '365 days or one year',
        '100 years'
      ],
      correctIndex: 2,
      explanation: 'Earth completes one revolution around the Sun in about 365 days, creating our yearly cycle of seasons.'
    }
  ];

  /* =========================================
     AUDIO HUD INITIALIZATION
  ========================================= */
  const btnMute = document.getElementById('btn-toggle-mute');
  const btnBgm = document.getElementById('btn-toggle-bgm');

  function syncAudioHud() {
    btnMute.textContent = window.soundFX.isMuted ? 'SOUND OFF' : 'SOUND ON';
    btnMute.classList.toggle('is-muted', window.soundFX.isMuted);

    btnBgm.textContent = window.soundFX.bgmEnabled ? 'MUSIC ON' : 'MUSIC OFF';
    btnBgm.classList.toggle('is-muted', !window.soundFX.bgmEnabled);
  }

  syncAudioHud();

  btnMute.addEventListener('click', () => {
    window.soundFX.toggleMute();
    syncAudioHud();
    if (!window.soundFX.isMuted) window.soundFX.playSfx('click');
  });

  btnBgm.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    window.soundFX.toggleBgm();
    syncAudioHud();
  });

  /* =========================================
     SCREEN NAVIGATION HELPER
  ========================================= */
  const topbar = document.getElementById('mission-topbar');

  function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach((sec) => {
      sec.classList.remove('is-active');
    });

    const target = document.getElementById(screenId);
    if (target) {
      target.classList.add('is-active');
    }

    const hideTopbar = screenId === 'screen-start' || screenId === 'screen-intro';
    topbar.classList.toggle('is-hidden', hideTopbar);

    if (screenId === 'screen-dashboard' || screenId === 'screen-start' || screenId === 'screen-intro') {
      window.soundFX.playBgm('lobby');
    } else {
      window.soundFX.playBgm('mission');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.getElementById('btn-nav-dashboard').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    updateDashboardUI();
    showScreen('screen-dashboard');
  });

  /* =========================================
     SCREEN 1 & 2: START & SKIPPABLE INTRO
  ========================================= */
  const introTabletImg = document.getElementById('intro-tablet-img');
  const introCosmoImg = document.getElementById('intro-cosmo-img');
  const introStepPill = document.getElementById('intro-step-indicator');
  const introNarration = document.getElementById('intro-narration-text');
  const btnIntroNext = document.getElementById('btn-intro-next');
  const stormFlash = document.getElementById('storm-flash');

  function renderIntroSlide(index) {
    const slide = introSlides[index];
    introTabletImg.src = slide.tablet;
    introCosmoImg.src = slide.cosmo;
    introStepPill.textContent = `STEP ${index + 1} OF ${introSlides.length}`;
    introNarration.textContent = slide.text;
    btnIntroNext.textContent = slide.button;

    introTabletImg.classList.remove('is-shaking');
    if (slide.damageEffect) {
      window.soundFX.playSfx('glitch');
      stormFlash.classList.add('is-flashing');
      void introTabletImg.offsetWidth;
      introTabletImg.classList.add('is-shaking');
      setTimeout(() => stormFlash.classList.remove('is-flashing'), 320);
    } else {
      window.soundFX.playSfx('typing');
    }
  }

  document.getElementById('btn-start-mission').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    state.introStep = 0;
    showScreen('screen-intro');
    renderIntroSlide(0);
  });

  btnIntroNext.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    if (state.introStep < introSlides.length - 1) {
      state.introStep += 1;
      renderIntroSlide(state.introStep);
    } else {
      updateDashboardUI();
      showScreen('screen-dashboard');
    }
  });

  document.getElementById('btn-skip-intro').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    updateDashboardUI();
    showScreen('screen-dashboard');
  });

  /* =========================================
     SCREEN 3: DASHBOARD & PROGRESSIVE TABLET
  ========================================= */
  function getCompletedPodCount() {
    return Object.values(state.podsCompleted).filter(Boolean).length;
  }

  function updateDashboardUI() {
    const count = getCompletedPodCount();
    document.getElementById('topbar-cartridge-count').textContent = `${count} OF 3 CARTRIDGES`;

    const tabletImg = document.getElementById('dashboard-tablet-img');
    const integrityBadge = document.getElementById('tablet-integrity-label');
    const cosmoImg = document.getElementById('dashboard-cosmo-img');
    const cosmoText = document.getElementById('dashboard-cosmo-text');
    const quizBtn = document.getElementById('btn-open-quiz');
    const quizHint = document.getElementById('quiz-gate-hint');

    if (count === 0) {
      tabletImg.src = 'assets/images/astro-tablet-broken.png';
      integrityBadge.textContent = 'CRITICAL DAMAGE';
      integrityBadge.className = 'integrity-badge is-warning';
      cosmoImg.src = 'assets/images/cosmo-thinking.png';
      cosmoText.textContent = 'Three data cartridges knocked loose during the cosmic storm. Complete each science pod below to lock them back into place.';
    } else if (count === 1) {
      tabletImg.src = 'assets/images/astro-tablet-step1.png';
      integrityBadge.textContent = '33 PERCENT RESTORED';
      integrityBadge.className = 'integrity-badge is-warning';
      cosmoImg.src = 'assets/images/cosmo-welcome.png';
      cosmoText.textContent = 'Great start, Cadet. One cartridge is locked in. Two more science pods remain.';
    } else if (count === 2) {
      tabletImg.src = 'assets/images/astro-tablet-step2.png';
      integrityBadge.textContent = '66 PERCENT RESTORED';
      integrityBadge.className = 'integrity-badge is-warning';
      cosmoImg.src = 'assets/images/cosmo-welcome.png';
      cosmoText.textContent = 'Two cartridges are online. Complete the final pod to restore full Astro-Tablet power.';
    } else {
      tabletImg.src = 'assets/images/astro-tablet-full.png';
      integrityBadge.textContent = '100 PERCENT RESTORED';
      integrityBadge.className = 'integrity-badge is-restored';
      cosmoImg.src = 'assets/images/cosmo-celebrate.png';
      cosmoText.textContent = 'All three cartridges are docked and glowing. Launch the Final Mission Quiz to earn your Master Badge.';
    }

    document.getElementById('slot-indicator-1').classList.toggle('is-docked', state.podsCompleted.shape);
    document.getElementById('slot-indicator-2').classList.toggle('is-docked', state.podsCompleted.layers);
    document.getElementById('slot-indicator-3').classList.toggle('is-docked', state.podsCompleted.orbit);

    syncPodCardStatus('shape', 'pod-card-shape', 'pod-status-shape');
    syncPodCardStatus('layers', 'pod-card-layers', 'pod-status-layers');
    syncPodCardStatus('orbit', 'pod-card-orbit', 'pod-status-orbit');

    const allDone = count === 3;
    quizBtn.disabled = !allDone;
    quizBtn.textContent = allDone ? 'START FINAL QUIZ' : 'LOCKED QUIZ';
    quizHint.textContent = allDone
      ? 'Score at least 4 out of 5 to claim your Earth Explorer Master Badge.'
      : 'Restore all 3 cartridges to unlock the Final Mission Quiz.';
  }

  function syncPodCardStatus(key, cardId, badgeId) {
    const done = state.podsCompleted[key];
    document.getElementById(cardId).classList.toggle('is-completed', done);
    const badge = document.getElementById(badgeId);
    badge.textContent = done ? 'CARTRIDGE RESTORED' : 'MISSING CARTRIDGE';
    badge.className = `pod-badge ${done ? 'is-done' : 'is-pending'}`;
  }

  document.querySelectorAll('.pod-launch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.soundFX.playSfx('click');
      const targetScreen = btn.getAttribute('data-target');
      showScreen(targetScreen);
      if (targetScreen === 'screen-pod-orbit') {
        positionEarthOnOrbit(state.podOrbit.angle);
      }
    });
  });

  function completePodAndReturn(podKey) {
    if (!state.podsCompleted[podKey]) {
      state.podsCompleted[podKey] = true;
      window.soundFX.playSfx('cartridge');
      setTimeout(() => window.soundFX.playSfx('success'), 420);
    } else {
      window.soundFX.playSfx('click');
    }

    setTimeout(() => {
      updateDashboardUI();
      showScreen('screen-dashboard');
    }, 850);
  }

  /* =========================================
     SCREEN 4: POD 1 - EARTH'S TRUE SHAPE
  ========================================= */
  const btnChooseFlat = document.getElementById('btn-choose-flat');
  const btnChooseSphere = document.getElementById('btn-choose-sphere');
  const shapeFeedback = document.getElementById('shape-verdict-feedback');

  document.querySelectorAll('.btn-inspect-clue').forEach((btn) => {
    btn.addEventListener('click', () => {
      const clueKey = btn.getAttribute('data-clue');
      window.soundFX.playSfx('grab');

      state.podShape.inspectedClues.add(clueKey);
      document.getElementById(`clue-text-${clueKey}`).textContent = clueDetails[clueKey];
      btn.textContent = 'CLUE REVIEWED';
      btn.closest('.evidence-card').classList.add('is-inspected');

      const total = state.podShape.inspectedClues.size;
      document.getElementById('shape-evidence-counter').textContent = `${total} OF 3 CLUES INSPECTED`;

      if (total === 3) {
        window.soundFX.playSfx('place');
        btnChooseFlat.disabled = false;
        btnChooseSphere.disabled = false;
        shapeFeedback.textContent = 'All clues reviewed. Select the Earth model supported by your observations.';
      }
    });
  });

  btnChooseFlat.addEventListener('click', () => {
    window.soundFX.playSfx('wrong');
    btnChooseFlat.classList.remove('is-shaking');
    void btnChooseFlat.offsetWidth;
    btnChooseFlat.classList.add('is-shaking');
    shapeFeedback.textContent = 'On a flat disc, ships would shrink all at once instead of vanishing hull-first over the horizon. Try the spherical model.';
  });

  btnChooseSphere.addEventListener('click', () => {
    btnChooseSphere.classList.add('is-correct');
    shapeFeedback.textContent = 'Confirmed. Every clue proves Earth is a round sphere. Cartridge 1 is locking into your Astro-Tablet.';
    completePodAndReturn('shape');
  });

  /* =========================================
     SCREEN 5: POD 2 - LAYERS OF EARTH
  ========================================= */
  const cutawayLitOverlay = document.getElementById('cutaway-lit-img');
  const btnCompleteLayers = document.getElementById('btn-complete-layers');

  document.querySelectorAll('.zone-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-group');
      const zone = btn.getAttribute('data-zone');
      window.soundFX.playSfx('place');

      document.querySelectorAll(`.zone-btn[data-group="${group}"]`).forEach((b) => {
        b.classList.remove('is-selected');
      });
      btn.classList.add('is-selected', 'is-scanned');

      const info = layerZoneDetails[group][zone];
      const readoutId = group === 'inner' ? 'inner-zone-readout' : 'outer-zone-readout';
      const readoutBox = document.getElementById(readoutId);
      readoutBox.innerHTML = `
        <strong class="readout-title">${info.title}</strong>
        <p class="data-text">${info.desc}</p>
      `;

      if (group === 'inner') {
        state.podLayers.scannedInner.add(zone);
        if (state.podLayers.scannedInner.size === 4) {
          cutawayLitOverlay.classList.add('is-visible');
        }
      } else {
        state.podLayers.scannedOuter.add(zone);
      }

      const totalScanned = state.podLayers.scannedInner.size + state.podLayers.scannedOuter.size;
      document.getElementById('layers-progress-pill').textContent = `${totalScanned} OF 8 ZONES SCANNED`;

      if (totalScanned === 8) {
        btnCompleteLayers.disabled = false;
        document.getElementById('layers-complete-hint').textContent = 'All 8 Earth zones scanned. Restore Cartridge 2 to your Astro-Tablet.';
      }
    });
  });

  btnCompleteLayers.addEventListener('click', () => {
    completePodAndReturn('layers');
  });

  /* =========================================
     SCREEN 6: POD 3 - SUN, EARTH AND ORBIT
  ========================================= */
  const orbitStage = document.getElementById('orbit-stage');
  const earthCarrier = document.getElementById('orbit-earth-carrier');
  const orbitEarthImg = document.getElementById('orbit-earth-img');
  const nightShade = document.getElementById('earth-night-shade');
  const orbitSlider = document.getElementById('orbit-angle-slider');
  const orbitDayCounter = document.getElementById('orbit-day-counter');
  const btnToggleRotation = document.getElementById('btn-toggle-rotation');
  const btnCompleteOrbit = document.getElementById('btn-complete-orbit');

  function positionEarthOnOrbit(deg) {
    const rect = orbitStage.getBoundingClientRect();
    const width = rect.width || 600;
    const height = rect.height || 375;

    const rad = (deg * Math.PI) / 180;
    const rx = width * 0.39;
    const ry = height * 0.35;

    const x = width / 2 + rx * Math.cos(rad);
    const y = height / 2 + ry * Math.sin(rad);

    earthCarrier.style.left = `${x}px`;
    earthCarrier.style.top = `${y}px`;

    const dayNumber = Math.max(1, Math.round((deg / 360) * 365) || 1);
    orbitDayCounter.textContent = `DAY ${dayNumber} OF 365`;
  }

  function updateOrbitCheckpointCount() {
    const spinCount = state.podOrbit.rotationTested ? 1 : 0;
    const total = spinCount + state.podOrbit.visitedSeasons.size;
    document.getElementById('orbit-progress-pill').textContent = `${total} OF 5 CHECKPOINTS TESTED`;

    if (total === 5) {
      btnCompleteOrbit.disabled = false;
    }
  }

  btnToggleRotation.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    state.podOrbit.isSpinning = !state.podOrbit.isSpinning;
    state.podOrbit.rotationTested = true;

    orbitEarthImg.classList.toggle('is-spinning', state.podOrbit.isSpinning);
    nightShade.classList.toggle('is-hidden', !state.podOrbit.isSpinning);
    btnToggleRotation.textContent = state.podOrbit.isSpinning ? 'PAUSE DAY AND NIGHT SPIN' : 'TEST DAY AND NIGHT SPIN';

    document.getElementById('telemetry-title').textContent = '24-HOUR AXIAL ROTATION ACTIVE';
    document.getElementById('telemetry-desc').textContent = 'As Earth rotates, the side facing the Sun experiences daytime while the shaded side experiences night.';

    updateOrbitCheckpointCount();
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

      const info = seasonDetails[seasonKey];
      document.getElementById('telemetry-title').textContent = info.title;
      document.getElementById('telemetry-desc').textContent = info.desc;

      updateOrbitCheckpointCount();
    });
  });

  btnCompleteOrbit.addEventListener('click', () => {
    completePodAndReturn('orbit');
  });

  window.addEventListener('resize', () => {
    if (document.getElementById('screen-pod-orbit').classList.contains('is-active')) {
      positionEarthOnOrbit(state.podOrbit.angle);
    }
  });

  /* =========================================
     SCREEN 7: FINAL 5-QUESTION QUIZ & BADGE
  ========================================= */
  const quizActiveBox = document.getElementById('quiz-active-box');
  const quizResultBox = document.getElementById('quiz-result-box');
  const quizQuestionText = document.getElementById('quiz-question-text');
  const quizOptionsList = document.getElementById('quiz-options-list');
  const quizFeedbackPanel = document.getElementById('quiz-feedback-panel');
  const quizFeedbackText = document.getElementById('quiz-feedback-text');
  const btnQuizNext = document.getElementById('btn-quiz-next');

  function startQuiz() {
    state.quiz.currentIndex = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;

    quizActiveBox.classList.remove('is-hidden');
    quizResultBox.classList.add('is-hidden');
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const idx = state.quiz.currentIndex;
    const item = quizQuestions[idx];
    state.quiz.answered = false;

    document.getElementById('quiz-progress-label').textContent = `QUESTION ${idx + 1} OF ${quizQuestions.length}`;
    quizQuestionText.textContent = item.question;
    quizFeedbackPanel.classList.add('is-hidden');
    quizOptionsList.innerHTML = '';

    item.options.forEach((optionText, optionIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.textContent = optionText;
      btn.addEventListener('click', () => handleQuizAnswer(optionIdx, btn));
      quizOptionsList.appendChild(btn);
    });
  }

  function handleQuizAnswer(selectedIdx, clickedBtn) {
    if (state.quiz.answered) return;
    state.quiz.answered = true;

    const item = quizQuestions[state.quiz.currentIndex];
    const isCorrect = selectedIdx === item.correctIndex;
    const allBtns = quizOptionsList.querySelectorAll('.quiz-option-btn');

    allBtns.forEach((btn, i) => {
      btn.disabled = true;
      if (i === item.correctIndex) {
        btn.classList.add('is-correct');
      }
    });

    if (isCorrect) {
      state.quiz.score += 1;
      window.soundFX.playSfx('success');
      quizFeedbackText.textContent = `Correct. ${item.explanation}`;
    } else {
      clickedBtn.classList.add('is-wrong');
      window.soundFX.playSfx('wrong');
      quizFeedbackText.textContent = `Not quite. ${item.explanation}`;
    }

    btnQuizNext.textContent = state.quiz.currentIndex < quizQuestions.length - 1
      ? 'NEXT QUESTION'
      : 'VIEW RESULTS';
    quizFeedbackPanel.classList.remove('is-hidden');
  }

  btnQuizNext.addEventListener('click', () => {
    window.soundFX.playSfx('click');
    if (state.quiz.currentIndex < quizQuestions.length - 1) {
      state.quiz.currentIndex += 1;
      renderQuizQuestion();
    } else {
      showQuizResults();
    }
  });

  function showQuizResults() {
    quizActiveBox.classList.add('is-hidden');
    quizResultBox.classList.remove('is-hidden');

    const passed = state.quiz.score >= 4;
    const resultCosmo = document.getElementById('quiz-result-cosmo');
    const resultTitle = document.getElementById('quiz-result-title');
    const resultMessage = document.getElementById('quiz-result-message');
    const btnViewBadge = document.getElementById('btn-view-badge');

    document.getElementById('quiz-score-summary').textContent = `SCORE ${state.quiz.score} OF ${quizQuestions.length}`;

    if (passed) {
      window.soundFX.playSfx('success');
      resultCosmo.src = 'assets/images/cosmo-celebrate.png';
      resultTitle.textContent = 'MISSION ACCOMPLISHED';
      resultMessage.textContent = 'Outstanding work, Cadet. You passed the evaluation and earned the Earth Explorer Master Badge.';
      btnViewBadge.classList.remove('is-hidden');
    } else {
      window.soundFX.playSfx('wrong');
      resultCosmo.src = 'assets/images/cosmo-thinking.png';
      resultTitle.textContent = 'ALMOST THERE CADET';
      resultMessage.textContent = 'You need at least 4 correct answers to earn your badge. Review the science pods or try the quiz again.';
      btnViewBadge.classList.add('is-hidden');
    }
  }

  document.getElementById('btn-open-quiz').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    showScreen('screen-quiz');
    startQuiz();
  });

  document.getElementById('btn-retry-quiz').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    startQuiz();
  });

  document.getElementById('btn-result-dashboard').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    updateDashboardUI();
    showScreen('screen-dashboard');
  });

  /* =========================================
     MASTER BADGE MODAL & RESTART
  ========================================= */
  const badgeModal = document.getElementById('badge-modal');

  document.getElementById('btn-view-badge').addEventListener('click', () => {
    window.soundFX.playSfx('success');
    badgeModal.classList.remove('is-hidden');
  });

  document.getElementById('btn-close-badge').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    badgeModal.classList.add('is-hidden');
  });

  document.getElementById('btn-restart-mission').addEventListener('click', () => {
    window.soundFX.playSfx('click');
    window.location.reload();
  });
});