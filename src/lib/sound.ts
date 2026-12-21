"use client";

// Lightweight Web Audio API synthesizer for cheerful kid-friendly backsound & chimes.
// Uses zero external audio files so it works offline and without broken asset links.

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private stepIndex = 0;
  private enabled = true;
  private isPlaying = false;

  // Cheerful C-major pentatonic music-box melody (frequencies in Hz)
  private readonly melody: (number | null)[] = [
    523.25, // C5
    659.25, // E5
    783.99, // G5
    659.25, // E5
    880.0,  // A5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    null,   // brief rest
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.16 : 0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    volume: number,
    type: OscillatorType = "sine",
    delaySec = 0
  ) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Smooth envelope to prevent clicks
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        next ? 0.16 : 0,
        this.ctx.currentTime,
        0.04
      );
    }
    if (!next) {
      this.stopBacksound();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public startBacksound() {
    if (!this.enabled || this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlaying = true;
    const tickMs = 420;

    const playNextNote = () => {
      if (!this.isPlaying || !this.enabled) return;
      const freq = this.melody[this.stepIndex % this.melody.length];
      this.stepIndex += 1;
      if (freq !== null) {
        // Soft marimba-like fundamental + gentle octave shimmer
        this.playTone(freq, 0.38, 0.28, "triangle");
        this.playTone(freq * 0.5, 0.35, 0.1, "sine");
      }
    };

    playNextNote();
    this.loopTimer = window.setInterval(playNextNote, tickMs);
  }

  public stopBacksound() {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public playClick() {
    this.playTone(660, 0.08, 0.22, "sine");
  }

  public playSuccess() {
    this.playTone(523.25, 0.18, 0.25, "triangle", 0);
    this.playTone(659.25, 0.18, 0.25, "triangle", 0.1);
    this.playTone(783.99, 0.3, 0.3, "triangle", 0.2);
  }

  public playBell() {
    this.playTone(783.99, 0.28, 0.3, "sine", 0);
    this.playTone(1046.5, 0.45, 0.32, "sine", 0.18);
  }
}

export const soundEngine = new SoundEngine();
