# Earth Explorers Mission Blue Planet

An interactive science expedition web game made for 5th-grade students aged 10 to 11. Guided by Commander Cosmo, students repair a storm-damaged Astro-Tablet by exploring Earth's shape, inner layers, and orbit around the Sun.

[Play the Live Demo](https://miftahalhaq.github.io/Earth-Explorers-Mission-Blue-Planet/)

---

## How the Mission Works

A cosmic storm has struck the Orbital Science Lab and knocked three data cartridges out of the Astro-Tablet. To bring the device back online, students work through three sequential pods and a final check.

- **Pod 01 Earth's True Shape**  
  Instead of jumping straight to the answer, students open three observation clues first, covering ships disappearing hull-first over the horizon, stick shadows at noon, and satellite photos, before deciding between a flat or spherical Earth model.

- **Pod 02 Layers of Earth**  
  Students label Earth's four interior layers, the crust, mantle, outer core, and inner core, along with four surface spheres, the atmosphere, biosphere, hydrosphere, and lithosphere. Labels sit beside the diagrams with dashed pointer lines so nothing overlaps, and wrong drops give a short hint rather than just an error sound.

- **Pod 03 Sun, Earth, and Orbit**  
  An interactive orbit simulator where students test 24-hour axial rotation and move Earth across its 365-day path through the equinoxes and solstices. Earth's night shadow updates automatically to always face away from the Sun.

- **Final Quiz and Recap**  
  A 5-question check requiring at least 4 correct answers to pass, followed by a summary of key takeaways before unlocking the completion medal.

---

## Built for Classroom Use

- **Non-Intrusive Guidance**  
  Commander Cosmo speaks from an integrated bar at the top of the screen so dialogue never blocks buttons or diagrams.

- **Flexible Audio and Accessibility**  
  The centered Settings popup lets teachers or students toggle background music and voice or sound effects independently, switch to larger text, or pause screen animations.

- **Mouse and Touch Ready**  
  Pod 02 supports both desktop drag-and-drop and tap-to-place for tablets and Chromebooks, with an automatic prompt to rotate the screen if opened in portrait mode.

---

## Tech Stack and Folder Overview

Built with plain **HTML5**, **CSS3**, and **Vanilla JavaScript**, using **Howler.js** to handle looping background tracks, sound effects, and 16 voiceover clips.

```text
Earth-Explorers-Mission-Blue-Planet/
├── index.html          # Screens, modals, and layout structure
├── css/
│   └── style.css       # Responsive landscape styling and paper-cut UI theme
├── js/
│   ├── app.js          # Game flow, drag-and-tap logic, orbit math, and quiz
│   └── audio-manager.js # Howler.js wrapper for BGM, SFX, and voice fallback
└── assets/
    ├── images/         # Paper-cut dioramas, Astro-Tablet states, and Cosmo poses
    └── audio/
        ├── bgm/        # Ambient lobby and gameplay background loops
        ├── sfx/        # UI clicks, alerts, and feedback sounds
        └── voice/      # Commander Cosmo spoken narration clips
