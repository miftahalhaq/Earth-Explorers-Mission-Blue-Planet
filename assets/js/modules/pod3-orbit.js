/* POD 3: THE ORBIT SIMULATOR */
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
      const spinBody = document.querySelector("#sim-earth-rot .earth-spin-body");
      if (spinBody) {
        spinBody.setAttribute("transform", `rotate(${deg} 80 80)`);
      }
      if (Number(deg) >= 120 && !rotExplored) {
        rotExplored = true;
        btnNextRev.disabled = false;
        AudioEngine.playChime();
        App.setCosmo("celebrate", "Look at that! The side facing the Sun has day while the dark side has night!");
      }
    }

    sliderRot.addEventListener("input", (e) => updateRotation(e.target.value));

    btnAutoRot.addEventListener("click", () => {
      if (rotInterval) {
        clearInterval(rotInterval);
        rotInterval = null;
        btnAutoRot.textContent = "Auto Spin";
      } else {
        btnAutoRot.textContent = "Pause Spin";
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
      App.setCosmo("welcome", "Now move the slider to guide Earth all the way around the Sun for 365 days!");
    });

    const sliderRev = document.getElementById("slider-revolution");
    const daysText = document.getElementById("rev-days-val");
    const earthGroup = document.getElementById("orbiting-earth-group");
    const earthShadow = document.getElementById("orbit-earth-shadow");
    const btnToQuiz = document.getElementById("btn-to-quiz");

    function updateRevolution(days) {
      daysText.textContent = days;
      const angle = (Number(days) / 365) * 2 * Math.PI;
      const cx = 240 + 175 * Math.cos(angle);
      const cy = 130 + 85 * Math.sin(angle);
      earthGroup.setAttribute("transform", `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`);

      const degToSun = (angle * 180) / Math.PI;
      if (earthShadow) {
        earthShadow.setAttribute("transform", `rotate(${degToSun.toFixed(1)})`);
      }

      if (Number(days) >= 360) {
        daysText.textContent = "365";
        if (btnToQuiz.disabled) {
          btnToQuiz.disabled = false;
          AudioEngine.playChime();
          App.completePod(3);
          App.setCosmo("celebrate", "One full journey around the Sun takes 365 days, which makes one year! Let's take the final check.");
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