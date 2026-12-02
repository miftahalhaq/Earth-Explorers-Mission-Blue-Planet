class SoundController {
  constructor() {
    this.isMuted = localStorage.getItem('ee_muted') === 'true';
    this.bgmEnabled = localStorage.getItem('ee_bgm') !== 'false';
    this.currentBgmKey = null;
    this.audioUnlocked = false;
    this.hasHowler = typeof Howl !== 'undefined';

    if (!this.hasHowler) {
      this.bgmTracks = {};
      this.sfx = {};
      return;
    }

    this.bgmTracks = {
      lobby: new Howl({
        src: ['assets/audio/bgm/cyber-space-ambient.mp3'],
        html5: true,
        loop: true,
        volume: 0.35
      }),
      mission: new Howl({
        src: ['assets/audio/bgm/playful-sci-fi-gameplay.mp3'],
        html5: true,
        loop: true,
        volume: 0.30
      })
    };

    this.sfx = {
      click: new Howl({
        src: ['assets/audio/sfx/ui-click.mp3'],
        volume: 0.65
      }),
      glitch: new Howl({
        src: ['assets/audio/sfx/spark-glitch.mp3'],
        volume: 0.75
      }),
      grab: new Howl({
        src: ['assets/audio/sfx/card-grab.mp3'],
        volume: 0.60
      }),
      place: new Howl({
        src: ['assets/audio/sfx/card-place.mp3'],
        volume: 0.70
      }),
      cartridge: new Howl({
        src: ['assets/audio/sfx/cartridge-slot.mp3'],
        volume: 0.85
      }),
      success: new Howl({
        src: ['assets/audio/sfx/success-ding.mp3'],
        volume: 0.80
      }),
      wrong: new Howl({
        src: ['assets/audio/sfx/wrong-bloop.mp3'],
        volume: 0.60
      }),
      typing: new Howl({
        src: ['assets/audio/sfx/typing-text.mp3'],
        volume: 0.25
      })
    };

    Howler.mute(this.isMuted);
    this.bindAutoplayUnlock();
  }

  bindAutoplayUnlock() {
    const unlock = () => {
      if (this.audioUnlocked) return;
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

    if (this.currentBgmKey === trackKey) {
      const activeTrack = this.bgmTracks[trackKey];
      if (this.bgmEnabled && !this.isMuted && !activeTrack.playing()) {
        activeTrack.play();
      }
      return;
    }

    if (this.currentBgmKey && this.bgmTracks[this.currentBgmKey]) {
      const oldTrack = this.bgmTracks[this.currentBgmKey];
      oldTrack.fade(oldTrack.volume(), 0, 500);
      setTimeout(() => oldTrack.stop(), 520);
    }

    this.currentBgmKey = trackKey;
    const nextTrack = this.bgmTracks[trackKey];
    const targetVol = trackKey === 'lobby' ? 0.35 : 0.30;

    if (this.bgmEnabled && !this.isMuted) {
      nextTrack.volume(0);
      nextTrack.play();
      nextTrack.fade(0, targetVol, 600);
    }
  }

  playSfx(sfxKey) {
    if (!this.hasHowler || this.isMuted || !this.sfx[sfxKey]) return;
    this.sfx[sfxKey].play();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.hasHowler) {
      Howler.mute(this.isMuted);
    }
    localStorage.setItem('ee_muted', this.isMuted);

    if (!this.isMuted && this.bgmEnabled && this.currentBgmKey && this.hasHowler) {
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
      const track = this.bgmTracks[this.currentBgmKey];
      if (this.bgmEnabled && !this.isMuted) {
        track.play();
      } else {
        track.pause();
      }
    }
    return this.bgmEnabled;
  }
}

window.soundFX = new SoundController();