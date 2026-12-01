/* POD 3: YÖRÜNGE SİMÜLATÖRÜ (DÖNME VE DOLANMA) */
const Pod3Orbit = (() => {
  let rotInterval = null;
  let rotExplored = false;

  function init() {
    document.getElementById("sim-sun-rot").innerHTML = SVG_ASSETS.sun;
    document.getElementById("sim-earth-rot").innerHTML = SVG_ASSETS.earthOrbit;

    const sliderRot = document.getElementById("slider-rotation");
    const rotValText = document.getElementById("rot-deg-val");
    const btnNextRev = document.getElementById("btn-next-revolution");
    const btnAutoRot = document.getElementById("btn-auto-rot");

    function updateRotation(deg) {
      rotValText.textContent = `${deg}°`;
      const spinBody = document.getElementById("earth-spin-body");
      if (spinBody) {
        spinBody.setAttribute("transform", `rotate(${deg} 80 80)`);
      }
      if (Number(deg) >= 120 && !rotExplored) {
        rotExplored = true;
        btnNextRev.disabled = false;
        AudioEngine.playChime();
        App.setCosmo("celebrate", "Gördün mü? Güneş'e bakan tarafta gündüz, arka tarafta ise gece yaşanıyor!");
      }
    }

    sliderRot.addEventListener("input", (e) => updateRotation(e.target.value));

    btnAutoRot.addEventListener("click", () => {
      if (rotInterval) {
        clearInterval(rotInterval);
        rotInterval = null;
        btnAutoRot.textContent = "▶️ Otomatik Döndür";
      } else {
        btnAutoRot.textContent = "⏸️ Durdur";
        rotInterval = setInterval(() => {
          let nextVal = (Number(sliderRot.value) + 6) % 361;
          sliderRot.value = nextVal;
          updateRotation(nextVal);
        }, 50);
      }
    });

    btnNextRev.addEventListener("click", () => {
      if (rotInterval) clearInterval(rotInterval);
      document.getElementById("pod3-rotation").classList.remove("active");
      document.getElementById("pod3-revolution").classList.add("active");
      App.setCosmo("welcome", "Şimdi kaydırıcıyı kullanarak Dünya'yı Güneş etrafında 365 gün boyunca dolandır!");
    });

    // Simülasyon 2: Dolanma (Elips Yörünge)
    const sliderRev = document.getElementById("slider-revolution");
    const daysText = document.getElementById("rev-days-val");
    const earthGroup = document.getElementById("orbiting-earth-group");
    const btnToQuiz = document.getElementById("btn-to-quiz");

    function updateRevolution(days) {
      daysText.textContent = days;
      const angle = (Number(days) / 365) * 2 * Math.PI;
      const cx = 230 + 175 * Math.cos(angle);
      const cy = 125 + 85 * Math.sin(angle);
      earthGroup.setAttribute("transform", `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`);

      if (Number(days) >= 360) {
        daysText.textContent = "365";
        if (btnToQuiz.disabled) {
          btnToQuiz.disabled = false;
          AudioEngine.playChime();
          App.completePod(3);
          App.setCosmo("celebrate", "Tebrikler! Tam 365 gün geçti ve 1 yıl tamamlandı. Şimdi son görev kontrol testine geçelim!");
        }
      }
    }

    sliderRev.addEventListener("input", (e) => updateRevolution(e.target.value));

    document.getElementById("btn-reset-rev").addEventListener("click", () => {
      sliderRev.value = 0;
      updateRevolution(0);
    });

    btnToQuiz.addEventListener("click", () => {
      App.startQuiz();
    });
  }

  return { init };
})();