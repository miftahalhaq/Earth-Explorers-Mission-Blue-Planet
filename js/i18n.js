window.I18N = {
  en: {
    pageTitle: 'Earth Explorers Mission Blue Planet',
    portrait: {
      tag: 'DISPLAY ORIENTATION',
      title: 'ROTATE TO LANDSCAPE',
      desc: 'Please turn your device sideways into landscape mode to launch the Astro-Tablet simulation.'
    },
    nav: {
      missionControl: 'MISSION CONTROL',
      astroTablet: 'ASTRO-TABLET',
      cartridgeCount: (n) => `${n} OF 3 CARTRIDGES`,
      notesBtn: 'NOTES',
      cosmoBtn: 'COSMO',
      settingsBtn: 'SETTINGS'
    },
    fullscreen: {
      enter: 'FULLSCREEN',
      exit: 'EXIT FULLSCREEN'
    },
    signaling: {
      stepDash: 'HUB',
      stepPod1: 'POD 1',
      stepPod2: 'POD 2',
      stepPod3: 'POD 3',
      stepRestore: 'RESTORE',
      stepQuiz: 'QUIZ',
      stepBadge: 'BADGE',
      nextBadge: 'NEXT STEP',
      nextDashPod1: 'Click Enter Pod 01 to start your investigation.',
      nextDashPod2: 'Pod 01 done! Click Enter Pod 02 next.',
      nextDashPod3: 'Pod 02 done! Click Enter Pod 03 next.',
      nextDashRestore: 'All 3 cartridges collected! Click Restore Astro-Tablet.',
      nextDashQuiz: 'Tablet restored! Click Start Final Quiz.',
      nextPod1Clues: (n) => `Open all 3 clue cards (${n}/3 opened).`,
      nextPod1Model: 'Scroll down and choose the proven Earth model.',
      nextPod2Map: (n) => `Match all 8 layer labels (${n}/8 done). Use Study Guide if needed.`,
      nextPod2Done: 'All 8 matched! Click Restore Cartridge 2 below.',
      nextPod3Explore: (n) => `Complete all 5 orbit checkpoints (${n}/5 done).`,
      nextPod3Done: 'All 5 tested! Click Restore Cartridge 3.',
      nextQuiz: 'Answer all 5 questions. Score at least 4 to earn your medal.',
      nextBadgeHome: 'Mission complete! Review your summary or return home.'
    },
    cosmo: {
      speaker: 'COMMANDER COSMO',
      tagBriefing: 'MISSION BRIEFING',
      tagSuccess: 'CARTRIDGE UPDATE',
      tagHelp: 'COMMANDER TIP',
      replay: 'REPLAY VOICE',
      gotIt: 'GOT IT'
    },
    cosmoLines: {
      start: "Welcome aboard, Cadet! Press Start Mission to begin our Earth expedition.",
      intro1: "Welcome to the Orbital Science Lab. Our Astro-Tablet keeps every Earth sensor online.",
      intro2: "Watch out! A cosmic storm just struck the station and knocked three data cartridges loose from the Astro-Tablet!",
      intro3: "Cadet, complete the three science pods one by one to recover the cartridges and restore the Astro-Tablet.",
      dashStart: "Start with Pod 01 below. Each completed pod unlocks the next one.",
      pod1Intro: "Open all three clue cards first to unlock the Earth model selector.",
      pod1Clues: "All three clues are open! Now select the proven Earth model below.",
      pod1Win: "Cartridge 1 is docked! Pod 02 is now unlocked on your dashboard.",
      pod2Intro: "Drag or tap each layer label onto the matching pointer of the Earth diagrams.",
      pod2Ready: "Every layer and sphere is mapped! Press Restore Cartridge 2 below.",
      pod2Win: "Cartridge 2 is docked! Pod 03 is now unlocked on your dashboard.",
      pod3Intro: "Notice how Earth's dark shadow always points directly away from the Sun.",
      pod3Win: "All three cartridges are docked! Press Restore Astro-Tablet below the slots.",
      restored: "The Astro-Tablet is 100 percent restored! Click Start Final Quiz to earn your medal.",
      quizPass: "Mission accomplished, Cadet! Here is your medal and everything you discovered.",
      quizFail: "Almost there, Cadet! Review your notes and try the quiz one more time."
    },
    settings: {
      tag: 'AUDIO AND ACCESSIBILITY',
      title: 'MISSION SETTINGS',
      bgmLabel: 'BACKGROUND MUSIC',
      bgmHint: 'Play ambient space music during exploration',
      soundLabel: 'SOUND AND VOICE',
      soundHint: 'Enable Commander Cosmo speech and sound effects',
      textSizeLabel: 'TEXT SIZE',
      textSizeHint: 'Enlarge reading text and quiz options',
      motionLabel: 'REDUCE MOTION',
      motionHint: 'Pause floating and shaking screen animations',
      on: 'ON',
      off: 'OFF',
      standard: 'STANDARD',
      large: 'LARGE',
      done: 'DONE'
    },
    start: {
      eyebrow: 'GRADE 5 SPACE SCIENCE EXPEDITION',
      title: 'EARTH EXPLORERS',
      subtitle: 'MISSION BLUE PLANET',
      desc: "Join Commander Cosmo aboard the Orbital Science Lab to investigate Earth's shape, inner layers, and orbit around the Sun.",
      chip1: '01 EARTH SHAPE',
      chip2: '02 INNER LAYERS',
      chip3: '03 SOLAR ORBIT',
      cta: 'START MISSION'
    },
    intro: {
      stepOf: (cur, tot) => `STEP ${cur} OF ${tot}`,
      skip: 'SKIP INTRO',
      next: 'NEXT',
      enterDash: 'ENTER MISSION CONTROL'
    },
    dash: {
      diagTag: 'SYSTEM DIAGNOSTICS',
      diagTitle: 'ASTRO-TABLET CORE MONITOR',
      integrityCritical: 'CRITICAL DAMAGE',
      integrityPercent: (p) => `${p} PERCENT RESTORED`,
      integrityReady: 'READY TO RESTORE',
      integrityRestored: '100 PERCENT RESTORED',
      desc0: 'Complete Pod 01 first, then unlock Pod 02 and Pod 03 in sequence.',
      desc1: 'Slot 1 is docked. Pod 02 is now unlocked below.',
      desc2: 'Slots 1 and 2 are docked. Pod 03 is now unlocked below.',
      desc3: 'All three cartridges are in place. Press Restore Astro-Tablet below to power up the core.',
      descRestored: 'Astro-Tablet power is fully restored. Launch the Final Mission Quiz to earn your medal.',
      slot1: 'SLOT 1 SHAPE',
      slot2: 'SLOT 2 LAYERS',
      slot3: 'SLOT 3 ORBIT',
      restoreBtn: 'RESTORE ASTRO-TABLET',
      openQuizBtn: 'START FINAL QUIZ',
      podsTag: 'SEQUENTIAL EXPEDITION PODS',
      podsTitle: 'COMPLETE EACH POD ONE BY ONE',
      ready: 'READY TO LAUNCH',
      unlocked: 'UNLOCKED',
      locked: 'LOCKED POD',
      restored: 'CARTRIDGE RESTORED',
      enterPod: (n) => `ENTER POD 0${n}`,
      reviewPod: (n) => `REVIEW POD 0${n}`,
      completeFirst: (n) => `COMPLETE POD 0${n} FIRST`,
      pod1: {
        num: 'POD 01',
        title: "EARTH'S TRUE SHAPE",
        desc: 'Inspect all three scientific evidence cards to prove the true shape of our planet.'
      },
      pod2: {
        num: 'POD 02',
        title: 'LAYERS OF EARTH',
        desc: "Drag or tap each layer name onto Earth's interior cutaway and outer ecosystem spheres."
      },
      pod3: {
        num: 'POD 03',
        title: 'SUN, EARTH AND ORBIT',
        desc: "Observe Earth's 24-hour spin and yearly revolution with real-time solar shadow tracking."
      }
    },
    pod1: {
      tag: 'POD 01 INVESTIGATION',
      title: 'EVIDENCE OF A SPHERICAL EARTH',
      counter: (n) => `${n} OF 3 CLUES OPENED`,
      badgeUnopened: 'UNOPENED CLUE',
      badgeOpened: 'CLUE OPENED',
      btnOpened: 'OPENED',
      clues: {
        ship: {
          title: 'CLUE 1 SHIPS AT SEA',
          locked: 'Locked observation file. Tap below to reveal what happens when ships sail far away.',
          openBtn: 'OPEN CLUE 1',
          detail: 'As a ship sails away, its lower hull disappears first while the top sail stays visible over the curved ocean.'
        },
        shadow: {
          title: 'CLUE 2 STICK SHADOWS',
          locked: 'Locked observation file. Tap below to compare noon stick shadows across two cities.',
          openBtn: 'OPEN CLUE 2',
          detail: 'Two identical sticks placed far apart cast shadows of different lengths because Earth curves away from the Sun.'
        },
        satellite: {
          title: 'CLUE 3 SATELLITE VIEW',
          locked: 'Locked observation file. Tap below to inspect orbital photographs taken from space.',
          openBtn: 'OPEN CLUE 3',
          detail: 'Satellites and astronauts orbiting in space capture clear photographs showing Earth as a round sphere.'
        }
      },
      modelTag: 'FINAL POD 01 CONCLUSION',
      modelTitle: 'SELECT THE PROVEN EARTH MODEL',
      modelPrompt: 'All clues are open. Choose the Earth model that matches every scientific observation.',
      flatLabel: 'FLAT DISC MODEL',
      sphereLabel: 'SPHERICAL GLOBE MODEL',
      flatWrong: 'On a flat disc, ships would shrink all at once instead of vanishing hull-first over the horizon. Try the spherical model.',
      sphereCorrect: 'Confirmed. Every clue proves Earth is a round sphere.'
    },
    pod1Extra: {
      step1: 'STEP 1: OPEN 3 CLUES',
      step2: 'STEP 2: CHOOSE MODEL',
      shipShortTitle: 'CURVED HORIZON',
      shipShortDesc: 'Ships vanish hull-first because ocean water curves over a sphere.',
      shadowShortTitle: 'DIFFERENT SHADOWS',
      shadowShortDesc: 'Same sticks cast different noon shadows because the ground curves.',
      satShortTitle: 'SPACE PHOTOS',
      satShortDesc: 'Satellites directly photograph Earth as a round sphere.'
    },
    pod2: {
      tag: 'POD 02 INTERACTIVE MAPPING',
      title: 'DRAG OR TAP EARTH LAYERS',
      progress: (n) => `${n} OF 8 ZONES MATCHED`,
      partA: 'PART A INTERIOR LAYERS',
      partB: 'PART B OUTER SURFACE SPHERES',
      defaultTargets: {
        crust: 'LAYER 1',
        mantle: 'LAYER 2',
        outerCore: 'LAYER 3',
        innerCore: 'LAYER 4',
        atmosphere: 'SKY ZONE',
        lithosphere: 'ROCK ZONE',
        biosphere: 'LIFE ZONE',
        hydrosphere: 'WATER ZONE'
      },
      innerReadyTitle: 'HOW TO MAP INTERIOR LAYERS',
      innerReadyDesc: 'Drag or tap a layer label above, then place it on the matching dashed pointer.',
      outerReadyTitle: 'HOW TO MAP SURFACE SPHERES',
      outerReadyDesc: 'Drag or tap a sphere label above, then place it on the matching dashed pointer.',
      hintIncomplete: 'Match all 4 interior layers and all 4 outer spheres to unlock Cartridge 2.',
      hintComplete: 'All 8 layers matched accurately. Restore Cartridge 2 to your Astro-Tablet.',
      completeBtn: 'RESTORE CARTRIDGE 2',
      layers: {
        inner: {
          crust: {
            label: 'CRUST',
            title: 'CRUST OUTER ROCKY SHELL',
            desc: 'The thin solid outer layer where continents and ocean floors rest.'
          },
          mantle: {
            label: 'MANTLE',
            title: 'MANTLE HOT FLOWING ROCK',
            desc: 'The thickest layer of Earth made of dense, superheated rock moving slowly beneath the crust.'
          },
          outerCore: {
            label: 'OUTER CORE',
            title: 'OUTER CORE LIQUID METAL',
            desc: "A swirling ocean of liquid iron and nickel that creates Earth's protective magnetic field."
          },
          innerCore: {
            label: 'INNER CORE',
            title: 'INNER CORE SOLID METAL SPHERE',
            desc: "A scorching solid ball of iron and nickel at Earth's center kept solid by intense pressure."
          }
        },
        outer: {
          atmosphere: {
            label: 'ATMOSPHERE',
            title: 'ATMOSPHERE BLANKET OF AIR',
            desc: 'The layer of gases surrounding Earth that provides oxygen and shields us from space rays.'
          },
          biosphere: {
            label: 'BIOSPHERE',
            title: 'BIOSPHERE ZONE OF LIFE',
            desc: 'Every living organism on Earth including forests, animals, ocean creatures, and people.'
          },
          hydrosphere: {
            label: 'HYDROSPHERE',
            title: 'HYDROSPHERE ALL EARTH WATER',
            desc: 'Oceans, rivers, lakes, glaciers, and clouds covering more than seventy percent of Earth.'
          },
          lithosphere: {
            label: 'LITHOSPHERE',
            title: 'LITHOSPHERE ROCK AND LAND',
            desc: 'Mountains, valleys, soil, and the solid rocky crust forming the ground beneath our feet.'
          }
        }
      },
      wrongHints: {
        inner: {
          crust: {
            title: 'NOT QUITE CHECK LAYER 1 POINTER',
            desc: 'This pointer marks the outermost rocky surface where continents and oceans sit.'
          },
          mantle: {
            title: 'NOT QUITE CHECK LAYER 2 POINTER',
            desc: 'This pointer marks the thick middle layer of hot flowing rock beneath the crust.'
          },
          outerCore: {
            title: 'NOT QUITE CHECK LAYER 3 POINTER',
            desc: 'This pointer marks the liquid iron and nickel layer wrapping around the center.'
          },
          innerCore: {
            title: 'NOT QUITE CHECK LAYER 4 POINTER',
            desc: 'This pointer marks the solid metal ball at the very center of Earth.'
          }
        },
        outer: {
          atmosphere: {
            title: 'NOT QUITE CHECK SKY POINTER',
            desc: 'This pointer marks the blanket of air and clouds high above the ground.'
          },
          lithosphere: {
            title: 'NOT QUITE CHECK ROCK POINTER',
            desc: 'This pointer marks the rocky mountains, soil, and solid land.'
          },
          biosphere: {
            title: 'NOT QUITE CHECK LIFE POINTER',
            desc: 'This pointer marks the zone where trees, animals, and living things thrive.'
          },
          hydrosphere: {
            title: 'NOT QUITE CHECK WATER POINTER',
            desc: 'This pointer marks the oceans, rivers, and water covering Earth.'
          }
        }
      }
    },
    pod2Extra: {
      primerTitle: 'STUDY GUIDE: MEET THE 8 LAYERS AND SPHERES',
      primerHint: 'Tap to hide or show while matching',
      stepCue: 'Step 1: Drag or tap a label below → Step 2: Match a pulsing box',
      innerColTitle: 'INTERIOR LAYERS (OUTSIDE → CENTER)',
      outerColTitle: 'OUTER SPHERES (SURFACE)',
      partProg: (a, b) => `${a} / ${b}`,
      innerItems: [
        { name: 'Crust', sub: 'Outer Shell', fact: 'Thin solid rock where land and oceans sit.' },
        { name: 'Mantle', sub: 'Middle Layer', fact: 'Thickest layer of hot, slowly flowing rock.' },
        { name: 'Outer Core', sub: 'Liquid Metal', fact: 'Swirling liquid iron and nickel making magnetism.' },
        { name: 'Inner Core', sub: 'Solid Metal', fact: 'Solid iron and nickel sphere squeezed by extreme pressure.' }
      ],
      outerItems: [
        { name: 'Atmosphere', sub: 'Air Blanket', fact: 'Gases giving oxygen and blocking space rays.' },
        { name: 'Biosphere', sub: 'Zone of Life', fact: 'All living things: plants, animals, and people.' },
        { name: 'Hydrosphere', sub: 'All Water', fact: 'Oceans, rivers, lakes, glaciers, and clouds.' },
        { name: 'Lithosphere', sub: 'Rock & Land', fact: 'Mountains, soil, valleys, and solid ground.' }
      ]
    },
    pod3: {
      tag: 'POD 03 CELESTIAL SIMULATOR',
      title: 'EARTH ROTATION AND ORBITAL REVOLUTION',
      progress: (n) => `${n} OF 5 CHECKPOINTS TESTED`,
      orbitPosLabel: 'ORBIT POSITION',
      dayCounter: (d) => `DAY ${d} OF 365`,
      rotHeading: '1 AXIAL ROTATION 24 HOURS',
      rotDesc: 'The sunlit half of Earth always faces the Sun while the shadow side points away into space.',
      rotStartBtn: 'TEST DAY AND NIGHT SPIN',
      rotPauseBtn: 'PAUSE DAY AND NIGHT SPIN',
      revHeading: '2 ORBITAL REVOLUTION 365 DAYS',
      revDesc: "Visit all four seasonal positions along Earth's yearly path around the Sun.",
      telReadyTitle: 'ORBITAL TELEMETRY READY',
      telReadyDesc: "Move the orbit slider or tap each seasonal checkpoint to watch Earth's shadow follow the Sun's direction.",
      telRotTitle: '24-HOUR AXIAL ROTATION ACTIVE',
      telRotDesc: 'As Earth rotates, the side facing the central Sun experiences daytime while the shadow side points away.',
      completeBtn: 'RESTORE CARTRIDGE 3',
      seasons: {
        march: {
          btn: 'MARCH EQUINOX',
          title: 'MARCH EQUINOX EQUAL DAYLIGHT',
          desc: "Earth's 23.5° tilted axis leans sideways relative to the Sun—neither toward nor away. Both hemispheres receive nearly equal daylight and night."
        },
        june: {
          btn: 'JUNE SOLSTICE',
          title: 'JUNE SOLSTICE NORTHERN SUMMER',
          desc: 'The North Pole tilts toward the Sun, bringing long sunny summer days to the Northern Hemisphere.'
        },
        september: {
          btn: 'SEPTEMBER EQUINOX',
          title: 'SEPTEMBER EQUINOX BALANCED SUNLIGHT',
          desc: 'Earth reaches the opposite side of its path with balanced sunlight across both hemispheres.'
        },
        december: {
          btn: 'DECEMBER SOLSTICE',
          title: 'DECEMBER SOLSTICE SOUTHERN SUMMER',
          desc: 'The South Pole tilts toward the Sun, bringing warm summer days to the Southern Hemisphere.'
        }
      }
    },
    pod3Extra: {
      checkTitle: '5 CHECKPOINTS TO UNLOCK CARTRIDGE 3',
      checks: {
        rotation: '24h Spin',
        march: 'March',
        june: 'June',
        september: 'September',
        december: 'December'
      },
      dayLabel: 'DAY',
      nightLabel: 'NIGHT',
      compTitle: 'KEY DIFFERENCE: ROTATION VS REVOLUTION',
      rotCardTitle: 'ROTATION (SPINNING)',
      rotCardPeriod: '24 HOURS = 1 DAY',
      rotCardEffect: 'Causes Day and Night',
      rotCardDetail: 'Earth spins once on its 23.5° tilted axis. The side facing the Sun has day; the shaded side has night.',
      revCardTitle: 'REVOLUTION (ORBITING)',
      revCardPeriod: '365 DAYS = 1 YEAR',
      revCardEffect: 'Causes Seasons',
      revCardDetail: 'Earth travels one full loop around the Sun. Because of its 23.5° tilt, different hemispheres lean toward sunlight.',
      viewNote: 'Simulation shows a top-down view from above the North Pole. Planet sizes and distances are not to scale.'
    },
    quiz: {
      tag: 'FINAL MISSION EVALUATION',
      progress: (i, t) => `QUESTION ${i} OF ${t}`,
      correctPrefix: 'Correct.',
      wrongPrefix: 'Not quite.',
      nextBtn: 'NEXT QUESTION',
      viewResultsBtn: 'VIEW RESULTS',
      failTag: 'EVALUATION COMPLETE',
      failTitle: 'ALMOST THERE CADET',
      failScore: (s, t) => `SCORE ${s} OF ${t}`,
      failMsg: 'You need at least 4 correct answers to earn your Mission Complete Medal. Review your notes and try again.',
      retryBtn: 'RETRY QUIZ',
      backDashBtn: 'MISSION CONTROL',
      questions: [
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
          explanation: "Extreme pressure at Earth's center squeezes iron and nickel into a solid inner core."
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
      ]
    },
    badge: {
      certTag: 'OFFICIAL CERTIFICATION',
      title: 'MISSION ACCOMPLISHED',
      score: (s, t) => `SCORE ${s} OF ${t}`,
      desc: "Awarded for restoring the Astro-Tablet and mastering Earth's shape, layers, and orbit around the Sun.",
      recapTag: 'MISSION KNOWLEDGE RECAP',
      recap1: {
        title: '01 SPHERICAL EARTH',
        desc: 'Earth is a round sphere, proven by ships vanishing hull-first over the horizon, varying stick shadows, and space photos.'
      },
      recap2: {
        title: '02 EARTH LAYERS AND SPHERES',
        desc: 'Earth has four inner layers from crust to solid inner core, plus four outer spheres of air, life, water, and rock.'
      },
      recap3: {
        title: '03 ROTATION AND ORBIT',
        desc: 'Earth spins every 24 hours to create day and night, and orbits the Sun every 365 days to bring changing seasons.'
      },
      homeBtn: 'BACK TO HOME'
    },
    takeawayModal: {
      tag: 'CARTRIDGE RECOVERED',
      continuePod2: 'CONTINUE TO POD 02 →',
      continuePod3: 'CONTINUE TO POD 03 →',
      continueRestore: 'CONTINUE TO RESTORE TABLET →',
      shapeTitle: 'POD 01 KEY DISCOVERIES',
      shapeBullets: [
        'A distant ship disappears <strong>hull-first</strong> before its tall sail because the ocean curves around a <strong>spherical Earth</strong>.',
        'On a flat disc, ships would shrink all at once instead of dropping below the horizon.',
        'Varying noon stick shadows and satellite photos confirm Earth is round.'
      ],
      layersTitle: 'POD 02 KEY DISCOVERIES',
      layersBullets: [
        'From outside to center: <strong>Crust</strong> (thin rock) → <strong>Mantle</strong> (hot flowing rock) → <strong>Outer Core</strong> (liquid metal) → <strong>Inner Core</strong> (solid metal sphere under extreme pressure).',
        'Four outer spheres: <strong>Atmosphere</strong> (air), <strong>Biosphere</strong> (living things), <strong>Hydrosphere</strong> (oceans, rivers, lakes, glaciers), and <strong>Lithosphere</strong> (rock and land).'
      ],
      orbitTitle: 'POD 03 KEY DISCOVERIES',
      orbitBullets: [
        '<strong>Rotation (24 hours = 1 day):</strong> Earth spinning once on its <strong>tilted axis</strong> creates day and night.',
        '<strong>Revolution (365 days = 1 year):</strong> One full orbit around the Sun brings our yearly cycle of seasons.'
      ]
    },
    notesModal: {
      tag: 'FIELD NOTES',
      title: 'EXPEDITION STUDY GUIDE',
      closeBtn: 'BACK TO MISSION'
    },
    prequizModal: {
      tag: 'READY CHECK',
      title: 'REVIEW BEFORE THE FINAL QUIZ',
      desc: 'Scan these key facts once before answering the 5 questions.',
      cancelBtn: 'REVIEW PODS',
      startBtn: 'BEGIN QUIZ →'
    }
  },

  tr: {
    pageTitle: 'Dünya Kaşifleri Mavi Gezegen Görevi',
    portrait: {
      tag: 'EKRAN YÖNÜ',
      title: 'YATAY MODA ÇEVİR',
      desc: "Astro-Tablet simülasyonunu başlatmak için lütfen cihazını yan çevirerek yatay moda getir."
    },
    nav: {
      missionControl: 'GÖREV MERKEZİ',
      astroTablet: 'ASTRO-TABLET',
      cartridgeCount: (n) => `${n} / 3 KARTUŞ`,
      notesBtn: 'NOTLAR',
      cosmoBtn: 'KOZMO',
      settingsBtn: 'AYARLAR'
    },
    fullscreen: {
      enter: 'TAM EKRAN',
      exit: 'TAM EKRANDAN ÇIK'
    },
    signaling: {
      stepDash: 'MERKEZ',
      stepPod1: 'BÖLME 1',
      stepPod2: 'BÖLME 2',
      stepPod3: 'BÖLME 3',
      stepRestore: 'ONAR',
      stepQuiz: 'SINAV',
      stepBadge: 'MADALYA',
      nextBadge: 'SIRADAKİ',
      nextDashPod1: "Başlamak için Bölme 01'e Gir düğmesine tıkla.",
      nextDashPod2: "Bölme 01 bitti! Şimdi Bölme 02'ye Gir.",
      nextDashPod3: "Bölme 02 bitti! Şimdi Bölme 03'e Gir.",
      nextDashRestore: "3 kartuş da hazır! Astro-Tablet'i Onar düğmesine tıkla.",
      nextDashQuiz: 'Tablet onarıldı! Final Sınavını Başlat düğmesine tıkla.',
      nextPod1Clues: (n) => `3 ipucu kartını da aç (${n}/3 açıldı).`,
      nextPod1Model: 'Aşağı kaydır ve kanıtlanan Dünya modelini seç.',
      nextPod2Map: (n) => `8 etiketi eşleştir (${n}/8 tamam). Gerekirse Çalışma Rehberine bak.`,
      nextPod2Done: '8 eşleşme tamam! Aşağıdaki İkinci Kartuşu Onar düğmesine tıkla.',
      nextPod3Explore: (n) => `5 yörünge noktasını tamamla (${n}/5 tamam).`,
      nextPod3Done: '5 nokta test edildi! Üçüncü Kartuşu Onar düğmesine tıkla.',
      nextQuiz: '5 soruyu yanıtla. Madalya için en az 4 doğru gerekli.',
      nextBadgeHome: 'Görev bitti! Özeti inceleyebilir veya ana sayfaya dönebilirsin.'
    },
    cosmo: {
      speaker: 'KOMUTAN KOZMO',
      tagBriefing: 'GÖREV BİLGİSİ',
      tagSuccess: 'KARTUŞ GÜNCELLENDİ',
      tagHelp: 'KOMUTAN İPUCU',
      replay: 'SESİ TEKRARLA',
      gotIt: 'ANLADIM'
    },
    cosmoLines: {
      start: "Hoş geldin, Küçük Kaşif! Dünya keşfimize başlamak için Görevi Başlat düğmesine bas.",
      intro1: "Yörünge Bilim Laboratuvarına hoş geldin. Astro-Tablet'imiz tüm Dünya sensörlerini çalışır durumda tutar.",
      intro2: "Dikkat et! Kozmik bir fırtına istasyona çarptı ve Astro-Tablet'ten üç veri kartuşunu yerinden fırlattı!",
      intro3: "Küçük Kaşif, kartuşları kurtarmak ve Astro-Tablet'i onarmak için üç bilim bölmesini sırayla tamamla.",
      dashStart: "Aşağıdaki Bölme 1 ile başla. Tamamladığın her bölme bir sonrakinin kilidini açar.",
      pod1Intro: "Dünya modeli seçicisini açmak için önce üç ipucu kartının tamamını incele.",
      pod1Clues: "Üç ipucu da açıldı! Şimdi aşağıdan kanıtlanan Dünya modelini seç.",
      pod1Win: "Birinci kartuş takıldı! Bölme 2 artık görev panelinde açıldı.",
      pod2Intro: "Her katman etiketini Dünya şemalarındaki doğru noktaya sürükle ya da dokunarak yerleştir.",
      pod2Ready: "Tüm katmanlar ve küreler eşleştirildi! Aşağıdaki İkinci Kartuşu Onar düğmesine bas.",
      pod2Win: "İkinci kartuş takıldı! Bölme 3 artık görev panelinde açıldı.",
      pod3Intro: "Dünya'nın karanlık gölgesinin her zaman Güneş'in tam tersi yönüne baktığına dikkat et.",
      pod3Win: "Üç kartuş da takıldı! Yuvaların altındaki Astro-Tablet'i Onar düğmesine bas.",
      restored: "Astro-Tablet yüzde yüz onarıldı! Madalyanı kazanmak için Final Sınavını Başlat düğmesine tıkla.",
      quizPass: "Görev başarıyla tamamlandı, Küçük Kaşif! İşte madalyan ve keşfettiğin tüm bilgiler.",
      quizFail: "Az kaldı, Küçük Kaşif! Notlarını gözden geçir ve sınavı bir kez daha dene."
    },
    settings: {
      tag: 'SES VE ERİŞİLEBİLİRLİK',
      title: 'GÖREV AYARLARI',
      bgmLabel: 'ARKA PLAN MÜZİĞİ',
      bgmHint: 'Keşif sırasında uzay müziğini çal',
      soundLabel: 'SES VE KONUŞMA',
      soundHint: 'Komutan Kozmo sesini ve efektleri aç',
      textSizeLabel: 'YAZI BOYUTU',
      textSizeHint: 'Okuma metinlerini ve sınav seçeneklerini büyüt',
      motionLabel: 'HAREKETİ AZALT',
      motionHint: 'Yüzme ve titreme animasyonlarını durdur',
      on: 'AÇIK',
      off: 'KAPALI',
      standard: 'NORMAL',
      large: 'BÜYÜK',
      done: 'TAMAM'
    },
    start: {
      eyebrow: '5. SINIF UZAY BİLİMLERİ KEŞFİ',
      title: 'DÜNYA KAŞİFLERİ',
      subtitle: 'MAVİ GEZEGEN GÖREVİ',
      desc: "Dünya'nın şeklini, iç katmanlarını ve Güneş etrafındaki hareketini araştırmak için Komutan Kozmo'ya katıl.",
      chip1: '01 DÜNYA ŞEKLİ',
      chip2: '02 İÇ KATMANLAR',
      chip3: '03 GÜNEŞ YÖRÜNGESİ',
      cta: 'GÖREVİ BAŞLAT'
    },
    intro: {
      stepOf: (cur, tot) => `ADIM ${cur} / ${tot}`,
      skip: 'GİRİŞİ ATLA',
      next: 'İLERİ',
      enterDash: 'GÖREV MERKEZİNE GİR'
    },
    dash: {
      diagTag: 'SİSTEM KONTROLÜ',
      diagTitle: 'ASTRO-TABLET ANA EKRANI',
      integrityCritical: 'KRİTİK HASAR',
      integrityPercent: (p) => `YÜZDE ${p} ONARILDI`,
      integrityReady: 'ONARIMA HAZIR',
      integrityRestored: 'YÜZDE 100 ONARILDI',
      desc0: 'Önce Bölme 1 ile başla, ardından Bölme 2 ve Bölme 3 sırasıyla açılacak.',
      desc1: 'Yuva 1 takıldı. Bölme 2 artık aşağıda açıldı.',
      desc2: 'Yuva 1 ve 2 takıldı. Bölme 3 artık aşağıda açıldı.',
      desc3: "Üç kartuş da yerine takıldı. Sistemi başlatmak için Astro-Tablet'i Onar düğmesine bas.",
      descRestored: 'Astro-Tablet tamamen onarıldı. Madalyanı kazanmak için Final Sınavını Başlat.',
      slot1: 'YUVA 1 ŞEKİL',
      slot2: 'YUVA 2 KATMAN',
      slot3: 'YUVA 3 YÖRÜNGE',
      restoreBtn: "ASTRO-TABLET'İ ONAR",
      openQuizBtn: 'FİNAL SINAVINI BAŞLAT',
      podsTag: 'SIRALI KEŞİF BÖLMELERİ',
      podsTitle: 'HER BÖLMEYİ SIRAYLA TAMAMLA',
      ready: 'BAŞLAMAYA HAZIR',
      unlocked: 'KİLİDİ AÇIK',
      locked: 'KİLİTLİ BÖLME',
      restored: 'KARTUŞ TAKILDI',
      enterPod: (n) => `BÖLME 0${n}'E GİR`,
      reviewPod: (n) => `BÖLME 0${n}'İ İNCELE`,
      completeFirst: (n) => `ÖNCE BÖLME 0${n}'İ BİTİR`,
      pod1: {
        num: 'BÖLME 01',
        title: "DÜNYA'NIN GERÇEK ŞEKLİ",
        desc: 'Gezegenimizin gerçek şeklini kanıtlamak için üç bilimsel ipucu kartını incele.'
      },
      pod2: {
        num: 'BÖLME 02',
        title: "DÜNYA'NIN KATMANLARI",
        desc: "Katman adlarını Dünya'nın iç kesitine ve dış kürelerine sürükle ya da dokunarak yerleştir."
      },
      pod3: {
        num: 'BÖLME 03',
        title: 'GÜNEŞ, DÜNYA VE YÖRÜNGE',
        desc: "Gölge takibiyle Dünya'nın 24 saatlik dönüşünü ve yıllık dolanma hareketini gözlemle."
      }
    },
    pod1: {
      tag: 'BÖLME 01 ARAŞTIRMASI',
      title: "DÜNYA'NIN KÜRESEL OLDUĞUNUN KANITLARI",
      counter: (n) => `${n} / 3 İPUCU AÇILDI`,
      badgeUnopened: 'KAPALI İPUCU',
      badgeOpened: 'İPUCU AÇILDI',
      btnOpened: 'AÇILDI',
      clues: {
        ship: {
          title: 'İPUCU 1 DENİZDEKİ GEMİLER',
          locked: 'Kilitli gözlem dosyası. Uzaklaşan gemilere ne olduğunu görmek için aşağıya dokun.',
          openBtn: 'İPUCU 1 AÇ',
          detail: 'Bir gemi uzaklaştıkça kıvrımlı deniz yüzeyi yüzünden önce gövdesi kaybolur, yelkeni ise en son görünür.'
        },
        shadow: {
          title: 'İPUCU 2 ÇUBUK GÖLGELERİ',
          locked: 'Kilitli gözlem dosyası. İki farklı şehirdeki öğle gölgelerini karşılaştırmak için dokun.',
          openBtn: 'İPUCU 2 AÇ',
          detail: "Birbirinden uzak iki özdeş çubuk, Dünya Güneş'e karşı eğimli olduğu için farklı uzunluklarda gölge oluşturur."
        },
        satellite: {
          title: 'İPUCU 3 UYDU GÖRÜNTÜSÜ',
          locked: 'Kilitli gözlem dosyası. Uzaydan çekilen yörünge fotoğraflarını incelemek için dokun.',
          openBtn: 'İPUCU 3 AÇ',
          detail: "Uydular ve astronotlar, Dünya'nın yuvarlak bir küre olduğunu gösteren net fotoğraflar çeker."
        }
      },
      modelTag: 'BÖLME 01 SONUCU',
      modelTitle: 'KANITLANAN DÜNYA MODELİNİ SEÇ',
      modelPrompt: 'Tüm ipuçları açıldı. Her bilimsel gözlemle uyuşan Dünya modelini seç.',
      flatLabel: 'DÜZ DİSK MODELİ',
      sphereLabel: 'KÜRE MODELİ',
      flatWrong: 'Düz bir diskte gemiler önce gövdesiyle kaybolmak yerine bir bütün olarak küçülürdü. Küre modelini dene.',
      sphereCorrect: "Doğrulandı. Tüm ipuçları Dünya'nın yuvarlak bir küre olduğunu kanıtlıyor."
    },
    pod1Extra: {
      step1: 'ADIM 1: 3 İPUCUNU AÇ',
      step2: 'ADIM 2: MODELİ SEÇ',
      shipShortTitle: 'KIVRIMLI UFUK',
      shipShortDesc: 'Deniz yüzeyi küresel olduğu için gemilerin önce gövdesi kaybolur.',
      shadowShortTitle: 'FARKLI GÖLGELER',
      shadowShortDesc: 'Aynı çubuklar eğimli yüzey nedeniyle farklı öğle gölgesi verir.',
      satShortTitle: 'UZAY FOTOĞRAFLARI',
      satShortDesc: "Uydular Dünya'nın yuvarlak bir küre olduğunu fotoğraflar."
    },
    pod2: {
      tag: 'BÖLME 02 ETKİLEŞİMLİ EŞLEŞTİRME',
      title: 'KATMANLARI SÜRÜKLE VEYA DOKUNARAK YERLEŞTİR',
      progress: (n) => `${n} / 8 BÖLGE EŞLEŞTİ`,
      partA: 'BÖLÜM A İÇ KATMANLAR',
      partB: 'BÖLÜM B DIŞ KÜRELER',
      defaultTargets: {
        crust: 'KATMAN 1',
        mantle: 'KATMAN 2',
        outerCore: 'KATMAN 3',
        innerCore: 'KATMAN 4',
        atmosphere: 'HAVA ALANI',
        lithosphere: 'KAYA ALANI',
        biosphere: 'YAŞAM ALANI',
        hydrosphere: 'SU ALANI'
      },
      innerReadyTitle: 'İÇ KATMANLAR NASIL EŞLEŞTİRİLİR',
      innerReadyDesc: 'Yukarıdaki katman etiketini sürükle ya da ona dokun, ardından doğru kesikli ok kutusuna yerleştir.',
      outerReadyTitle: 'DIŞ KÜRELER NASIL EŞLEŞTİRİLİR',
      outerReadyDesc: 'Yukarıdaki küre etiketini sürükle ya da ona dokun, ardından doğru kesikli ok kutusuna yerleştir.',
      hintIncomplete: 'İkinci kartuşun kilidini açmak için 4 iç katmanı ve 4 dış küreyi eşleştir.',
      hintComplete: "8 bölge de doğru eşleştirildi. İkinci kartuşu Astro-Tablet'e tak.",
      completeBtn: 'İKİNCİ KARTUŞU ONAR',
      layers: {
        inner: {
          crust: {
            label: 'YER KABUĞU',
            title: 'YER KABUĞU DIŞ KAYA TABAKASI',
            desc: 'Kıtaların ve okyanus tabanlarının üzerinde yer aldığı ince ve katı dış katmandır.'
          },
          mantle: {
            label: 'MANTO',
            title: 'MANTO SICAK AKIŞKAN KAYA',
            desc: 'Yer kabuğunun altında yavaşça hareket eden yoğun ve çok sıcak kayalardan oluşan en kalın katmandır.'
          },
          outerCore: {
            label: 'DIŞ ÇEKİRDEK',
            title: 'DIŞ ÇEKİRDEK SIVI METAL',
            desc: "Dünya'nın koruyucu manyetik alanını oluşturan sıvı demir ve nikel tabakasıdır."
          },
          innerCore: {
            label: 'İÇ ÇEKİRDEK',
            title: 'İÇ ÇEKİRDEK KATI METAL KÜRE',
            desc: "Dünya'nın tam merkezinde yüksek basınç nedeniyle katı kalan çok sıcak demir ve nikel topudur."
          }
        },
        outer: {
          atmosphere: {
            label: 'ATMOSFER',
            title: 'ATMOSFER HAVA TABAKASI',
            desc: "Dünya'yı saran, oksijen sağlayan ve bizi zararlı uzay ışınlarından koruyan gaz katmanıdır."
          },
          biosphere: {
            label: 'BİYOSFER',
            title: 'BİYOSFER YAŞAM ALANI',
            desc: "Ormanlar, hayvanlar, deniz canlıları ve insanlar dahil Dünya'daki tüm canlı varlıklardır."
          },
          hydrosphere: {
            label: 'HİDROSFER',
            title: 'HİDROSFER SU KÜRE',
            desc: "Dünya yüzeyinin yüzde yetmişinden fazlasını kaplayan okyanuslar, nehirler, göller ve buzullardır."
          },
          lithosphere: {
            label: 'LİTOSFER',
            title: 'LİTOSFER TAŞ KÜRE',
            desc: 'Dağları, vadileri, toprağı ve ayağımızın altındaki sert kaya tabakasını oluşturan alandır.'
          }
        }
      },
      wrongHints: {
        inner: {
          crust: {
            title: 'TEKRAR DENE KATMAN 1 İŞARETÇİSİ',
            desc: 'Bu ok kıtaların ve okyanusların bulunduğu en dıştaki sert kaya yüzeyini gösterir.'
          },
          mantle: {
            title: 'TEKRAR DENE KATMAN 2 İŞARETÇİSİ',
            desc: 'Bu ok yer kabuğunun altındaki kalın ve sıcak akışkan kaya katmanını gösterir.'
          },
          outerCore: {
            title: 'TEKRAR DENE KATMAN 3 İŞARETÇİSİ',
            desc: 'Bu ok merkezi çevreleyen sıvı demir ve nikel katmanını gösterir.'
          },
          innerCore: {
            title: 'TEKRAR DENE KATMAN 4 İŞARETÇİSİ',
            desc: "Bu ok Dünya'nın tam merkezindeki katı metal küreyi gösterir."
          }
        },
        outer: {
          atmosphere: {
            title: 'TEKRAR DENE HAVA İŞARETÇİSİ',
            desc: 'Bu ok yerden yüksekteki bulutları ve hava tabakasını (Hava Küre) gösterir.'
          },
          lithosphere: {
            title: 'TEKRAR DENE KAYA İŞARETÇİSİ',
            desc: 'Bu ok kayalık dağları, toprağı ve katı kara parçasını (Taş Küre) gösterir.'
          },
          biosphere: {
            title: 'TEKRAR DENE YAŞAM İŞARETÇİSİ',
            desc: 'Bu ok ağaçların, hayvanların ve tüm canlıların yaşadığı alanı (Canlılar Küresi) gösterir.'
          },
          hydrosphere: {
            title: 'TEKRAR DENE SU İŞARETÇİSİ',
            desc: "Bu ok okyanusları, nehirleri ve Dünya'daki tüm suları (Su Küre) gösterir."
          }
        }
      }
    },
    pod2Extra: {
      primerTitle: 'ÇALIŞMA REHBERİ: 8 KATMAN VE KÜREYİ TANI',
      primerHint: 'Eşleştirirken gizlemek veya açmak için dokun',
      stepCue: 'Adım 1: Bir etiketi sürükle ya da dokun → Adım 2: Parlayan kutuya yerleştir',
      innerColTitle: 'İÇ KATMANLAR (DIŞTAN → MERKEZE)',
      outerColTitle: 'DIŞ KÜRELER (YÜZEY)',
      partProg: (a, b) => `${a} / ${b}`,
      innerItems: [
        { name: 'Yer Kabuğu', sub: 'En Dış Katman', fact: 'Kıtaların ve okyanusların durduğu ince sert kaya.' },
        { name: 'Manto', sub: 'Orta Katman', fact: 'Sıcak ve yavaşça akan en kalın kaya katmanı.' },
        { name: 'Dış Çekirdek', sub: 'Sıvı Metal', fact: 'Manyetik alanı oluşturan sıvı demir ve nikel.' },
        { name: 'İç Çekirdek', sub: 'Katı Metal', fact: 'Yüksek basınçla katı kalan merkez metal küre.' }
      ],
      outerItems: [
        { name: 'Atmosfer', sub: 'Hava Küre', fact: 'Oksijen sağlayan ve koruyan gaz tabakası.' },
        { name: 'Biyosfer', sub: 'Canlılar Küresi', fact: 'Bitkiler, hayvanlar ve insanlar dahil tüm canlılar.' },
        { name: 'Hidrosfer', sub: 'Su Küre', fact: 'Okyanuslar, nehirler, göller ve buzullar.' },
        { name: 'Litosfer', sub: 'Taş Küre', fact: 'Dağlar, vadiler, toprak ve sert kaya tabakası.' }
      ]
    },
    pod3: {
      tag: 'BÖLME 03 GÖK CİSİMLERİ SİMÜLATÖRÜ',
      title: "DÜNYA'NIN DÖNME VE DOLANMA HAREKETİ",
      progress: (n) => `${n} / 5 NOKTA TEST EDİLDİ`,
      orbitPosLabel: 'YÖRÜNGE KONUMU',
      dayCounter: (d) => `GÜN ${d} / 365`,
      rotHeading: '1 EKSEN DÖNMESİ 24 SAAT',
      rotDesc: "Dünya'nın aydınlık yarısı her zaman Güneş'e bakar, karanlık gölge tarafı ise uzaya döner.",
      rotStartBtn: 'GECE GÜNDÜZ DÖNÜŞÜNÜ TEST ET',
      rotPauseBtn: 'DÖNÜŞÜ DURAKLAT',
      revHeading: '2 YÖRÜNGE DOLANMASI 365 GÜN',
      revDesc: "Dünya'nın Güneş çevresindeki yıllık yolunda dört mevsim noktasını ziyaret et.",
      telReadyTitle: 'YÖRÜNGE VERİLERİ HAZIR',
      telReadyDesc: "Dünya gölgesinin Güneş'in yönünü nasıl takip ettiğini görmek için kaydırıcıyı ya da mevsim düğmelerini kullan.",
      telRotTitle: '24 SAATLİK DÖNME HAREKETİ AKTİF',
      telRotDesc: "Dünya dönerken Güneş'e dönük yüzey gündüzü, gölgede kalan arka yüzey ise geceyi yaşar.",
      completeBtn: 'ÜÇÜNCÜ KARTUŞU ONAR',
      seasons: {
        march: {
          btn: 'MART EKİNOKSU',
          title: 'MART EKİNOKSU EŞİT GÜNDÜZ',
          desc: "Dünya'nın 23,5° eğik ekseni Güneş'e doğru değil yana doğru bakar. İki yarım küre de yaklaşık eşit süre gündüz ve gece yaşar."
        },
        june: {
          btn: 'HAZİRAN GÜNDÖNÜMÜ',
          title: 'HAZİRAN GÜNDÖNÜMÜ KUZEY YAZI',
          desc: "Kuzey Kutbu Güneş'e doğru eğiktir ve Kuzey Yarım Küre uzun yaz günleri yaşar."
        },
        september: {
          btn: 'EYLÜL EKİNOKSU',
          title: 'EYLÜL EKİNOKSU DENGELİ IŞIK',
          desc: 'Dünya yörüngesinin karşı tarafına ulaşır ve her iki yarım küre dengeli güneş ışığı alır.'
        },
        december: {
          btn: 'ARALIK GÜNDÖNÜMÜ',
          title: 'ARALIK GÜNDÖNÜMÜ GÜNEY YAZI',
          desc: "Güney Kutbu Güneş'e doğru eğiktir ve Güney Yarım Küre sıcak yaz günleri yaşar."
        }
      }
    },
    pod3Extra: {
      checkTitle: 'ÜÇÜNCÜ KARTUŞ İÇİN 5 KONTROL NOKTASI',
      checks: {
        rotation: '24s Dönme',
        march: 'Mart',
        june: 'Haziran',
        september: 'Eylül',
        december: 'Aralık'
      },
      dayLabel: 'GÜNDÜZ',
      nightLabel: 'GECE',
      compTitle: 'TEMEL FARK: DÖNME VE DOLANMA',
      rotCardTitle: 'DÖNME HAREKETİ',
      rotCardPeriod: '24 SAAT = 1 GÜN',
      rotCardEffect: 'Gece ve Gündüzü Oluşturur',
      rotCardDetail: "Dünya 23,5° eğik ekseni etrafında döner. Güneş'e dönük taraf gündüz, gölge taraf gecedir.",
      revCardTitle: 'DOLANMA HAREKETİ',
      revCardPeriod: '365 GÜN = 1 YIL',
      revCardEffect: 'Mevsimleri Oluşturur',
      revCardDetail: "Dünya Güneş çevresinde bir tam tur atar. Eksen eğikliği nedeniyle yarım küreler farklı mevsimler yaşar.",
      viewNote: 'Simülasyon Kuzey Kutbu üzerinden bakışı gösterir. Boyutlar ve uzaklıklar ölçekli değildir.'
    },
    quiz: {
      tag: 'FİNAL DEĞERLENDİRMESİ',
      progress: (i, t) => `SORU ${i} / ${t}`,
      correctPrefix: 'Doğru.',
      wrongPrefix: 'Tam değil.',
      nextBtn: 'SONRAKİ SORU',
      viewResultsBtn: 'SONUÇLARI GÖR',
      failTag: 'DEĞERLENDİRME TAMAMLANDI',
      failTitle: 'AZ KALDI KÜÇÜK KAŞİF',
      failScore: (s, t) => `PUAN ${s} / ${t}`,
      failMsg: 'Görev Tamamlama Madalyasını kazanmak için en az 4 doğru cevap gerekiyor. Notlarını gözden geçirip tekrar dene.',
      retryBtn: 'SINAVI TEKRARLA',
      backDashBtn: 'GÖREV MERKEZİ',
      questions: [
        {
          question: 'Uzaklaşan bir geminin neden önce gövdesi sonra en üst yelkeni gözden kaybolur?',
          options: [
            "Deniz suyu küresel Dünya'nın yüzeyini takip ederek kıvrıldığı için",
            'Gemiler derin sulara girdikçe küçüldüğü için',
            'Bulutlar her geminin alt kısmını örttüğü için',
            'Düz okyanuslar kıyıya yakın yerde yukarı doğru eğildiği için'
          ],
          correctIndex: 0,
          explanation: 'Dünya bir küre olduğundan, kıvrımlı okyanus yüzeyi yüksek yelkenlerden önce alt gövdeyi gizler.'
        },
        {
          question: "Dünya'nın tam merkezinde yer alan katı metal iç katman hangisidir?",
          options: [
            'Kayalık yer kabuğu',
            'Sıvı dış çekirdek',
            'Katı iç çekirdek',
            'Üst atmosfer'
          ],
          correctIndex: 2,
          explanation: "Dünya'nın merkezindeki aşırı basınç demir ve nikeli sıkıştırarak katı bir iç çekirdek oluşturur."
        },
        {
          question: 'Tüm okyanusları, nehirleri, gölleri ve buzulları kapsayan dış küre hangisidir?',
          options: [
            'Litosfer',
            'Hidrosfer',
            'Atmosfer',
            'Biyosfer'
          ],
          correctIndex: 1,
          explanation: "Hidrosfer yani su küre, Dünya'daki tüm suları kapsar."
        },
        {
          question: "Dünya'da her 24 saatte bir gece ve gündüzün oluşmasının nedeni nedir?",
          options: [
            "Ay'ın her akşam güneş ışığını kapatması",
            "Dünya'nın eğik ekseni etrafında bir tur dönmesi",
            "Güneş'in günde bir kez Dünya çevresinde dolanması",
            "Dünya'nın Güneş'e yaklaşıp uzaklaşması"
          ],
          correctIndex: 1,
          explanation: "Dünya'nın kendi ekseni etrafındaki bir tam dönüşü 24 saat sürer ve her yüzü sırayla Güneş'e çevirir."
        },
        {
          question: "Dünya'nın Güneş çevresindeki bir tam yörünge dolanımı ne kadar sürer?",
          options: [
            '24 saat',
            '30 gün',
            '365 gün yani bir yıl',
            '100 yıl'
          ],
          correctIndex: 2,
          explanation: "Dünya Güneş çevresindeki bir turunu yaklaşık 365 günde tamamlar ve yıllık mevsim döngüsü oluşur."
        }
      ]
    },
    badge: {
      certTag: 'RESMİ BAŞARI BELGESİ',
      title: 'GÖREV TAMAMLANDI',
      score: (s, t) => `PUAN ${s} / ${t}`,
      desc: "Astro-Tablet'i onardığın ve Dünya'nın şekli, katmanları ile yörüngesini başarıyla öğrendiğin için verildi.",
      recapTag: 'ÖĞRENİLEN BİLGİLER ÖZETİ',
      recap1: {
        title: '01 KÜRESEL DÜNYA',
        desc: 'Dünya yuvarlak bir küredir. Uzaklaşan gemiler, farklı çubuk gölgeleri ve uzay fotoğrafları bunu kanıtlar.'
      },
      recap2: {
        title: '02 KATMANLAR VE KÜRELER',
        desc: "Dünya'nın kabuktan iç çekirdeğe 4 iç katmanı ile hava, yaşam, su ve taştan oluşan 4 dış küresi vardır."
      },
      recap3: {
        title: '03 DÖNME VE YÖRÜNGE',
        desc: "Dünya 24 saatte dönerek gece ve gündüzü oluşturur, 365 günde Güneş çevresinde dolanarak mevsimleri getirir."
      },
      homeBtn: 'ANA SAYFAYA DÖN'
    },
    takeawayModal: {
      tag: 'KARTUŞ KURTARILDI',
      continuePod2: "BÖLME 02'YE GEÇ →",
      continuePod3: "BÖLME 03'E GEÇ →",
      continueRestore: "TABLET'İ ONARMAYA GEÇ →",
      shapeTitle: 'BÖLME 01 TEMEL BULGULARI',
      shapeBullets: [
        "Uzaklaşan bir gemi, okyanus <strong>küresel Dünya</strong> etrafında kıvrıldığı için <strong>önce gövdesiyle</strong> kaybolur.",
        'Düz bir diskte gemiler ufukta kaybolmak yerine bir bütün olarak küçülürdü.',
        "Farklı çubuk gölgeleri ve uydu fotoğrafları Dünya'nın yuvarlak olduğunu doğrular."
      ],
      layersTitle: 'BÖLME 02 TEMEL BULGULARI',
      layersBullets: [
        'Dıştan merkeze: <strong>Yer Kabuğu</strong> (ince kaya) → <strong>Manto</strong> (sıcak akışkan kaya) → <strong>Dış Çekirdek</strong> (sıvı metal) → <strong>İç Çekirdek</strong> (basınçla katı kalan metal küre).',
        'Dört dış küre: <strong>Atmosfer</strong> (Hava Küre), <strong>Biyosfer</strong> (Canlılar Küresi), <strong>Hidrosfer</strong> (Su Küre: okyanus, nehir, göl, buzul) ve <strong>Litosfer</strong> (Taş Küre).'
      ],
      orbitTitle: 'BÖLME 03 TEMEL BULGULARI',
      orbitBullets: [
        "<strong>Dönme (24 saat = 1 gün):</strong> Dünya'nın <strong>eğik ekseni</strong> etrafında bir tur dönmesi gece ve gündüzü oluşturur.",
        "<strong>Dolanma (365 gün = 1 yıl):</strong> Güneş çevresindeki bir tam yörünge dolanımı yıllık mevsimleri getirir."
      ]
    },
    notesModal: {
      tag: 'GÖZLEM NOTLARI',
      title: 'KEŞİF ÇALIŞMA REHBERİ',
      closeBtn: 'GÖREVE DÖN'
    },
    prequizModal: {
      tag: 'HAZIRLIK KONTROLÜ',
      title: 'FİNAL SINAVI ÖNCESİ ÖZET',
      desc: '5 soruya başlamadan önce bu temel bilgileri bir kez gözden geçir.',
      cancelBtn: 'BÖLMELERE DÖN',
      startBtn: 'SINAVA BAŞLA →'
    }
  }
};
