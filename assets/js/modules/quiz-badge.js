/* SCENE 11 & 12: DIAGNOSTIC BRANCHED TREE QUIZ AND MASTER BADGE */
const QuizBadge = (() => {
  let currentNodeId = "node1";

  function start() {
    currentNodeId = CONTENT_EN.diagnosticTree.startNode;
    renderNode(currentNodeId);
  }

  function renderNode(nodeId) {
    const node = CONTENT_EN.diagnosticTree.nodes[nodeId];
    document.getElementById("quiz-progress-tag").textContent = node.stepLabel;
    document.getElementById("quiz-question-text").textContent = node.question;

    const hintBox = document.getElementById("quiz-hint-box");
    hintBox.className = "feedback-banner hidden";

    const optBox = document.getElementById("quiz-options-box");
    optBox.innerHTML = "";

    node.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.textContent = opt.text;

      btn.addEventListener("click", () => {
        if (opt.isCorrect) {
          AudioEngine.playChime();
          if (opt.nextNode === "COMPLETE") {
            App.finishMission();
          } else {
            App.setCosmo("celebrate", "Spot on! Let's move to the next decision node.");
            renderNode(opt.nextNode);
          }
        } else {
          AudioEngine.playBounce();
          btn.classList.add("shake-error");
          setTimeout(() => {
            App.setCosmo("thinking", "Let's review a quick clue and try that again!");
            renderNode(opt.nextNode);
          }, 450);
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
        link.download = "Master-Planet-Explorer-Badge.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      };
      img.src = url;
    });

    document.getElementById("btn-print-badge").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("btn-review-missions").addEventListener("click", () => {
      App.showView("view-dashboard", "Mission Control Dashboard");
    });
  }

  return { start, initBadgeActions };
})();