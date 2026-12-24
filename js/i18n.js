window.I18N = {
  en: {
    pageTitle: "Earth Explorers Mission Blue Planet",
    portrait: {
      tag: "DISPLAY ORIENTATION",
      title: "ROTATE TO LANDSCAPE",
      desc: "Turn your device sideways into landscape mode to launch the Astro-Tablet simulation.",
    },
    nav: {
      missionControl: "MISSION CONTROL",
      astroTablet: "ASTRO-TABLET",
      cartridgeCount: (n) => `${n} OF 3 CARTRIDGES`,
      notesBtn: "NOTES",
      cosmoBtn: "COSMO",
      settingsBtn: "SETTINGS",
    },
    fullscreen: {
      enter: "FULLSCREEN",
      exit: "EXIT FULLSCREEN",
    },
    signaling: {
      stepDash: "HUB",
      stepPod1: "POD 1",
      stepPod2: "POD 2",
      stepPod3: "POD 3",
      stepRestore: "RESTORE",
      stepQuiz: "QUIZ",
      stepBadge: "BADGE",
      nextBadge: "NEXT STEP",
      nextDashPod1: "Enter Pod 01 to start.",
      nextDashPod2: "Enter Pod 02 next.",
      nextDashPod3: "Enter Pod 03 next.",
      nextDashRestore: "Press Restore Astro-Tablet.",
      nextDashQuiz: "Press Start Final Quiz.",
      nextPod1Clues: (n) => `Open 3 clues (${n}/3).`,
      nextPod1Model: "Pick the proven Earth model below.",
      nextPod2Inner: (n) => `Match 4 inner layers (${n}/4).`,
      nextPod2NextStage: "Press Next Outer Spheres.",
      nextPod2Outer: (n) => `Match 4 outer spheres (${n}/4).`,
      nextPod2Done: "Press Restore Cartridge 2.",
      nextPod3Spin: "Press Test Day and Night Spin.",
      nextPod3NextStage: "Press Next 365d Orbit.",
      nextPod3Seasons: (n) => `Visit 4 seasons (${n}/4).`,
      nextPod3Done: "Press Restore Cartridge 3.",
      nextQuiz: "Answer 5 questions (4/5 to pass).",
    },
    cosmo: {
      speaker: "COMMANDER COSMO",
      tagBriefing: "MISSION BRIEFING",
      tagSuccess: "CARTRIDGE UPDATE",
      tagHelp: "COMMANDER TIP",
      listening: "SPEAKING",
      replay: "REPLAY VOICE",
      replayShort: "REPLAY",
      ccBtn: "CC",
      gotIt: "GOT IT",
    },
    cosmoCues: {
      start: "Press Start Mission",
      intro1: "Orbital Lab & Astro-Tablet",
      intro2: "Storm Alert: 3 Cartridges Lost!",
      intro3: "Fix 3 Pods → Restore Tablet",
      dashStart: "Begin with Pod 01",
      pod1Intro: "1. Open 3 clues → 2. Pick model",
      pod1Clues: "Clues ready → Pick Earth model",
      pod1Win: "Cartridge 1 docked · Pod 02 open",
      pod2Intro: "Part A: Inner → Part B: Surface",
      pod2Ready: "All 8 matched → Restore Cartridge 2",
      pod2Win: "Cartridge 2 docked · Pod 03 open",
      pod3Intro: "Shadow always faces away from Sun",
      pod3Win: "3/3 ready → Restore Astro-Tablet",
      restored: "Tablet 100% online → Start Quiz",
      quizPass: "Medal earned · Mission complete!",
      quizFail: "4/5 needed · Review Notes & retry",
    },
    cosmoLines: {
      start:
        "Welcome aboard, Cadet! Press Start Mission to begin our Earth expedition.",
      intro1:
        "Welcome to the Orbital Science Lab. Our Astro-Tablet keeps every Earth sensor online.",
      intro2:
        "Watch out! A cosmic storm just struck the station and knocked three data cartridges loose from the Astro-Tablet!",
      intro3:
        "Cadet, complete the three science pods one by one to recover the cartridges and restore the Astro-Tablet.",
      dashStart:
        "Start with Pod 01 below. Each completed pod unlocks the next one.",
      pod1Intro:
        "Open all three clue cards first to unlock the Earth model selector.",
      pod1Clues:
        "All three clues are open! Now select the proven Earth model below.",
      pod1Win:
        "Cartridge 1 is docked! Pod 02 is now unlocked on your dashboard.",
      pod2Intro:
        "Drag or tap each layer label onto the matching pointer of the Earth diagrams.",
      pod2Ready:
        "Every layer and sphere is mapped! Press Restore Cartridge 2 below.",
      pod2Win:
        "Cartridge 2 is docked! Pod 03 is now unlocked on your dashboard.",
      pod3Intro:
        "Notice how Earth's dark shadow always points directly away from the Sun.",
      pod3Win:
        "All three cartridges are docked! Press Restore Astro-Tablet below the slots.",
      restored:
        "The Astro-Tablet is 100 percent restored! Click Start Final Quiz to earn your medal.",
      quizPass:
        "Mission accomplished, Cadet! Here is your medal and everything you discovered.",
      quizFail:
        "Almost there, Cadet! Review your notes and try the quiz one more time.",
    },
    settings: {
      tag: "AUDIO AND ACCESSIBILITY",
      title: "MISSION SETTINGS",
      bgmLabel: "BACKGROUND MUSIC",
      bgmHint: "Play ambient space music",
      soundLabel: "SOUND AND VOICE",
      soundHint: "Cosmo narration and sound effects",
      captionsLabel: "VOICE SUBTITLES",
      captionsHint: "Show full text while Cosmo speaks",
      textSizeLabel: "TEXT SIZE",
      textSizeHint: "Enlarge labels and quiz options",
      motionLabel: "REDUCE MOTION",
      motionHint: "Pause floating and shaking effects",
      on: "ON",
      off: "OFF",
      standard: "STANDARD",
      large: "LARGE",
      done: "DONE",
    },
    start: {
      eyebrow: "GRADE 5 SPACE SCIENCE EXPEDITION",
      title: "EARTH EXPLORERS",
      subtitle: "MISSION BLUE PLANET",
      desc: "Explore Earth's shape, inner layers, and orbit around the Sun with Commander Cosmo.",
      chip1: "01 EARTH SHAPE",
      chip2: "02 INNER LAYERS",
      chip3: "03 SOLAR ORBIT",
      cta: "START MISSION",
    },
    intro: {
      stepOf: (cur, tot) => `STEP ${cur} OF ${tot}`,
      skip: "SKIP INTRO",
      next: "NEXT",
      enterDash: "ENTER MISSION CONTROL",
    },
    dash: {
      diagTag: "SYSTEM DIAGNOSTICS",
      diagTitle: "ASTRO-TABLET CORE MONITOR",
      integrityCritical: "CRITICAL DAMAGE",
      integrityPercent: (p) => `${p}% RESTORED`,
      integrityReady: "READY TO RESTORE",
      integrityRestored: "100% RESTORED",
      slot1: "SLOT 1 SHAPE",
      slot2: "SLOT 2 LAYERS",
      slot3: "SLOT 3 ORBIT",
      restoreBtn: "RESTORE ASTRO-TABLET",
      openQuizBtn: "START FINAL QUIZ",
      podsTag: "SEQUENTIAL EXPEDITION PODS",
      podsTitle: "COMPLETE EACH POD ONE BY ONE",
      ready: "READY",
      unlocked: "UNLOCKED",
      locked: "LOCKED",
      restored: "DONE",
      enterPod: (n) => `ENTER POD 0${n}`,
      reviewPod: (n) => `REVIEW POD 0${n}`,
      completeFirst: (n) => `COMPLETE POD 0${n} FIRST`,
      pod1: {
        num: "POD 01",
        title: "EARTH'S TRUE SHAPE",
        desc: "Open 3 clues and prove Earth's shape.",
      },
      pod2: {
        num: "POD 02",
        title: "LAYERS OF EARTH",
        desc: "Map 4 inner layers and 4 outer spheres.",
      },
      pod3: {
        num: "POD 03",
        title: "SUN, EARTH AND ORBIT",
        desc: "Test 24h spin and 365d seasonal orbit.",
      },
    },
    pod1: {
      tag: "POD 01 INVESTIGATION",
      title: "EVIDENCE OF A SPHERICAL EARTH",
      counter: (n) => `${n} OF 3 CLUES OPENED`,
      badgeUnopened: "LOCKED",
      badgeOpened: "OPENED",
      btnOpened: "OPENED",
      clues: {
        ship: {
          title: "CLUE 1 SHIPS AT SEA",
          locked: "Tap to inspect distant ships.",
          openBtn: "OPEN CLUE 1",
          keyword: "HULL FIRST",
          detail:
            "Lower hull disappears before top sail over the curved ocean.",
        },
        shadow: {
          title: "CLUE 2 STICK SHADOWS",
          locked: "Tap to compare noon stick shadows.",
          openBtn: "OPEN CLUE 2",
          keyword: "UNEQUAL SHADOWS",
          detail: "Same sticks cast different shadow lengths on curved ground.",
        },
        satellite: {
          title: "CLUE 3 SATELLITE VIEW",
          locked: "Tap to view orbital photos.",
          openBtn: "OPEN CLUE 3",
          keyword: "ROUND PHOTO",
          detail: "Space photos directly show Earth as a round sphere.",
        },
      },
      modelTag: "FINAL POD 01 CONCLUSION",
      modelTitle: "SELECT THE PROVEN EARTH MODEL",
      modelPrompt: "Pick the model that matches all 3 clues.",
      flatLabel: "FLAT DISC MODEL",
      sphereLabel: "SPHERICAL GLOBE MODEL",
      flatWrong: "Flat ocean would shrink ships all at once, not hull-first.",
      sphereCorrect: "Correct! All 3 clues prove Earth is a sphere.",
    },
    pod1Extra: {
      step1: "STEP 1 OPEN 3 CLUES",
      step2: "STEP 2 CHOOSE MODEL",
    },
    pod2: {
      tag: "POD 02 INTERACTIVE MAPPING",
      title: "DRAG OR TAP EARTH LAYERS",
      progress: (n) => `${n} OF 8 ZONES MATCHED`,
      partA: "PART A INTERIOR LAYERS",
      partB: "PART B OUTER SURFACE SPHERES",
      defaultTargets: {
        crust: "LAYER 1",
        mantle: "LAYER 2",
        outerCore: "LAYER 3",
        innerCore: "LAYER 4",
        atmosphere: "SKY ZONE",
        lithosphere: "ROCK ZONE",
        biosphere: "LIFE ZONE",
        hydrosphere: "WATER ZONE",
      },
      innerReadyTitle: "INTERIOR READY",
      innerReadyDesc: "Drag or tap a label onto a dashed pointer.",
      outerReadyTitle: "SURFACE READY",
      outerReadyDesc: "Drag or tap a sphere onto a dashed pointer.",
      completeBtn: "RESTORE CARTRIDGE 2",
      layers: {
        inner: {
          crust: {
            label: "CRUST",
            title: "CRUST · OUTER SHELL",
            desc: "Thin solid rock holding continents and ocean floors.",
          },
          mantle: {
            label: "MANTLE",
            title: "MANTLE · HOT ROCK",
            desc: "Thickest layer of hot, slowly flowing rock.",
          },
          outerCore: {
            label: "OUTER CORE",
            title: "OUTER CORE · LIQUID METAL",
            desc: "Liquid iron and nickel making Earth's magnetic field.",
          },
          innerCore: {
            label: "INNER CORE",
            title: "INNER CORE · SOLID METAL",
            desc: "Solid iron and nickel sphere squeezed by extreme pressure.",
          },
        },
        outer: {
          atmosphere: {
            label: "ATMOSPHERE",
            title: "ATMOSPHERE · AIR",
            desc: "Gas layer giving oxygen and shielding from space rays.",
          },
          biosphere: {
            label: "BIOSPHERE",
            title: "BIOSPHERE · LIFE",
            desc: "All living things: plants, animals, and people.",
          },
          hydrosphere: {
            label: "HYDROSPHERE",
            title: "HYDROSPHERE · WATER",
            desc: "Oceans, rivers, lakes, glaciers, and clouds.",
          },
          lithosphere: {
            label: "LITHOSPHERE",
            title: "LITHOSPHERE · ROCK & LAND",
            desc: "Mountains, valleys, soil, and solid rocky ground.",
          },
        },
      },
      wrongHints: {
        inner: {
          crust: {
            title: "CHECK LAYER 1",
            desc: "Outermost thin rocky shell under land and oceans.",
          },
          mantle: {
            title: "CHECK LAYER 2",
            desc: "Thick middle layer of hot flowing rock.",
          },
          outerCore: {
            title: "CHECK LAYER 3",
            desc: "Liquid metal layer around the center.",
          },
          innerCore: {
            title: "CHECK LAYER 4",
            desc: "Solid metal ball at the very center.",
          },
        },
        outer: {
          atmosphere: {
            title: "CHECK SKY ZONE",
            desc: "Blanket of air and clouds above ground.",
          },
          lithosphere: {
            title: "CHECK ROCK ZONE",
            desc: "Mountains, soil, and solid land.",
          },
          biosphere: {
            title: "CHECK LIFE ZONE",
            desc: "Trees, animals, and living organisms.",
          },
          hydrosphere: {
            title: "CHECK WATER ZONE",
            desc: "Oceans, rivers, lakes, and glaciers.",
          },
        },
      },
    },
    pod2Extra: {
      substepA: (n) => `PART A INTERIOR ${n}/4`,
      substepB: (n) => `PART B SURFACE ${n}/4`,
      nextStageBtn: "NEXT OUTER SPHERES →",
      prevStageBtn: "← INTERIOR",
      partProg: (a, b) => `${a} / ${b}`,
      innerItems: [
        { name: "Crust", sub: "Outer Shell", fact: "Thin solid rock surface." },
        {
          name: "Mantle",
          sub: "Middle Layer",
          fact: "Thick hot flowing rock.",
        },
        {
          name: "Outer Core",
          sub: "Liquid Metal",
          fact: "Liquid iron & nickel.",
        },
        {
          name: "Inner Core",
          sub: "Solid Metal",
          fact: "Solid sphere · high pressure.",
        },
      ],
      outerItems: [
        { name: "Atmosphere", sub: "Air Layer", fact: "Oxygen & sky gases." },
        {
          name: "Biosphere",
          sub: "Life Zone",
          fact: "Plants, animals, people.",
        },
        {
          name: "Hydrosphere",
          sub: "Water Zone",
          fact: "Oceans, rivers, lakes, glaciers.",
        },
        {
          name: "Lithosphere",
          sub: "Rock & Land",
          fact: "Mountains, soil, solid ground.",
        },
      ],
    },
    pod3: {
      tag: "POD 03 CELESTIAL SIMULATOR",
      title: "EARTH ROTATION AND ORBITAL REVOLUTION",
      progress: (n) => `${n} OF 5 CHECKPOINTS TESTED`,
      orbitPosLabel: "ORBIT",
      dayCounter: (d) => `DAY ${d} OF 365`,
      rotHeading: "1 AXIAL ROTATION 24 HOURS",
      rotStartBtn: "TEST DAY AND NIGHT SPIN",
      rotPauseBtn: "PAUSE DAY AND NIGHT SPIN",
      revHeading: "2 ORBITAL REVOLUTION 365 DAYS",
      telReadyTitle: "SELECT A SEASON",
      telReadyDesc: "Tap all 4 checkpoints or drag the slider.",
      telRotReady: "Tap the spin button to watch day and night.",
      telRotActive: "Spinning on a 23.5° axis: sunlit = DAY, shade = NIGHT.",
      completeBtn: "RESTORE CARTRIDGE 3",
      seasons: {
        march: {
          btn: "MARCH EQUINOX",
          title: "MARCH EQUINOX · EQUAL DAY",
          desc: "23.5° axis leans sideways; equal day and night.",
        },
        june: {
          btn: "JUNE SOLSTICE",
          title: "JUNE SOLSTICE · NORTH SUMMER",
          desc: "North Pole tilts toward Sun; long northern days.",
        },
        september: {
          btn: "SEPTEMBER EQUINOX",
          title: "SEPTEMBER EQUINOX · EQUAL DAY",
          desc: "23.5° axis leans sideways; balanced sunlight.",
        },
        december: {
          btn: "DECEMBER SOLSTICE",
          title: "DECEMBER SOLSTICE · SOUTH SUMMER",
          desc: "South Pole tilts toward Sun; southern summer.",
        },
      },
    },
    pod3Extra: {
      step1Tab: "STEP 1 24H SPIN",
      step2Tab: "STEP 2 365D ORBIT",
      pillRotTitle: "ROTATION",
      pillRotMeta: "24h · Day & Night",
      pillRevTitle: "REVOLUTION",
      pillRevMeta: "365d · Seasons",
      rotFactHead: "23.5° Tilted Axis · 24h Spin",
      rotFactSub: "Sunlit side is day. Shaded side is night.",
      revFactHead: "365 Days = 1 Year",
      revFactSub: "Orbiting with a tilted axis brings seasons.",
      checks: {
        march: "Mar",
        june: "Jun",
        september: "Sep",
        december: "Dec",
      },
      dayLabel: "DAY",
      nightLabel: "NIGHT",
      spinBadge: "24h",
      nextStageBtn: "NEXT 365D ORBIT →",
      prevStageBtn: "← 24H SPIN",
      viewNote: "Top-down North Pole view. Sizes not to scale.",
    },
    quiz: {
      tag: "FINAL MISSION EVALUATION",
      progress: (i, t) => `QUESTION ${i} OF ${t}`,
      correctPrefix: "Correct.",
      wrongPrefix: "Not quite.",
      nextBtn: "NEXT QUESTION",
      viewResultsBtn: "VIEW RESULTS",
      failTag: "EVALUATION COMPLETE",
      failTitle: "ALMOST THERE CADET",
      failScore: (s, t) => `SCORE ${s} OF ${t}`,
      failMsg:
        "Reach 4 correct answers to earn your medal. Review your notes and try again.",
      retryBtn: "RETRY QUIZ",
      backDashBtn: "MISSION CONTROL",
      questions: [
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
            "Extreme pressure at Earth's center squeezes iron and nickel into a solid inner core.",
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
      ],
    },
    badge: {
      certTag: "OFFICIAL CERTIFICATION",
      title: "MISSION ACCOMPLISHED",
      score: (s, t) => `SCORE ${s} OF ${t}`,
      recapTag: "KEY TAKEAWAYS",
      recap1: {
        title: "01 SPHERICAL EARTH",
        desc: "Hull-first ships · Unequal shadows · Space photos",
      },
      recap2: {
        title: "02 LAYERS & SPHERES",
        desc: "Crust to solid Inner Core · Air, Life, Water, Rock",
      },
      recap3: {
        title: "03 SPIN & ORBIT",
        desc: "24h Spin = Day & Night · 365d Orbit = Seasons",
      },
      homeBtn: "BACK TO HOME",
    },
    takeawayModal: {
      tag: "CARTRIDGE RECOVERED",
      continuePod2: "GO TO POD 02 →",
      continuePod3: "GO TO POD 03 →",
      continueRestore: "RESTORE TABLET →",
      shapeTitle: "POD 01 KEY FACTS",
      shapeBullets: [
        "<strong>Hull-first ships:</strong> curved ocean hides lower hull.",
        "<strong>Unequal noon shadows:</strong> ground curves toward Sun.",
        "<strong>Space photos:</strong> confirm spherical Earth.",
      ],
      layersTitle: "POD 02 KEY FACTS",
      layersBullets: [
        "<strong>Inner (out → in):</strong> Crust · Mantle · Outer Core (liquid) · <strong>Inner Core (solid metal)</strong>.",
        "<strong>Outer:</strong> Atmosphere (air) · Biosphere (life) · <strong>Hydrosphere (all water)</strong> · Lithosphere (rock).",
      ],
      orbitTitle: "POD 03 KEY FACTS",
      orbitBullets: [
        "<strong>Rotation · 24h (1 day):</strong> spin on 23.5° tilted axis → Day &amp; Night.",
        "<strong>Revolution · 365d (1 year):</strong> orbit around Sun → Seasons.",
      ],
    },
    studyCards: {
      shape: {
        title: "01 SPHERICAL EARTH",
        items: [
          {
            term: "Ships at Sea",
            sub: "Hull First",
            fact: "Curved ocean hides bottom hull before sail.",
          },
          {
            term: "Stick Shadows",
            sub: "Unequal Length",
            fact: "Different noon shadows on curved ground.",
          },
          {
            term: "Satellite View",
            sub: "Direct Photo",
            fact: "Space photos show a round sphere.",
          },
          {
            term: "Flat Disc Test",
            sub: "Disproven",
            fact: "Ships would shrink all at once on flat water.",
          },
        ],
      },
      layers: {
        title: "02 LAYERS & SPHERES",
        items: [
          {
            term: "Crust",
            sub: "Outer Shell",
            fact: "Thin rocky ground & ocean floor.",
          },
          {
            term: "Mantle",
            sub: "Hot Rock",
            fact: "Thickest slowly flowing layer.",
          },
          {
            term: "Outer Core",
            sub: "Liquid Metal",
            fact: "Liquid iron & nickel · magnetic field.",
          },
          {
            term: "Inner Core",
            sub: "Solid Metal",
            fact: "Solid iron & nickel · extreme pressure.",
          },
          {
            term: "Atmosphere",
            sub: "Air Blanket",
            fact: "Oxygen & shield from space rays.",
          },
          {
            term: "Biosphere",
            sub: "Life Zone",
            fact: "Forests, animals, people.",
          },
          {
            term: "Hydrosphere",
            sub: "All Water",
            fact: "Oceans, rivers, lakes, glaciers.",
          },
          {
            term: "Lithosphere",
            sub: "Rock & Land",
            fact: "Mountains, soil, solid crust.",
          },
        ],
      },
      orbit: {
        title: "03 ROTATION & ORBIT",
        items: [
          {
            term: "Rotation",
            sub: "24 Hours = 1 Day",
            fact: "Spin on tilted axis → Day & Night.",
          },
          {
            term: "Axial Tilt",
            sub: "23.5° Tilt",
            fact: "Sideways on equinoxes; leans on solstices.",
          },
          {
            term: "Revolution",
            sub: "365 Days = 1 Year",
            fact: "Full loop around Sun → Seasons.",
          },
          {
            term: "Night Shadow",
            sub: "Away from Sun",
            fact: "Lit side faces Sun; shade faces space.",
          },
        ],
      },
    },
    notesModal: {
      tag: "FIELD NOTES",
      title: "QUICK STUDY CARDS",
      tab1: "01 SHAPE",
      tab2: "02 LAYERS",
      tab3: "03 ORBIT",
      closeBtn: "BACK TO MISSION",
    },
    prequizModal: {
      tag: "READY CHECK",
      title: "QUICK REVIEW BEFORE QUIZ",
      stepOf: (i, t) => `CARD ${i} OF ${t}`,
      cancelBtn: "BACK",
      prevBtn: "← PREV",
      nextBtn: "NEXT →",
      nextOf: (next, tot) => `NEXT ${next}/${tot} →`,
      startBtn: "BEGIN QUIZ →",
    },
  },

  tr: {
    pageTitle: "Dünya Kaşifleri Mavi Gezegen Görevi",
    portrait: {
      tag: "EKRAN YÖNÜ",
      title: "YATAY MODA ÇEVİR",
      desc: "Astro-Tablet simülasyonunu başlatmak için cihazını yan çevirerek yatay moda getir.",
    },
    nav: {
      missionControl: "GÖREV MERKEZİ",
      astroTablet: "ASTRO-TABLET",
      cartridgeCount: (n) => `${n} / 3 KARTUŞ`,
      notesBtn: "NOTLAR",
      cosmoBtn: "KOZMO",
      settingsBtn: "AYARLAR",
    },
    fullscreen: {
      enter: "TAM EKRAN",
      exit: "TAM EKRANDAN ÇIK",
    },
    signaling: {
      stepDash: "MERKEZ",
      stepPod1: "BÖLME 1",
      stepPod2: "BÖLME 2",
      stepPod3: "BÖLME 3",
      stepRestore: "ONAR",
      stepQuiz: "SINAV",
      stepBadge: "MADALYA",
      nextBadge: "SIRADAKİ",
      nextDashPod1: "Başlamak için Bölme 01'e gir.",
      nextDashPod2: "Şimdi Bölme 02'ye gir.",
      nextDashPod3: "Şimdi Bölme 03'e gir.",
      nextDashRestore: "Astro-Tablet'i Onar düğmesine bas.",
      nextDashQuiz: "Final Sınavını Başlat düğmesine bas.",
      nextPod1Clues: (n) => `3 ipucunu aç (${n}/3).`,
      nextPod1Model: "Aşağıdan Dünya modelini seç.",
      nextPod2Inner: (n) => `4 iç katmanı eşleştir (${n}/4).`,
      nextPod2NextStage: "Dış Küreler düğmesine bas.",
      nextPod2Outer: (n) => `4 dış küreyi eşleştir (${n}/4).`,
      nextPod2Done: "İkinci Kartuşu Onar düğmesine bas.",
      nextPod3Spin: "Gece Gündüz Dönüşünü Test Et.",
      nextPod3NextStage: "365g Yörünge düğmesine bas.",
      nextPod3Seasons: (n) => `4 mevsimi ziyaret et (${n}/4).`,
      nextPod3Done: "Üçüncü Kartuşu Onar düğmesine bas.",
      nextQuiz: "5 soruyu yanıtla (madalya: 4/5).",
    },
    cosmo: {
      speaker: "KOMUTAN KOZMO",
      tagBriefing: "GÖREV BİLGİSİ",
      tagSuccess: "KARTUŞ GÜNCELLENDİ",
      tagHelp: "KOMUTAN İPUCU",
      listening: "KONUŞUYOR",
      replay: "SESİ TEKRARLA",
      replayShort: "TEKRARLA",
      ccBtn: "CC",
      gotIt: "ANLADIM",
    },
    cosmoCues: {
      start: "Görevi Başlat düğmesine bas",
      intro1: "Yörünge Lab & Astro-Tablet",
      intro2: "Fırtına: 3 Kartuş Fırladı!",
      intro3: "3 Bölmeyi Bitir → Tableti Onar",
      dashStart: "Bölme 01 ile başla",
      pod1Intro: "1. 3 ipucunu aç → 2. Model seç",
      pod1Clues: "İpuçları hazır → Model seç",
      pod1Win: "Kartuş 1 takıldı · Bölme 02 açık",
      pod2Intro: "Bölüm A: İç → Bölüm B: Dış",
      pod2Ready: "8/8 tamam → İkinci Kartuşu Onar",
      pod2Win: "Kartuş 2 takıldı · Bölme 03 açık",
      pod3Intro: "Gölge her zaman Güneş'in tersindedir",
      pod3Win: "3/3 hazır → Tableti Onar",
      restored: "Tablet %100 açık → Sınavı Başlat",
      quizPass: "Madalya kazanıldı · Görev bitti!",
      quizFail: "4/5 gerekli · Notlara bak & dene",
    },
    cosmoLines: {
      start:
        "Hoş geldin, Küçük Kaşif! Dünya keşfimize başlamak için Görevi Başlat düğmesine bas.",
      intro1:
        "Yörünge Bilim Laboratuvarına hoş geldin. Astro-Tablet'imiz tüm Dünya sensörlerini çalışır durumda tutar.",
      intro2:
        "Dikkat et! Kozmik bir fırtına istasyona çarptı ve Astro-Tablet'ten üç veri kartuşunu yerinden fırlattı!",
      intro3:
        "Küçük Kaşif, kartuşları kurtarmak ve Astro-Tablet'i onarmak için üç bilim bölmesini sırayla tamamla.",
      dashStart:
        "Aşağıdaki Bölme 1 ile başla. Tamamladığın her bölme bir sonrakinin kilidini açar.",
      pod1Intro:
        "Dünya modeli seçicisini açmak için önce üç ipucu kartının tamamını incele.",
      pod1Clues:
        "Üç ipucu da açıldı! Şimdi aşağıdan kanıtlanan Dünya modelini seç.",
      pod1Win: "Birinci kartuş takıldı! Bölme 2 artık görev panelinde açıldı.",
      pod2Intro:
        "Her katman etiketini Dünya şemalarındaki doğru noktaya sürükle ya da dokunarak yerleştir.",
      pod2Ready:
        "Tüm katmanlar ve küreler eşleştirildi! Aşağıdaki İkinci Kartuşu Onar düğmesine bas.",
      pod2Win: "İkinci kartuş takıldı! Bölme 3 artık görev panelinde açıldı.",
      pod3Intro:
        "Dünya'nın karanlık gölgesinin her zaman Güneş'in tam tersi yönüne baktığına dikkat et.",
      pod3Win:
        "Üç kartuş da takıldı! Yuvaların altındaki Astro-Tablet'i Onar düğmesine bas.",
      restored:
        "Astro-Tablet yüzde yüz onarıldı! Madalyanı kazanmak için Final Sınavını Başlat düğmesine tıkla.",
      quizPass:
        "Görev başarıyla tamamlandı, Küçük Kaşif! İşte madalyan ve keşfettiğin tüm bilgiler.",
      quizFail:
        "Az kaldı, Küçük Kaşif! Notlarını gözden geçir ve sınavı bir kez daha dene.",
    },
    settings: {
      tag: "SES VE ERİŞİLEBİLİRLİK",
      title: "GÖREV AYARLARI",
      bgmLabel: "ARKA PLAN MÜZİĞİ",
      bgmHint: "Ortam uzay müziğini çal",
      soundLabel: "SES VE KONUŞMA",
      soundHint: "Kozmo anlatımı ve ses efektleri",
      captionsLabel: "ALTYAZI",
      captionsHint: "Kozmo konuşurken tam metni göster",
      textSizeLabel: "YAZI BOYUTU",
      textSizeHint: "Etiketleri ve sınav seçeneklerini büyüt",
      motionLabel: "HAREKETİ AZALT",
      motionHint: "Yüzme ve titreme efektlerini durdur",
      on: "AÇIK",
      off: "KAPALI",
      standard: "NORMAL",
      large: "BÜYÜK",
      done: "TAMAM",
    },
    start: {
      eyebrow: "5. SINIF UZAY BİLİMLERİ KEŞFİ",
      title: "DÜNYA KAŞİFLERİ",
      subtitle: "MAVİ GEZEGEN GÖREVİ",
      desc: "Komutan Kozmo ile Dünya'nın şeklini, katmanlarını ve yörüngesini keşfet.",
      chip1: "01 DÜNYA ŞEKLİ",
      chip2: "02 İÇ KATMANLAR",
      chip3: "03 GÜNEŞ YÖRÜNGESİ",
      cta: "GÖREVİ BAŞLAT",
    },
    intro: {
      stepOf: (cur, tot) => `ADIM ${cur} / ${tot}`,
      skip: "GİRİŞİ ATLA",
      next: "İLERİ",
      enterDash: "GÖREV MERKEZİNE GİR",
    },
    dash: {
      diagTag: "SİSTEM KONTROLÜ",
      diagTitle: "ASTRO-TABLET ANA EKRANI",
      integrityCritical: "KRİTİK HASAR",
      integrityPercent: (p) => `%${p} ONARILDI`,
      integrityReady: "ONARIMA HAZIR",
      integrityRestored: "%100 ONARILDI",
      slot1: "YUVA 1 ŞEKİL",
      slot2: "YUVA 2 KATMAN",
      slot3: "YUVA 3 YÖRÜNGE",
      restoreBtn: "ASTRO-TABLET'İ ONAR",
      openQuizBtn: "FİNAL SINAVINI BAŞLAT",
      podsTag: "SIRALI KEŞİF BÖLMELERİ",
      podsTitle: "HER BÖLMEYİ SIRAYLA TAMAMLA",
      ready: "HAZIR",
      unlocked: "AÇIK",
      locked: "KİLİTLİ",
      restored: "TAMAM",
      enterPod: (n) =>
        n === 1
          ? "BÖLME 01'E GİR"
          : n === 2
            ? "BÖLME 02'YE GİR"
            : "BÖLME 03'E GİR",
      reviewPod: (n) =>
        n === 1
          ? "BÖLME 01'İ İNCELE"
          : n === 2
            ? "BÖLME 02'Yİ İNCELE"
            : "BÖLME 03'Ü İNCELE",
      completeFirst: (n) =>
        n === 1
          ? "ÖNCE BÖLME 01'İ BİTİR"
          : n === 2
            ? "ÖNCE BÖLME 02'Yİ BİTİR"
            : "ÖNCE BÖLME 03'Ü BİTİR",
      pod1: {
        num: "BÖLME 01",
        title: "DÜNYA'NIN GERÇEK ŞEKLİ",
        desc: "3 ipucunu aç ve Dünya'nın şeklini kanıtla.",
      },
      pod2: {
        num: "BÖLME 02",
        title: "DÜNYA'NIN KATMANLARI",
        desc: "4 iç katmanı ve 4 dış küreyi eşleştir.",
      },
      pod3: {
        num: "BÖLME 03",
        title: "GÜNEŞ, DÜNYA VE YÖRÜNGE",
        desc: "24s dönüş ve 365g mevsim yörüngesini dene.",
      },
    },
    pod1: {
      tag: "BÖLME 01 ARAŞTIRMASI",
      title: "DÜNYA'NIN KÜRESEL OLDUĞUNUN KANITLARI",
      counter: (n) => `${n} / 3 İPUCU AÇILDI`,
      badgeUnopened: "KİLİTLİ",
      badgeOpened: "AÇILDI",
      btnOpened: "AÇILDI",
      clues: {
        ship: {
          title: "İPUCU 1 DENİZDEKİ GEMİLER",
          locked: "Uzaklaşan gemileri incelemek için dokun.",
          openBtn: "İPUCU 1 AÇ",
          keyword: "ÖNCE GÖVDE",
          detail: "Kıvrımlı denizde yelken kalır, önce alt gövde kaybolur.",
        },
        shadow: {
          title: "İPUCU 2 ÇUBUK GÖLGELERİ",
          locked: "Öğle gölgelerini görmek için dokun.",
          openBtn: "İPUCU 2 AÇ",
          keyword: "FARKLI GÖLGE",
          detail: "Aynı çubuklar eğimli yüzeyde farklı boyda gölge verir.",
        },
        satellite: {
          title: "İPUCU 3 UYDU GÖRÜNTÜSÜ",
          locked: "Uzay fotoğrafları için dokun.",
          openBtn: "İPUCU 3 AÇ",
          keyword: "KÜRE FOTOĞRAFI",
          detail: "Uzay fotoğrafları Dünya'yı yuvarlak küre gösterir.",
        },
      },
      modelTag: "BÖLME 01 SONUCU",
      modelTitle: "KANITLANAN DÜNYA MODELİNİ SEÇ",
      modelPrompt: "3 ipucuna uyan Dünya modelini seç.",
      flatLabel: "DÜZ DİSK MODELİ",
      sphereLabel: "KÜRE MODELİ",
      flatWrong: "Düz denizde gemi önce gövdesiyle değil bütünüyle küçülürdü.",
      sphereCorrect: "Doğru! 3 ipucu da Dünya'nın küre olduğunu kanıtlar.",
    },
    pod1Extra: {
      step1: "ADIM 1 3 İPUCU AÇ",
      step2: "ADIM 2 MODEL SEÇ",
    },
    pod2: {
      tag: "BÖLME 02 ETKİLEŞİMLİ EŞLEŞTİRME",
      title: "KATMANLARI SÜRÜKLE VEYA DOKUNARAK YERLEŞTİR",
      progress: (n) => `${n} / 8 BÖLGE EŞLEŞTİ`,
      partA: "BÖLÜM A İÇ KATMANLAR",
      partB: "BÖLÜM B DIŞ KÜRELER",
      defaultTargets: {
        crust: "KATMAN 1",
        mantle: "KATMAN 2",
        outerCore: "KATMAN 3",
        innerCore: "KATMAN 4",
        atmosphere: "HAVA ALANI",
        lithosphere: "KAYA ALANI",
        biosphere: "YAŞAM ALANI",
        hydrosphere: "SU ALANI",
      },
      innerReadyTitle: "İÇ KATMANLAR HAZIR",
      innerReadyDesc: "Bir etiketi kesikli ok kutusuna sürükle ya da dokun.",
      outerReadyTitle: "DIŞ KÜRELER HAZIR",
      outerReadyDesc: "Bir küre etiketini kesikli ok kutusuna yerleştir.",
      completeBtn: "İKİNCİ KARTUŞU ONAR",
      layers: {
        inner: {
          crust: {
            label: "YER KABUĞU",
            title: "YER KABUĞU · DIŞ KABUK",
            desc: "Kıtaların ve okyanus tabanlarının ince kaya katmanı.",
          },
          mantle: {
            label: "MANTO",
            title: "MANTO · SICAK KAYA",
            desc: "Sıcak ve yavaşça akan en kalın kaya katmanı.",
          },
          outerCore: {
            label: "DIŞ ÇEKİRDEK",
            title: "DIŞ ÇEKİRDEK · SIVI METAL",
            desc: "Manyetik alanı oluşturan sıvı demir ve nikel.",
          },
          innerCore: {
            label: "İÇ ÇEKİRDEK",
            title: "İÇ ÇEKİRDEK · KATI METAL",
            desc: "Yüksek basınçla katı kalan merkez demir ve nikel küre.",
          },
        },
        outer: {
          atmosphere: {
            label: "ATMOSFER",
            title: "ATMOSFER · HAVA KÜRE",
            desc: "Oksijen sağlayan ve ışınlardan koruyan gaz tabakası.",
          },
          biosphere: {
            label: "BİYOSFER",
            title: "BİYOSFER · CANLILAR KÜRESİ",
            desc: "Bitkiler, hayvanlar ve insanlar dahil tüm canlılar.",
          },
          hydrosphere: {
            label: "HİDROSFER",
            title: "HİDROSFER · SU KÜRE",
            desc: "Okyanuslar, nehirler, göller ve buzullar.",
          },
          lithosphere: {
            label: "LİTOSFER",
            title: "LİTOSFER · TAŞ KÜRE",
            desc: "Dağlar, vadiler, toprak ve sert kaya tabakası.",
          },
        },
      },
      wrongHints: {
        inner: {
          crust: {
            title: "KATMAN 1 KONTROL",
            desc: "Kara ve deniz altındaki en dış ince kaya.",
          },
          mantle: {
            title: "KATMAN 2 KONTROL",
            desc: "Orta kısımdaki kalın ve sıcak akışkan kaya.",
          },
          outerCore: {
            title: "KATMAN 3 KONTROL",
            desc: "Merkezi saran sıvı metal tabaka.",
          },
          innerCore: {
            title: "KATMAN 4 KONTROL",
            desc: "Tam merkezdeki katı metal küre.",
          },
        },
        outer: {
          atmosphere: {
            title: "HAVA ALANI KONTROL",
            desc: "Gökyüzündeki gaz ve bulutlar (Hava Küre).",
          },
          lithosphere: {
            title: "KAYA ALANI KONTROL",
            desc: "Dağlar, toprak ve kara (Taş Küre).",
          },
          biosphere: {
            title: "YAŞAM ALANI KONTROL",
            desc: "Ağaçlar, hayvanlar ve canlılar (Canlılar Küresi).",
          },
          hydrosphere: {
            title: "SU ALANI KONTROL",
            desc: "Okyanuslar, nehirler ve buzullar (Su Küre).",
          },
        },
      },
    },
    pod2Extra: {
      substepA: (n) => `BÖLÜM A İÇ ${n}/4`,
      substepB: (n) => `BÖLÜM B DIŞ ${n}/4`,
      nextStageBtn: "DIŞ KÜRELERE GEÇ →",
      prevStageBtn: "← İÇ KATMAN",
      partProg: (a, b) => `${a} / ${b}`,
      innerItems: [
        {
          name: "Yer Kabuğu",
          sub: "En Dış Kabuk",
          fact: "İnce sert kaya yüzeyi.",
        },
        {
          name: "Manto",
          sub: "Orta Katman",
          fact: "Kalın sıcak akışkan kaya.",
        },
        {
          name: "Dış Çekirdek",
          sub: "Sıvı Metal",
          fact: "Sıvı demir & nikel.",
        },
        {
          name: "İç Çekirdek",
          sub: "Katı Metal",
          fact: "Katı küre · yüksek basınç.",
        },
      ],
      outerItems: [
        {
          name: "Atmosfer",
          sub: "Hava Küre",
          fact: "Oksijen ve koruyucu gazlar.",
        },
        {
          name: "Biyosfer",
          sub: "Canlılar Küresi",
          fact: "Bitkiler, hayvanlar, insanlar.",
        },
        {
          name: "Hidrosfer",
          sub: "Su Küre",
          fact: "Okyanus, nehir, göl, buzul.",
        },
        { name: "Litosfer", sub: "Taş Küre", fact: "Dağlar, toprak, kaya." },
      ],
    },
    pod3: {
      tag: "BÖLME 03 GÖK CİSİMLERİ SİMÜLATÖRÜ",
      title: "DÜNYA'NIN DÖNME VE DOLANMA HAREKETİ",
      progress: (n) => `${n} / 5 NOKTA TEST EDİLDİ`,
      orbitPosLabel: "YÖRÜNGE",
      dayCounter: (d) => `GÜN ${d} / 365`,
      rotHeading: "1 EKSEN DÖNMESİ 24 SAAT",
      rotStartBtn: "GECE GÜNDÜZ DÖNÜŞÜNÜ TEST ET",
      rotPauseBtn: "DÖNÜŞÜ DURAKLAT",
      revHeading: "2 YÖRÜNGE DOLANMASI 365 GÜN",
      telReadyTitle: "BİR MEVSİM SEÇ",
      telReadyDesc: "4 mevsim düğmesine tıkla veya kaydırıcıyı sürükle.",
      telRotReady: "Gece ve gündüzü görmek için dönüşü başlat.",
      telRotActive: "23,5° eksende dönüyor: aydınlık = GÜNDÜZ, gölge = GECE.",
      completeBtn: "ÜÇÜNCÜ KARTUŞU ONAR",
      seasons: {
        march: {
          btn: "MART EKİNOKSU",
          title: "MART EKİNOKSU · EŞİT GÜNDÜZ",
          desc: "23,5° eksen yana eğiktir; gece ve gündüz eşittir.",
        },
        june: {
          btn: "HAZİRAN GÜNDÖNÜMÜ",
          title: "HAZİRAN GÜNDÖNÜMÜ · KUZEY YAZI",
          desc: "Kuzey Kutbu Güneş'e eğilir; uzun yaz günleri.",
        },
        september: {
          btn: "EYLÜL EKİNOKSU",
          title: "EYLÜL EKİNOKSU · EŞİT GÜNDÜZ",
          desc: "23,5° eksen yana eğiktir; dengeli güneş ışığı.",
        },
        december: {
          btn: "ARALIK GÜNDÖNÜMÜ",
          title: "ARALIK GÜNDÖNÜMÜ · GÜNEY YAZI",
          desc: "Güney Kutbu Güneş'e eğilir; güney yazı.",
        },
      },
    },
    pod3Extra: {
      step1Tab: "ADIM 1 24S DÖNME",
      step2Tab: "ADIM 2 365G YÖRÜNGE",
      pillRotTitle: "DÖNME",
      pillRotMeta: "24s · Gece & Gündüz",
      pillRevTitle: "DOLANMA",
      pillRevMeta: "365g · Mevsimler",
      rotFactHead: "23,5° Eğik Eksen · 24s Dönme",
      rotFactSub: "Güneş'e bakan gündüz, gölge taraf gecedir.",
      revFactHead: "365 Gün = 1 Yıl",
      revFactSub: "Eğik eksenle dolanma mevsimleri getirir.",
      checks: {
        march: "Mar",
        june: "Haz",
        september: "Eyl",
        december: "Ara",
      },
      dayLabel: "GÜNDÜZ",
      nightLabel: "GECE",
      spinBadge: "24s",
      nextStageBtn: "365G YÖRÜNGEYE GEÇ →",
      prevStageBtn: "← 24S DÖNME",
      viewNote: "Kuzey Kutbu üzerinden bakış. Boyutlar ölçekli değildir.",
    },
    quiz: {
      tag: "FİNAL DEĞERLENDİRMESİ",
      progress: (i, t) => `SORU ${i} / ${t}`,
      correctPrefix: "Doğru.",
      wrongPrefix: "Tam değil.",
      nextBtn: "SONRAKİ SORU",
      viewResultsBtn: "SONUÇLARI GÖR",
      failTag: "DEĞERLENDİRME TAMAMLANDI",
      failTitle: "AZ KALDI KÜÇÜK KAŞİF",
      failScore: (s, t) => `PUAN ${s} / ${t}`,
      failMsg:
        "Madalya için en az 4 doğru gerekli. Notlarını gözden geçirip tekrar dene.",
      retryBtn: "SINAVI TEKRARLA",
      backDashBtn: "GÖREV MERKEZİ",
      questions: [
        {
          question:
            "Uzaklaşan bir geminin neden önce gövdesi sonra en üst yelkeni gözden kaybolur?",
          options: [
            "Deniz suyu küresel Dünya'nın yüzeyini takip ederek kıvrıldığı için",
            "Gemiler derin sulara girdikçe küçüldüğü için",
            "Bulutlar her geminin alt kısmını örttüğü için",
            "Düz okyanuslar kıyıya yakın yerde yukarı doğru eğildiği için",
          ],
          correctIndex: 0,
          explanation:
            "Dünya bir küre olduğundan, kıvrımlı okyanus yüzeyi yüksek yelkenlerden önce alt gövdeyi gizler.",
        },
        {
          question:
            "Dünya'nın tam merkezinde yer alan katı metal iç katman hangisidir?",
          options: [
            "Kayalık yer kabuğu",
            "Sıvı dış çekirdek",
            "Katı iç çekirdek",
            "Üst atmosfer",
          ],
          correctIndex: 2,
          explanation:
            "Dünya'nın merkezindeki aşırı basınç demir ve nikeli sıkıştırarak katı bir iç çekirdek oluşturur.",
        },
        {
          question:
            "Tüm okyanusları, nehirleri, gölleri ve buzulları kapsayan dış küre hangisidir?",
          options: ["Litosfer", "Hidrosfer", "Atmosfer", "Biyosfer"],
          correctIndex: 1,
          explanation: "Hidrosfer yani su küre, Dünya'daki tüm suları kapsar.",
        },
        {
          question:
            "Dünya'da her 24 saatte bir gece ve gündüzün oluşmasının nedeni nedir?",
          options: [
            "Ay'ın her akşam güneş ışığını kapatması",
            "Dünya'nın eğik ekseni etrafında bir tur dönmesi",
            "Güneş'in günde bir kez Dünya çevresinde dolanması",
            "Dünya'nın Güneş'e yaklaşıp uzaklaşması",
          ],
          correctIndex: 1,
          explanation:
            "Dünya'nın kendi ekseni etrafındaki bir tam dönüşü 24 saat sürer ve her yüzü sırayla Güneş'e çevirir.",
        },
        {
          question:
            "Dünya'nın Güneş çevresindeki bir tam yörünge dolanımı ne kadar sürer?",
          options: ["24 saat", "30 gün", "365 gün yani bir yıl", "100 yıl"],
          correctIndex: 2,
          explanation:
            "Dünya Güneş çevresindeki bir turunu yaklaşık 365 günde tamamlar ve yıllık mevsim döngüsü oluşur.",
        },
      ],
    },
    badge: {
      certTag: "RESMİ BAŞARI BELGESİ",
      title: "GÖREV TAMAMLANDI",
      score: (s, t) => `PUAN ${s} / ${t}`,
      recapTag: "TEMEL ÖZET",
      recap1: {
        title: "01 KÜRESEL DÜNYA",
        desc: "Önce gövde · Farklı gölgeler · Uzay fotoğrafları",
      },
      recap2: {
        title: "02 KATMAN & KÜRE",
        desc: "Kabuktan katı İç Çekirdeğe · Hava, Canlı, Su, Taş",
      },
      recap3: {
        title: "03 DÖNME & YÖRÜNGE",
        desc: "24s Dönme = Gece/Gündüz · 365g Dolanma = Mevsimler",
      },
      homeBtn: "ANA SAYFAYA DÖN",
    },
    takeawayModal: {
      tag: "KARTUŞ KURTARILDI",
      continuePod2: "BÖLME 02'YE GEÇ →",
      continuePod3: "BÖLME 03'E GEÇ →",
      continueRestore: "TABLET'İ ONAR →",
      shapeTitle: "BÖLME 01 ÖZET",
      shapeBullets: [
        "<strong>Önce gövde:</strong> kıvrımlı okyanus alt kısmı gizler.",
        "<strong>Farklı öğle gölgesi:</strong> eğimli yüzeyde boy değişir.",
        "<strong>Uzay fotoğrafları:</strong> Dünya'nın küre olduğunu doğrular.",
      ],
      layersTitle: "BÖLME 02 ÖZET",
      layersBullets: [
        "<strong>İç (dış → iç):</strong> Yer Kabuğu · Manto · Dış Çekirdek (sıvı) · <strong>İç Çekirdek (katı metal)</strong>.",
        "<strong>Dış:</strong> Atmosfer (Hava) · Biyosfer (Canlı) · <strong>Hidrosfer (Su Küre)</strong> · Litosfer (Taş).",
      ],
      orbitTitle: "BÖLME 03 ÖZET",
      orbitBullets: [
        "<strong>Dönme · 24s (1 gün):</strong> 23,5° eksende dönüş → Gece &amp; Gündüz.",
        "<strong>Dolanma · 365g (1 yıl):</strong> Güneş çevresi turu → Mevsimler.",
      ],
    },
    studyCards: {
      shape: {
        title: "01 KÜRESEL DÜNYA",
        items: [
          {
            term: "Denizdeki Gemi",
            sub: "Önce Gövde",
            fact: "Kıvrımlı su alt gövdeyi önce gizler.",
          },
          {
            term: "Çubuk Gölgeleri",
            sub: "Farklı Boy",
            fact: "Eğimli yüzeyde öğle gölgesi değişir.",
          },
          {
            term: "Uydu Görüntüsü",
            sub: "Doğrudan Kanıt",
            fact: "Uzay fotoğrafları Dünya'yı küre gösterir.",
          },
          {
            term: "Düz Disk Testi",
            sub: "Çürütüldü",
            fact: "Düz denizde gemi bir anda küçülürdü.",
          },
        ],
      },
      layers: {
        title: "02 KATMAN & KÜRELER",
        items: [
          {
            term: "Yer Kabuğu",
            sub: "Dış Kabuk",
            fact: "İnce kaya ve okyanus tabanı.",
          },
          {
            term: "Manto",
            sub: "Sıcak Kaya",
            fact: "En kalın yavaşça akan katman.",
          },
          {
            term: "Dış Çekirdek",
            sub: "Sıvı Metal",
            fact: "Sıvı demir-nikel · manyetik alan.",
          },
          {
            term: "İç Çekirdek",
            sub: "Katı Metal",
            fact: "Katı demir-nikel · yüksek basınç.",
          },
          {
            term: "Atmosfer",
            sub: "Hava Küre",
            fact: "Oksijen ve koruyucu gazlar.",
          },
          {
            term: "Biyosfer",
            sub: "Canlılar Küresi",
            fact: "Ormanlar, hayvanlar, insanlar.",
          },
          {
            term: "Hidrosfer",
            sub: "Su Küre",
            fact: "Okyanus, nehir, göl, buzul.",
          },
          {
            term: "Litosfer",
            sub: "Taş Küre",
            fact: "Dağlar, toprak, kaya tabakası.",
          },
        ],
      },
      orbit: {
        title: "03 DÖNME & YÖRÜNGE",
        items: [
          {
            term: "Dönme",
            sub: "24 Saat = 1 Gün",
            fact: "Eğik eksende dönüş → Gece & Gündüz.",
          },
          {
            term: "Eksen Eğikliği",
            sub: "23,5° Eğim",
            fact: "Ekinoksta yana; gündönümünde öne eğilir.",
          },
          {
            term: "Dolanma",
            sub: "365 Gün = 1 Yıl",
            fact: "Güneş çevresi tam tur → Mevsimler.",
          },
          {
            term: "Gece Gölgesi",
            sub: "Güneş'in Tersi",
            fact: "Aydınlık Güneş'e, gölge uzaya bakar.",
          },
        ],
      },
    },
    notesModal: {
      tag: "GÖZLEM NOTLARI",
      title: "HIZLI ÇALIŞMA KARTLARI",
      tab1: "01 ŞEKİL",
      tab2: "02 KATMAN",
      tab3: "03 YÖRÜNGE",
      closeBtn: "GÖREVE DÖN",
    },
    prequizModal: {
      tag: "HAZIRLIK KONTROLÜ",
      title: "SINAV ÖNCESİ HIZLI ÖZET",
      stepOf: (i, t) => `KART ${i} / ${t}`,
      cancelBtn: "GERİ",
      prevBtn: "← ÖNCEKİ",
      nextBtn: "İLERİ →",
      nextOf: (next, tot) => `İLERİ ${next}/${tot} →`,
      startBtn: "SINAVA BAŞLA →",
    },
  },
};
