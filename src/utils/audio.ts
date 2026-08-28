// Web Audio Synth for Kerala Night Ambience & 8-Bit Retro FX

class SoundManager {
  private ctx: AudioContext | null = null;
  private isAmbiencePlaying: boolean = false;
  private noiseNode: AudioNode | null = null;
  private oscillatorNode: OscillatorNode | null = null;
  private gainNode: GainNode | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play retro 8-bit click / blip sound
  public playBlip(freq: number = 520, type: OscillatorType = 'square') {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.12);
    } catch {
      // Audio might be blocked by browser policy
    }
  }

  // Play radio beep / telemetry chirp for Fishers Radio
  public playRadioChirp() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, this.ctx.currentTime);
      osc.frequency.setValueAtTime(1760, this.ctx.currentTime + 0.05);
      osc.frequency.setValueAtTime(1320, this.ctx.currentTime + 0.1);

      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch {
      // Audio catch
    }
  }

  // Toggle ambient backwater drone / water ripple synth
  public toggleAmbience(enabled: boolean) {
    try {
      this.initCtx();
      if (!this.ctx) return;

      if (!enabled) {
        if (this.gainNode) {
          this.gainNode.gain.setTargetAtTime(0, this.ctx.currentTime, 0.5);
          setTimeout(() => {
            if (this.oscillatorNode) {
              this.oscillatorNode.stop();
              this.oscillatorNode.disconnect();
              this.oscillatorNode = null;
            }
          }, 600);
        }
        this.isAmbiencePlaying = false;
        return;
      }

      if (this.isAmbiencePlaying) return;

      // Gentle warm drone + gentle harmonic wave
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(108, this.ctx.currentTime); // 108Hz grounding frequency

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 1.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      this.oscillatorNode = osc;
      this.gainNode = gain;
      this.isAmbiencePlaying = true;
    } catch {
      // Audio catch
    }
  }
}

export const soundFx = new SoundManager();
