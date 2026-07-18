class AudioSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private humOsc: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  private noiseNode: AudioWorkletNode | ScriptProcessorNode | null = null;
  private isMuted: boolean = true;
  private isHumPlaying: boolean = false;

  constructor() {
    // AudioContext will be initialized on first user interaction due to browser autoplay policies
  }

  private init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.4, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const targetGain = mute ? 0 : 0.4;
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.3);

    if (!mute && !this.isHumPlaying) {
      this.startHospitalHum();
    } else if (mute && this.isHumPlaying) {
      this.stopHospitalHum();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playFootstep() {
    this.init();
    if (!this.ctx || this.isMuted || !this.masterGain) return;

    // A low frequency thud for clinical footsteps
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.15);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(100, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, this.ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.16);
  }

  public playMonitorBeep() {
    this.init();
    if (!this.ctx || this.isMuted || !this.masterGain) return;

    // Classic 1000Hz clean hospital monitor beep
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(950, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 0.01);
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.13);
  }

  public playPrinterHum() {
    this.init();
    if (!this.ctx || this.isMuted || !this.masterGain) return;

    // Simulates a printer churn using a noise band and high frequency oscillator modulation
    const duration = 0.5;
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Populate with white noise
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);
    filter.Q.setValueAtTime(2.0, this.ctx.currentTime);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0, this.ctx.currentTime);
    noiseGain.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 0.05);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    // Modulate filter frequency with a low-frequency oscillator
    osc.frequency.setValueAtTime(25, this.ctx.currentTime);
    oscGain.gain.setValueAtTime(200, this.ctx.currentTime);

    osc.connect(oscGain);
    oscGain.connect(filter.frequency);
    
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    osc.start(this.ctx.currentTime);
    noise.start(this.ctx.currentTime);

    osc.stop(this.ctx.currentTime + duration);
    noise.stop(this.ctx.currentTime + duration);
  }

  public playApprovalBeep() {
    this.init();
    if (!this.ctx || this.isMuted || !this.masterGain) return;

    // Elegant double beep check (success audio feedback)
    const t = this.ctx.currentTime;
    
    // First beep
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.frequency.setValueAtTime(1200, t);
    gain1.gain.setValueAtTime(0.0, t);
    gain1.gain.linearRampToValueAtTime(0.06, t + 0.01);
    gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc1.connect(gain1);
    gain1.connect(this.masterGain);
    osc1.start(t);
    osc1.stop(t + 0.09);

    // Second beep (slightly higher pitch, slightly delayed)
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.frequency.setValueAtTime(1600, t + 0.08);
    gain2.gain.setValueAtTime(0.0, t + 0.08);
    gain2.gain.linearRampToValueAtTime(0.06, t + 0.09);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc2.connect(gain2);
    gain2.connect(this.masterGain);
    osc2.start(t + 0.08);
    osc2.stop(t + 0.21);
  }

  public startHospitalHum() {
    this.init();
    if (!this.ctx || this.isMuted || !this.masterGain || this.isHumPlaying) return;

    // Deep low frequency room hum (sine wave at 55Hz + lowpass filtered white noise)
    this.humOsc = this.ctx.createOscillator();
    this.humGain = this.ctx.createGain();
    
    this.humOsc.type = 'sine';
    this.humOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note - deep hum

    this.humGain.gain.setValueAtTime(0.0, this.ctx.currentTime);
    this.humGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 1.0); // slow fade-in

    this.humOsc.connect(this.humGain);
    this.humGain.connect(this.masterGain);
    this.humOsc.start(this.ctx.currentTime);
    this.isHumPlaying = true;
  }

  public stopHospitalHum() {
    if (!this.ctx || !this.humOsc || !this.humGain) {
      this.isHumPlaying = false;
      return;
    }

    try {
      const currentGain = this.humGain.gain.value;
      this.humGain.gain.setValueAtTime(currentGain, this.ctx.currentTime);
      this.humGain.gain.linearRampToValueAtTime(0.0, this.ctx.currentTime + 0.5);
      
      const oscToStop = this.humOsc;
      setTimeout(() => {
        try {
          oscToStop.stop();
        } catch (e) {}
      }, 600);
    } catch (e) {}

    this.humOsc = null;
    this.humGain = null;
    this.isHumPlaying = false;
  }
}

// Export a singleton instance
export const audioSynth = new AudioSynth();
