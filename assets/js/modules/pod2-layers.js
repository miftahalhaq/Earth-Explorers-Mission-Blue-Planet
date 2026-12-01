/* POD 2: THE LAYER WORKSHOP */
const Pod2Layers = (() => {
  let selectedChip = null;
  let innerMatched = 0;
  let outerMatched = 0;

  function init() {
    document.getElementById("svg-cutaway-holder").innerHTML = SVG_ASSETS.earthCutaway;
    document.getElementById("svg-outer-holder").innerHTML = SVG_ASSETS.outerSpheres;

    document.querySelectorAll(".drag-chip").forEach(chip => {
      chip.style.touchAction = "none";

      chip.addEventListener("pointerdown", (e) => {
        if (chip.classList.contains("placed")) return;
        document.querySelectorAll(".drag-chip").forEach(c => c.classList.remove("selected-chip"));
        selectedChip = chip;
        chip.classList.add("selected-chip");

        const startX = e.clientX;
        const startY = e.clientY;
        chip.style.position = "relative";
        chip.style.zIndex = "30";

        function onMove(ev) {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          chip.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
        }

        function onUp(ev) {
          document.removeEventListener("pointermove", onMove);
          document.removeEventListener("pointerup", onUp);
          chip.style.transform = "";
          chip.style.zIndex = "";

          chip.style.visibility = "hidden";
          const elemBelow = document.elementFromPoint(ev.clientX, ev.clientY);
          chip.style.visibility = "visible";

          const dropSlot = elemBelow && elemBelow.closest(".drop-slot");
          if (dropSlot) {
            handleMatch(chip.dataset.target, dropSlot);
          }
        }

        document.addEventListener("pointermove", onMove);
        document.addEventListener("pointerup", onUp);
      });
    });

    document.querySelectorAll(".drop-slot").forEach(slot => {
      slot.addEventListener("click", () => {
        if (selectedChip) {
          handleMatch(selectedChip.dataset.target, slot);
        }
      });
    });

    document.getElementById("btn-pod2-review").addEventListener("click", () => {
      document.getElementById("pod2-outer").classList.remove("active");
      document.getElementById("pod2-inner").classList.add("active");
    });

    document.getElementById("btn-pod2-next").addEventListener("click", () => {
      App.openPod(3);
    });
  }

  function handleMatch(key, slot) {
    if (!key || slot.classList.contains("matched")) return;
    const expected = slot.dataset.accept;
    const chipEl = document.querySelector(`.drag-chip[data-target="${key}"]`);

    if (key === expected) {
      AudioEngine.playChime();
      slot.classList.add("matched");
      slot.querySelector("span").textContent = chipEl.textContent;
      chipEl.classList.add("placed");
      chipEl.classList.remove("selected-chip");
      selectedChip = null;

      const svgZone = document.querySelector(`#svg-cutaway-holder .svg-zone-${key}`);
      if (svgZone && CONTENT_EN.layerColors[key]) {
        svgZone.setAttribute("fill", CONTENT_EN.layerColors[key]);
      }

      if (slot.closest("#pod2-inner")) {
        innerMatched++;
        if (innerMatched === 4) {
          setTimeout(() => {
            document.getElementById("pod2-inner").classList.remove("active");
            document.getElementById("pod2-outer").classList.add("active");
            App.setCosmo("welcome", "Awesome! You rebuilt the inner layers. Now match air, water, land, and life to Earth!");
          }, 700);
        }
      } else {
        outerMatched++;
        if (outerMatched === 4) {
          AudioEngine.playChime();
          App.completePod(2);
          document.getElementById("pod2-complete-actions").classList.remove("hidden");
          App.setCosmo("celebrate", "Great work! You rebuilt Earth's internal layers and outer systems. Layer file restored!");
        }
      }
    } else {
      AudioEngine.playBounce();
      slot.classList.add("shake-error");
      setTimeout(() => slot.classList.remove("shake-error"), 450);
      App.setCosmo("thinking", CONTENT_EN.layerHints[expected]);
    }
  }

  return { init };
})();