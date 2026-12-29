// 100% copyright-free Web Audio API Vietnamese pentatonic spring melody & festive SFX synthesizer
// Uses classic Vietnamese pentatonic scale (C5, D5, E5, G5, A5, C6) with plucked đàn tranh / chime envelope

class TetAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.noteIndex = 0;
    // Cheerful traditional Vietnamese spring pentatonic phrase
    this.melody = [
      { freq: 523.25, dur: 0.34 }, // C5
      { freq: 659.25, dur: 0.34 }, // E5
      { freq: 783.99, dur: 0.34 }, // G5
      { freq: 880.0, dur: 0.68 },  // A5
      { freq: 783.99, dur: 0.34 }, // G5
      { freq: 659.25, dur: 0.34 }, // E5
      { freq: 587.33, dur: 0.68 }, // D5
      { freq: 523.25, dur: 0.34 }, // C5
      { freq: 587.33, dur: 0.34 }, // D5
      { freq: 659.25, dur: 0.34 }, // E5
      { freq: 783.99, dur: 0.68 }, // G5
      { freq: 1046.5, dur: 0.5 },  // C6
      { freq: 880.0, dur: 0.34 },  // A5
      { freq: 783.99, dur: 0.68 }, // G5
      { freq: 659.25, dur: 0.34 }, // E5
      { freq: 587.33, dur: 0.34 }, // D5
      { freq: 523.25, dur: 0.9 },  // C5
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playPluck(freq, duration = 0.5, volume = 0.08, type = 'triangle') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.02);
    osc2.stop(now + duration + 0.02);
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const note = this.melody[this.noteIndex % this.melody.length];
    this.playPluck(note.freq, note.dur * 1.4, 0.055, 'triangle');
    if (this.noteIndex % 4 === 0) {
      // Soft bass drone note
      this.playPluck(note.freq / 2, note.dur * 2, 0.025, 'sine');
    }
    this.noteIndex += 1;
    this.timer = setTimeout(() => this.scheduleNext(), note.dur * 1000);
  }

  toggleMusic() {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    } else {
      this.startMusic();
      return true;
    }
  }

  startMusic() {
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNext();
  }

  stopMusic() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  // Festive SFX (lightweight, pleasant chimes)
  playChime() {
    if (!this.isPlaying) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => this.playPluck(f, 0.45, 0.07, 'sine'), idx * 75);
    });
  }

  playPop() {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.12);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }
}

export const tetAudio = new TetAudioEngine();
