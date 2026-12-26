/**
 * Gentle ambient Raga Yaman-inspired Web Audio API synthesizer.
 * Plays a warm tanpura drone (Sa-Pa-Sa) with soft plucked harmonic notes
 * so background music works cleanly with zero broken external audio links.
 * If a custom royalty-free audioUrl is configured in weddingConfig.music.audioUrl,
 * the MusicPlayer component will play that HTMLAudioElement instead.
 */

class AmbientWeddingAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private playing = false;

  // Raga Yaman inspired frequencies (Sa = C3/C4/C5, Ga = E, Ma# = F#, Pa = G, Dha = A, Ni = B)
  private readonly scaleNotes = [
    261.63, // Sa
    293.66, // Re
    329.63, // Ga
    369.99, // Ma Tivra
    392.0,  // Pa
    440.0,  // Dha
    493.88, // Ni
    523.25, // Sa'
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  public start(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.playing) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.8);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(1100, ctx.currentTime);
    lowpass.Q.setValueAtTime(0.9, ctx.currentTime);

    lowpass.connect(master);
    master.connect(ctx.destination);
    this.masterGain = master;

    // Warm tanpura drone: Sa (C3), Pa (G3), Sa (C4)
    const droneFreqs = [
      { freq: 130.81, gain: 0.22, type: 'triangle' as OscillatorType },
      { freq: 196.0, gain: 0.14, type: 'sine' as OscillatorType },
      { freq: 261.63, gain: 0.08, type: 'sine' as OscillatorType },
    ];

    this.droneOscs = droneFreqs.map(({ freq, gain, type }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Gentle breathing LFO for organic tanpura shimmer
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.18 + Math.random() * 0.12, ctx.currentTime);
      lfoGain.gain.setValueAtTime(gain * 0.28, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      lfo.start();

      g.gain.setValueAtTime(gain, ctx.currentTime);
      osc.connect(g);
      g.connect(lowpass);
      osc.start();
      return osc;
    });

    // Soft plucked pentatonic/Yaman notes every few seconds
    const playSoftNote = () => {
      if (!this.ctx || !this.masterGain || !this.playing) return;
      const now = this.ctx.currentTime;
      const note =
        this.scaleNotes[Math.floor(Math.random() * this.scaleNotes.length)];
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.16, now + 0.18);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      osc.connect(noteGain);
      noteGain.connect(lowpass);
      osc.start(now);
      osc.stop(now + 3.5);
    };

    this.playing = true;
    playSoftNote();
    this.chimeTimer = window.setInterval(() => {
      if (Math.random() > 0.2) playSoftNote();
    }, 2800);
  }

  public stop(): void {
    if (!this.playing) return;
    this.playing = false;

    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }

    const ctx = this.ctx;
    const master = this.masterGain;
    const oscs = this.droneOscs;
    this.droneOscs = [];
    this.masterGain = null;

    if (ctx && master) {
      const now = ctx.currentTime;
      try {
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
        master.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      } catch {
        // Ignore fade race
      }
      window.setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // Already stopped
          }
        });
      }, 900);
    }
  }
}

export const ambientWeddingAudio = new AmbientWeddingAudio();
