export class AudioEngine {
  constructor() {
    this.enabled = false;
    this.context = null;
    this.master = null;
    this.oscillator = null;
    this.gain = null;
  }

  async toggle() {
    if (!this.enabled) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return false;
      this.context ||= new Context();
      if (this.context.state === "suspended") await this.context.resume();
      this.master ||= this.context.createGain();
      this.master.gain.value = 0.035;
      this.master.connect(this.context.destination);
      this.enabled = true;
      this.startSoftTone();
    } else {
      this.enabled = false;
      if (this.gain && this.context) {
        this.gain.gain.setTargetAtTime(0, this.context.currentTime, 0.15);
      }
    }
    return this.enabled;
  }

  startSoftTone() {
    if (!this.context || !this.enabled) return;
    this.oscillator = this.context.createOscillator();
    this.gain = this.context.createGain();
    this.oscillator.type = "sine";
    this.oscillator.frequency.value = 110;
    this.gain.gain.value = 0.0001;
    this.oscillator.connect(this.gain);
    this.gain.connect(this.master);
    this.oscillator.start();
    this.gain.gain.setTargetAtTime(0.18, this.context.currentTime, 1.5);
  }

  setAmbience() {
    // Reserved for chapter-specific ambience assets.
    // Add licensed/original audio files in assets/audio and map them here.
  }

  destroy() {
    try { this.oscillator?.stop(); } catch {}
    this.context?.close();
  }
}