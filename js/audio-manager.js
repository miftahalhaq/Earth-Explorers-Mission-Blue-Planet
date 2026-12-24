class SoundController {
  constructor() {
    this.isMuted = localStorage.getItem("ee_muted") === "true";
    this.bgmEnabled = localStorage.getItem("ee_bgm") !== "false";
    this.currentLang = localStorage.getItem("ee_lang") === "tr" ? "tr" : "en";
    this.currentBgmKey = null;

    this.currentVoice = null;
    this.currentSoundId = null;
    this.activeVoiceKey = null;
    this.activeCallbacks = null;
    this.isVoicePlaying = false;
    this.voiceStateListener = null;

    this.hasHowler = typeof Howl !== "undefined";

    this.bgmBaseVolumes = {
      lobby: 0.42,
      mission: 0.38,
    };
    this.bgmDuckVolumes = {
      lobby: 0.14,
      mission: 0.12,
    };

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
      this.voiceStatus = { en: {}, tr: {} };
      return;
    }

    this.bgmTracks = {
      lobby: new Howl({
        src: ["assets/audio/bgm/cyber-space-ambient.mp3"],
        loop: true,
        volume: this.bgmBaseVolumes.lobby,
        preload: true,
      }),
      mission: new Howl({
        src: ["assets/audio/bgm/playful-sci-fi-gameplay.mp3"],
        loop: true,
        volume: this.bgmBaseVolumes.mission,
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
        volume: 0.9,
      }),
    };

    this.voiceBanks = { en: {}, tr: {} };
    this.voiceReady = { en: {}, tr: {} };
    this.voiceStatus = { en: {}, tr: {} };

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
      this.voiceStatus[lang][key] = shouldPreload ? "loading" : "unloaded";

      let howl = null;
      howl = new Howl({
        src: [`${basePath}${fileName}`],
        volume: 1.0,
        preload: shouldPreload,
        onload: () => {
          this.voiceReady[lang][key] = true;
          this.voiceStatus[lang][key] = "ready";
        },
        onloaderror: () => {
          this.voiceReady[lang][key] = false;
          this.voiceStatus[lang][key] = "error";
        },
        onend: (id) => {
          this.finishIfCurrent(howl, id, "ended");
        },
        onstop: (id) => {
          this.finishIfCurrent(howl, id, "stopped");
        },
        onplayerror: (id) => {
          this.finishIfCurrent(howl, id, "playerror");
        },
      });

      this.voiceBanks[lang][key] = howl;
    });
  }

  setVoiceStateListener(listenerFn) {
    this.voiceStateListener =
      typeof listenerFn === "function" ? listenerFn : null;
  }

  emitVoiceState(payload) {
    if (this.voiceStateListener) {
      this.voiceStateListener(payload);
    }
  }

  hasVoiceClip(voiceKey, lang = this.currentLang) {
    const bank = this.voiceBanks[lang];
    const readyMap = this.voiceReady[lang];
    return Boolean(
      this.hasHowler &&
      bank &&
      bank[voiceKey] &&
      readyMap &&
      readyMap[voiceKey],
    );
  }

  setLanguage(lang) {
    const nextLang = lang === "tr" ? "tr" : "en";
    if (this.currentLang === nextLang) return;

    this.stopVoice("langchange");
    this.currentLang = nextLang;

    if (this.hasHowler && this.voiceBanks[nextLang]) {
      Object.entries(this.voiceBanks[nextLang]).forEach(([key, clip]) => {
        if (this.voiceStatus[nextLang][key] === "unloaded") {
          this.voiceStatus[nextLang][key] = "loading";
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
          track.volume(
            this.getTargetBgmVolume(this.currentBgmKey, this.isVoicePlaying),
          );
          track.play();
        }
      }
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
    };

    document.addEventListener("pointerdown", unlock);
    document.addEventListener("keydown", unlock);
  }

  getTargetBgmVolume(trackKey, shouldDuck) {
    if (shouldDuck) {
      return this.bgmDuckVolumes[trackKey] ?? 0.12;
    }
    return this.bgmBaseVolumes[trackKey] ?? 0.38;
  }

  duckBgm(shouldDuck) {
    if (!this.hasHowler || !this.currentBgmKey) return;
    const track = this.bgmTracks[this.currentBgmKey];
    if (!track) return;

    const targetVol = this.getTargetBgmVolume(this.currentBgmKey, shouldDuck);
    if (
      this.bgmEnabled &&
      !this.isMuted &&
      track.playing() &&
      typeof track.fade === "function"
    ) {
      track.fade(track.volume(), targetVol, 220);
    } else {
      track.volume(targetVol);
    }
  }

  playBgm(trackKey) {
    if (!this.hasHowler || !this.bgmTracks[trackKey]) return;
    this.resumeAudioContext();

    if (this.currentBgmKey === trackKey) {
      const activeTrack = this.bgmTracks[trackKey];
      activeTrack.volume(
        this.getTargetBgmVolume(trackKey, this.isVoicePlaying),
      );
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
    nextTrack.volume(this.getTargetBgmVolume(trackKey, this.isVoicePlaying));

    if (this.bgmEnabled && !this.isMuted) {
      nextTrack.play();
    }
  }

  playSfx(sfxKey) {
    if (!this.hasHowler || this.isMuted || !this.sfx[sfxKey]) return;
    this.resumeAudioContext();
    this.sfx[sfxKey].play();
  }

  finishIfCurrent(sound, soundId, reason) {
    if (this.currentVoice !== sound || this.currentSoundId !== soundId) return;
    this.clearActiveVoice(reason);
  }

  clearActiveVoice(reason, { suppressBgmRestore = false } = {}) {
    const endedKey = this.activeVoiceKey;
    const callbacks = this.activeCallbacks;

    this.currentVoice = null;
    this.currentSoundId = null;
    this.activeVoiceKey = null;
    this.activeCallbacks = null;
    this.isVoicePlaying = false;

    if (!suppressBgmRestore) {
      this.duckBgm(false);
    }

    this.emitVoiceState({ playing: false, key: endedKey, reason });

    if (
      reason === "playerror" &&
      callbacks &&
      typeof callbacks.onFallback === "function"
    ) {
      callbacks.onFallback("playerror");
    }
    if (callbacks && typeof callbacks.onEnd === "function") {
      callbacks.onEnd(endedKey, reason);
    }
  }

  playVoice(voiceKey, callbacks = {}) {
    if (this.isMuted) {
      this.stopVoice("muted");
      if (typeof callbacks.onFallback === "function") {
        callbacks.onFallback("muted");
      }
      return false;
    }

    const bank = this.voiceBanks[this.currentLang];
    const clip = bank ? bank[voiceKey] : null;
    if (!this.hasHowler || !clip) {
      this.stopVoice("missing");
      if (typeof callbacks.onFallback === "function") {
        callbacks.onFallback("missing");
      }
      return false;
    }

    if (!this.voiceReady[this.currentLang][voiceKey]) {
      if (this.voiceStatus[this.currentLang][voiceKey] === "unloaded") {
        this.voiceStatus[this.currentLang][voiceKey] = "loading";
        clip.load();
      }
      this.stopVoice("unavailable");
      if (typeof callbacks.onFallback === "function") {
        callbacks.onFallback("unavailable");
      }
      return false;
    }

    this.resumeAudioContext();
    this.stopVoice("replaced", { suppressBgmRestore: true });

    this.currentVoice = clip;
    this.activeVoiceKey = voiceKey;
    this.activeCallbacks = callbacks;
    this.isVoicePlaying = true;

    this.duckBgm(true);
    this.emitVoiceState({ playing: true, key: voiceKey, reason: "start" });
    if (typeof callbacks.onStart === "function") {
      callbacks.onStart(voiceKey);
    }

    const soundId = clip.play();
    if (
      this.currentVoice === clip &&
      soundId !== undefined &&
      soundId !== null
    ) {
      this.currentSoundId = soundId;
    }
    return true;
  }

  stopVoice(reason = "stopped", { suppressBgmRestore = false } = {}) {
    const sound = this.currentVoice;
    const id = this.currentSoundId;

    if (!sound) {
      if (!suppressBgmRestore) {
        this.duckBgm(false);
      }
      return;
    }

    this.clearActiveVoice(reason, { suppressBgmRestore });

    if (id !== null && id !== undefined) {
      sound.stop(id);
    } else if (sound.playing()) {
      sound.stop();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.hasHowler) {
      Howler.mute(this.isMuted);
    }
    localStorage.setItem("ee_muted", this.isMuted);

    if (this.isMuted) {
      this.stopVoice("muted");
    } else if (this.bgmEnabled && this.currentBgmKey && this.hasHowler) {
      this.resumeAudioContext();
      const track = this.bgmTracks[this.currentBgmKey];
      if (track && !track.playing()) {
        track.volume(
          this.getTargetBgmVolume(this.currentBgmKey, this.isVoicePlaying),
        );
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
        track.volume(
          this.getTargetBgmVolume(this.currentBgmKey, this.isVoicePlaying),
        );
        if (!track.playing()) track.play();
      } else {
        track.pause();
      }
    }
    return this.bgmEnabled;
  }
}

window.soundFX = new SoundController();
