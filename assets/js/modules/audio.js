/* Web Speech API (Türkçe TTS) + Web Audio API (Sentetik Ses Efektleri) */
const AudioEngine = (() => {
  let soundEnabled = true;
  let lastSpokenText = "";
  let audioCtx = null;

  function initCtx() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  /* Başarı Sesi (Neşeli Chime) */
  function playChime() {
    if (!soundEnabled) return;
    initCtx();
    if (!audioCtx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.09);

      gain.gain.setValueAtTime(0.16, audioCtx.currentTime + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.09 + 0.35);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + idx * 0.09);
      osc.stop(audioCtx.currentTime + idx * 0.09 + 0.36);
    });
  }

  /* Hata / Geri Sekme Sesi (Yumuşak Bounce) */
  function playBounce() {
    if (!soundEnabled) return;
    initCtx();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(240, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(130, audioCtx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.28);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
  }

  /* Cosmo Türkçe Seslendirme */
  function speak(text) {
    lastSpokenText = text;
    if (!soundEnabled || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "tr-TR";
    utter.rate = 0.96;
    utter.pitch = 1.08;

    const voices = window.speechSynthesis.getVoices();
    const trVoice = voices.find(v => v.lang.toLowerCase().includes("tr"));
    if (trVoice) utter.voice = trVoice;

    window.speechSynthesis.speak(utter);
  }

  function replay() {
    if (lastSpokenText) speak(lastSpokenText);
  }

  function toggle() {
    soundEnabled = !soundEnabled;
    if (!soundEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    return soundEnabled;
  }

  return { playChime, playBounce, speak, replay, toggle };
})();