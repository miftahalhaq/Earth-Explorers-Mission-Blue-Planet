class SoundController {
  constructor() {
    this.isMuted = localStorage.getItem('ee_muted') === 'true';
    this.bgmEnabled = localStorage.getItem('ee_bgm') !== 'false';
    this.currentBgmKey = null;
    this.currentVoice = null;
    this.audioUnlocked = false;
    this.hasHowler = typeof Howl !== 'undefined';

    if (!this.hasHowler) {
      this.bgmTracks = {};
      this.sfx = {};
      this.voiceLines = {};
      this.voiceReady = {};
      return;
    }

    this.bgmTracks = {
      lobby: new Howl({
        src: ['assets/audio/bgm/cyber-space-ambient.mp3'],
        loop: true,
        volume: 0.42,
        preload: true
      }),
      mission: new Howl({
        src: ['assets/audio/bgm/playful-sci-fi-gameplay.mp3'],
        loop: true,
        volume: 0.38,
        preload: true
      })
    };

    this.sfx = {
      click: new Howl({
        src: ['assets/audio/sfx/ui-click.mp3'],
        volume: 0.75
      }),
      glitch: new Howl({
        src: ['assets/audio/sfx/spark-glitch.mp3'],
        volume: 0.85
      }),
      grab: new Howl({
        src: ['assets/audio/sfx/card-grab.mp3'],
        volume: 0.70
      }),
      place: new Howl({
        src: ['assets/audio/sfx/card-place.mp3'],
        volume: 0.80
      }),
      cartridge: new Howl({
        src: ['assets/audio/sfx/cartridge-slot.mp3'],
        volume: 0.90
      }),
      success: new Howl({
        src: ['assets/audio/sfx/success-ding.mp3'],
        volume: 0.85
      }),
      wrong: new Howl({
        src: ['assets/audio/sfx/wrong-bloop.mp3'],
        volume: 0.70
      }),
      typing: new Howl({
        src: ['assets/audio/sfx/typing-text.mp3'],
        volume: 0.95
      })
    };

    const voiceFileMap = {
      start: 'assets/audio/voice/cosmo-start.mp3',
      intro1: 'assets/audio/voice/cosmo-intro-1.mp3',
      intro2: 'assets/audio/voice/cosmo-intro-2.mp3',
      intro3: 'assets/audio/voice/cosmo-intro-3.mp3',
      dashStart: 'assets/audio/voice/cosmo-dash-start.mp3',
      pod1Intro: 'assets/audio/voice/cosmo-pod1-intro.mp3',
      pod1Clues: 'assets/audio/voice/cosmo-pod1-clues.mp3',
      pod1Win: 'assets/audio/voice/cosmo-pod1-win.mp3',
      pod2Intro: 'assets/audio/voice/cosmo-pod2-intro.mp3',
      pod2Ready: 'assets/audio/voice/cosmo-pod2-ready.mp3',
      pod2Win: 'assets/audio/voice/cosmo-pod2-win.mp3',
      pod3Intro: 'assets/audio/voice/cosmo-pod3-intro.mp3',
      pod3Win: 'assets/audio/voice/cosmo-pod3-win.mp3',
      restored: 'assets/audio/voice/cosmo-restored.mp3',
      quizPass: 'assets/audio/voice/cosmo-quiz-pass.mp3',
      quizFail: 'assets/audio/voice/cosmo-quiz-fail.mp3'
    };

    this.voiceLines = {};
    this.voiceReady = {};

    Object.entries(voiceFileMap).forEach(([key, filePath]) => {
      this.voiceReady[key] = false;
      this.voiceLines[key] = new Howl({
        src: [filePath],
        volume: 1.0,
        preload: true,
        onload: () => {
          this.voiceReady[key] = true;
        },
        onloaderror: () => {
          this.voiceReady[key] = false;
        }
      });
    });

    Howler.mute(this.isMuted);
    this.bindAutoplayUnlock();
  }

  resumeAudioContext() {
    if (typeof Howler !== 'undefined' && Howler.ctx && Howler.ctx.state === 'suspended') {
      Howler.ctx.resume().catch(() => {});
    }
  }

  bindAutoplayUnlock() {
    const unlock = () => {
      this.resumeAudioContext();
      this.audioUnlocked = true;

      if (this.bgmEnabled && !this.isMuted && this.currentBgmKey) {
        const track = this.bgmTracks[this.currentBgmKey];
        if (track && !track.playing()) {
          track.play();
        }
      }

      document.removeEventListener('pointerdown', unlock);
      document.removeEventListener('keydown', unlock);
    };

    document.addEventListener('pointerdown', unlock);
    document.addEventListener('keydown', unlock);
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
    const targetVol = trackKey === 'lobby' ? 0.42 : 0.38;
    nextTrack.volume(targetVol);

    if (this.bgmEnabled && !this.isMuted) {
      nextTrack.play();
    }
  }

  playSfx(sfxKey) {
    if (!this.hasHowler || this.isMuted || !this.sfx[sfxKey]) return;
    this.resumeAudioContext();
    this.sfx[sfxKey].play();
  }

  // Returns true if voice file is loaded and started playing, false if falling back
  playVoice(voiceKey, onEndCallback = null) {
    if (!this.hasHowler || !this.voiceLines[voiceKey] || !this.voiceReady[voiceKey]) {
      return false;
    }

    this.resumeAudioContext();
    this.stopVoice();

    const clip = this.voiceLines[voiceKey];
    this.currentVoice = clip;

    if (typeof onEndCallback === 'function') {
      clip.once('end', onEndCallback);
    }

    if (!this.isMuted) {
      clip.play();
    }
    return true;
  }

  stopVoice() {
    if (this.currentVoice) {
      this.currentVoice.off('end');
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
    localStorage.setItem('ee_muted', this.isMuted);

    if (!this.isMuted && this.bgmEnabled && this.currentBgmKey && this.hasHowler) {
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
    localStorage.setItem('ee_bgm', this.bgmEnabled);

    if (this.currentBgmKey && this.bgmTracks[this.currentBgmKey] && this.hasHowler) {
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