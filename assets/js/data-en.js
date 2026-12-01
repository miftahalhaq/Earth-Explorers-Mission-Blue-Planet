/* Grade 4 Science Content, Evidence Cards, Hints, and Diagnostic Branched Tree */
const CONTENT_EN = {
  evidenceCards: {
    ship: {
      title: "Ship Disappearing Over the Horizon",
      svgKey: "evidenceShip",
      description: "When a ship sails far away from shore, the bottom hull disappears first and the top mast flag vanishes last. If Earth were flat, the whole ship would simply shrink together."
    },
    shadow: {
      title: "Shadows Change Length During the Day",
      svgKey: "evidenceShadow",
      description: "Sticks placed upright in different cities cast shadows of different lengths at the same time. This shows that sunlight hits a curved surface at different angles."
    },
    satellite: {
      title: "Satellite Photos From Space",
      svgKey: "evidenceSatellite",
      description: "Cameras on satellites and spacecraft orbiting above our planet capture clear photos showing that Earth is round like a sphere."
    }
  },

  layerColors: {
    "crust": "#78350F",
    "mantle": "#DC2626",
    "outer-core": "#F97316",
    "inner-core": "#FACC15"
  },

  layerHints: {
    "crust": "Hint: The crust is the thin rocky outer layer where we live.",
    "mantle": "Hint: The mantle is the thick, hot layer located right beneath the crust.",
    "outer-core": "Hint: The outer core sits between the mantle and the inner center.",
    "inner-core": "Hint: The inner core is the hottest solid sphere at Earth's center.",
    "atmosphere": "Hint: The atmosphere is the blanket of air and clouds surrounding Earth.",
    "hydrosphere": "Hint: The hydrosphere includes all oceans, lakes, and rivers on Earth.",
    "lithosphere": "Hint: The lithosphere is made of solid mountains, rocks, and soil.",
    "biosphere": "Hint: The biosphere is the zone where trees, animals, and people live."
  },

  diagnosticTree: {
    startNode: "node1",
    nodes: {
      node1: {
        stepLabel: "Decision Node 1 • Daily Cycle",
        question: "Which movement causes day and night on Earth?",
        options: [
          { text: "Earth spinning on its axis", nextNode: "node2", isCorrect: true },
          { text: "Earth traveling around the Sun", nextNode: "remediate_rotation", isCorrect: false }
        ]
      },
      remediate_rotation: {
        stepLabel: "Support Branch • Check the Clue",
        question: "Remember what you saw in the simulator. As Earth spins in 24 hours, the side facing the Sun has day. Which motion makes day and night?",
        options: [
          { text: "Spinning on its axis", nextNode: "node2", isCorrect: true },
          { text: "Taking 365 days to orbit the Sun", nextNode: "remediate_rotation", isCorrect: false }
        ]
      },
      node2: {
        stepLabel: "Decision Node 2 • Yearly Cycle",
        question: "How long does it take for Earth to complete one full trip around the Sun?",
        options: [
          { text: "About 365 days, which equals one year", nextNode: "node3", isCorrect: true },
          { text: "24 hours, which equals one day", nextNode: "remediate_revolution", isCorrect: false }
        ]
      },
      remediate_revolution: {
        stepLabel: "Support Branch • Orbit Counter",
        question: "Think back to the orbit simulator. What number did the day counter reach when Earth finished one full circle around the Sun?",
        options: [
          { text: "365 days", nextNode: "node3", isCorrect: true },
          { text: "24 hours", nextNode: "remediate_revolution", isCorrect: false }
        ]
      },
      node3: {
        stepLabel: "Decision Node 3 • Earth Structure",
        question: "Which layer is the hottest part at the very center of Earth?",
        options: [
          { text: "Inner Core", nextNode: "COMPLETE", isCorrect: true },
          { text: "Crust", nextNode: "remediate_layers", isCorrect: false }
        ]
      },
      remediate_layers: {
        stepLabel: "Support Branch • Layer Order",
        question: "The crust is the cool outer ground we walk on. Which bright yellow layer sits at the center of Earth?",
        options: [
          { text: "Inner Core", nextNode: "COMPLETE", isCorrect: true },
          { text: "Atmosphere", nextNode: "remediate_layers", isCorrect: false }
        ]
      }
    }
  }
};