class SoundController {
  constructor() {
    this.isMuted = localStorage.getItem("ee_muted") === "true";
    this.bgmEnabled = localStorage.getItem("ee_bgm") !== "false";
    this.currentLang = localStorage.getItem("ee_lang") === "tr" ? "tr" : "en";
    this.currentBgmKey = null;
    this.currentVoice = null;
    this.hasHowler = typeof Howl !== "undefined";

    this.voiceKeys = {
      start: "cosmo-start.wav",
      intro1: "cosmo-intro-1.wav",
      intro2: "cosmo-intro-2.wav",
      intro3: "cosmo-intro-3.wav",
      dashStart: "cosmo-dash-start.wav",
      pod1Intro: "cosmo-pod1-intro.wav",
      pod1Clues: "cosmo-pod1-clues.wav",
      pod1Win: "cosmo-pod1-win.wav",
      pod2Intro: "cosmo-pod2-intro.wav",
      pod2Ready: "cosmo-pod2-ready.wav",
      pod2Win: "cosmo-pod2-win.wav",
      pod3Intro: "cosmo-pod3-intro.wav",
      pod3Win: "cosmo-pod3-win.wav",
      restored: "cosmo-restored.wav",
      quizPass: "cosmo-quiz-pass.wav",
      quizFail: "cosmo-quiz-fail.wav",
    };

    if (!this.hasHowler) {
      this.bgmTracks = {};
      this.sfx = {};
      this.voiceBanks = { en: {}, tr: {} };
      this.voiceReady = { en: {}, tr: {} };
      return;
    }

    this.bgmTracks = {
      lobby: new Howl({
        src: ["assets/audio/bgm/cyber-space-ambient.mp3"],
        loop: true,
        volume: 0.42,
        preload: true,
      }),
      mission: new Howl({
        src: ["assets/audio/bgm/playful-sci-fi-gameplay.mp3"],
        loop: true,
        volume: 0.38,
        preload: true,
      }),
    };

    this.sfx = {
      click: new Howl({ src: ["assets/audio/sfx/ui-click.mp3"], volume: 0.75 }),
      glitch: new Howl({
        src: ["assets/audio/sfx/spark-glitch.mp3"],
        volume: 0.85,
      }),
      grab: new Howl({ src: ["assets/audio/sfx/card-grab.mp3"], volume: 0.7 }),
      place: new Howl({
        src: ["assets/audio/sfx/card-place.mp3"],
        volume: 0.8,
      }),
      cartridge: new Howl({
        src: ["assets/audio/sfx/cartridge-slot.mp3"],
        volume: 0.9,
      }),
      success: new Howl({
        src: ["assets/audio/sfx/success-ding.mp3"],
        volume: 0.85,
      }),
      wrong: new Howl({
        src: ["assets/audio/sfx/wrong-bloop.mp3"],
        volume: 0.7,
      }),
      typing: new Howl({
        src: ["assets/audio/sfx/typing-text.mp3"],
        volume: 0.95,
      }),
    };

    this.voiceBanks = { en: {}, tr: {} };
    this.voiceReady = { en: {}, tr: {} };

    this.initVoiceBank("en", "assets/audio/voice/", this.currentLang === "en");
    this.initVoiceBank(
      "tr",
      "assets/audio/voice/tr/",
      this.currentLang === "tr",
    );

    Howler.mute(this.isMuted);
    this.bindAutoplayUnlock();
  }

  initVoiceBank(lang, basePath, shouldPreload) {
    Object.entries(this.voiceKeys).forEach(([key, fileName]) => {
      this.voiceReady[lang][key] = false;
      this.voiceBanks[lang][key] = new Howl({
        src: [`${basePath}${fileName}`],
        volume: 1.0,
        preload: shouldPreload,
        onload: () => {
          this.voiceReady[lang][key] = true;
        },
        onloaderror: () => {
          this.voiceReady[lang][key] = false;
        },
      });
    });
  }

