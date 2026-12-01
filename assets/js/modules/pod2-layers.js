/* POD 2: KATMAN ATÖLYESİ (DRAG-AND-DROP + TAP DESTEKLİ) */
const Pod2Layers = (() => {
  let selectedChip = null;
  let innerMatched = 0;
  let outerMatched = 0;

  function init() {
    document.getElementById("svg-cutaway-holder").innerHTML = SVG_ASSETS.earthCutaway;
    document.getElementById("svg-outer-holder").innerHTML = SVG_ASSETS.outerSpheres;

    // Hem sürükle-bırak hem tablet için dokun-eşleştir desteği
    document.querySelectorAll(".drag-chip").forEach(chip => {
      chip.addEventListener("dragstart", (e) => {
        selectedChip = chip;
        e.dataTransfer.setData("text/plain", chip.dataset.target);
      });

      chip.addEventListener("click", () => {
        document.querySelectorAll(".drag-chip").forEach(c => c.classList.remove("selected-chip"));
        selectedChip = chip;
        chip.classList.add("selected-chip");
      });
    });

    document.querySelectorAll(".drop-slot").forEach(slot => {
      slot.addEventListener("dragover", (e) => e.preventDefault());

      slot.addEventListener("drop", (e) => {
        e.preventDefault();
        const draggedKey = e.dataTransfer.getData("text/plain") || (selectedChip && selectedChip.dataset.target);
        handleMatch(draggedKey, slot);
      });

      slot.addEventListener("click", () => {
        if (selectedChip) {
          handleMatch(selectedChip.dataset.target, slot);
        }
      });
    });
  }

  function handleMatch(key, slot) {
    if (!key || slot.classList.contains("matched")) return;
    const expected = slot.dataset.accept;
    const chipEl = document.querySelector(`.drag-chip[data-target="${key}"]`);

    if (key === expected) {
      AudioEngine.playChime();
      slot.classList.add("matched");
      slot.querySelector("span").textContent = `✓ ${chipEl.textContent}`;
      chipEl.classList.add("placed");
      chipEl.classList.remove("selected-chip");
      selectedChip = null;

      // Eğer iç katmansa SVG kesitini renklendir
      const svgZone = document.getElementById(`svg-zone-${key}`);
      if (svgZone && CONTENT_TR.layerColors[key]) {
        svgZone.setAttribute("fill", CONTENT_TR.layerColors[key]);
      }

      if (slot.closest("#pod2-inner")) {
        innerMatched++;
        if (innerMatched === 4) {
          setTimeout(() => {
            document.getElementById("pod2-inner").classList.remove("active");
            document.getElementById("pod2-outer").classList.add("active");
            App.setCosmo("welcome", "Süper! İç katmanları tamamladın. Şimdi hava, su, kara ve canlı katmanlarını eşleştir!");
          }, 700);
        }
      } else {
        outerMatched++;
        if (outerMatched === 4) {
          AudioEngine.playChime();
          App.completePod(2);
          App.setCosmo("celebrate", "Harika iş! Dünya'nın iç ve dış katmanlarını başarıyla onardın. Şimdi Yörünge Simülatörüne geçiyoruz!");
          setTimeout(() => App.openPod(3), 1600);
        }
      }
    } else {
      AudioEngine.playBounce();
      slot.classList.add("shake-error");
      setTimeout(() => slot.classList.remove("shake-error"), 450);
      App.setCosmo("thinking", CONTENT_TR.layerHints[expected]);
    }
  }

  return { init };
})();