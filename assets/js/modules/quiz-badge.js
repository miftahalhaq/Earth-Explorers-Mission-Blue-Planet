/* SAHNE 11 & 12: TANI KOYUCU TEST VE ROZET OLUŞTURUCU */
const QuizBadge = (() => {
  let currentQ = 0;

  function start() {
    currentQ = 0;
    renderQuestion();
  }

  function renderQuestion() {
    const qData = CONTENT_TR.quizQuestions[currentQ];
    document.getElementById("quiz-progress-tag").textContent = `Soru ${currentQ + 1} / ${CONTENT_TR.quizQuestions.length}`;
    document.getElementById("quiz-question-text").textContent = qData.question;

    const hintBox = document.getElementById("quiz-hint-box");
    hintBox.className = "feedback-banner hidden";

    const optBox = document.getElementById("quiz-options-box");
    optBox.innerHTML = "";

    qData.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.textContent = opt.text;

      btn.addEventListener("click", () => {
        if (opt.correct) {
          AudioEngine.playChime();
          currentQ++;
          if (currentQ < CONTENT_TR.quizQuestions.length) {
            App.setCosmo("celebrate", "Doğru cevap! Bir sonraki soruya geçiyoruz.");
            renderQuestion();
          } else {
            App.finishMission();
          }
        } else {
          AudioEngine.playBounce();
          btn.classList.add("shake-error");
          setTimeout(() => btn.classList.remove("shake-error"), 450);
          hintBox.className = "feedback-banner error";
          hintBox.textContent = opt.hint;
          App.setCosmo("thinking", opt.hint);
        }
      });

      optBox.appendChild(btn);
    });
  }

  function initBadgeActions() {
    document.getElementById("final-badge-holder").innerHTML = SVG_ASSETS.masterBadge;

    document.getElementById("btn-download-badge").addEventListener("click", () => {
      const svgEl = document.getElementById("badge-svg-export");
      const serializer = new XMLSerializer();
      const svgStr = serializer.serializeToString(svgEl);
      const canvas = document.createElement("canvas");
      canvas.width = 560;
      canvas.height = 560;
      const ctx = canvas.getContext("2d");

      const img = new Image();
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      img.onload = () => {
        ctx.fillStyle = "#0F172A";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, 560, 560);
        URL.revokeObjectURL(url);

        const link = document.createElement("a");
        link.download = "Usta-Gezegen-Kasifi-Rozeti.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      };
      img.src = url;
    });

    document.getElementById("btn-print-badge").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("btn-review-missions").addEventListener("click", () => {
      App.showView("view-dashboard", "Görev Kontrol Paneli");
    });
  }

  return { start, initBadgeActions };
})();