  setLanguage(lang) {
    const nextLang = lang === "tr" ? "tr" : "en";
    if (this.currentLang === nextLang) return;
    this.stopVoice();
    this.currentLang = nextLang;

    if (this.hasHowler && this.voiceBanks[nextLang]) {
      Object.values(this.voiceBanks[nextLang]).forEach((clip) => {
        if (clip.state() === "unloaded") {
          clip.load();
        }
      });
    }
  }

  resumeAudioContext() {
    if (
      typeof Howler !== "undefined" &&
      Howler.ctx &&
      Howler.ctx.state === "suspended"
    ) {
      Howler.ctx.resume().catch(() => {});
    }
  }

  bindAutoplayUnlock() {
    const unlock = () => {
      this.resumeAudioContext();
      if (this.bgmEnabled && !this.isMuted && this.currentBgmKey) {
        const track = this.bgmTracks[this.currentBgmKey];
        if (track && !track.playing()) {
          track.play();
        }
      }
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
    };

    document.addEventListener("pointerdown", unlock);
    document.addEventListener("keydown", unlock);
  }

  playBgm(trackKey) {
    if (!this.hasHowler || !this.bgmTracks[trackKey]) return;
    this.resumeAudioContext();

    if (this.currentBgmKey === trackKey) {
      const activeTrack = this.bgmTracks[trackKey];
      if (this.bgmEnabled && !this.isMuted && !activeTrack.playing()) {
        activeTrack.play();
      }
      return;
    }

    if (this.currentBgmKey && this.bgmTracks[this.currentBgmKey]) {
      this.bgmTracks[this.currentBgmKey].stop();
    }

    this.currentBgmKey = trackKey;
    const nextTrack = this.bgmTracks[trackKey];
    nextTrack.volume(trackKey === "lobby" ? 0.42 : 0.38);

    if (this.bgmEnabled && !this.isMuted) {
      nextTrack.play();
    }
  }

  playSfx(sfxKey) {
    if (!this.hasHowler || this.isMuted || !this.sfx[sfxKey]) return;
    this.resumeAudioContext();
    this.sfx[sfxKey].play();
  }

  playVoice(voiceKey) {
    const bank = this.voiceBanks[this.currentLang];
    const readyMap = this.voiceReady[this.currentLang];
    if (!this.hasHowler || !bank || !bank[voiceKey] || !readyMap[voiceKey]) {
      return false;
    }

    this.resumeAudioContext();
    this.stopVoice();
    this.currentVoice = bank[voiceKey];

    if (!this.isMuted) {
      this.currentVoice.play();
    }
    return true;
  }

  stopVoice() {
    if (this.currentVoice) {
      if (this.currentVoice.playing()) {
        this.currentVoice.stop();
      }
      this.currentVoice = null;
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.hasHowler) {
      Howler.mute(this.isMuted);
    }
    localStorage.setItem("ee_muted", this.isMuted);

    if (
      !this.isMuted &&
      this.bgmEnabled &&
      this.currentBgmKey &&
      this.hasHowler
    ) {
      this.resumeAudioContext();
      const track = this.bgmTracks[this.currentBgmKey];
      if (track && !track.playing()) {
        track.play();
      }
    }
    return this.isMuted;
  }

  toggleBgm() {
    this.bgmEnabled = !this.bgmEnabled;
    localStorage.setItem("ee_bgm", this.bgmEnabled);

    if (
      this.currentBgmKey &&
      this.bgmTracks[this.currentBgmKey] &&
      this.hasHowler
    ) {
      this.resumeAudioContext();
      const track = this.bgmTracks[this.currentBgmKey];
      if (this.bgmEnabled && !this.isMuted) {
        if (!track.playing()) track.play();
      } else {
        track.pause();
      }
    }
    return this.bgmEnabled;
  }
}

window.soundFX = new SoundController();
