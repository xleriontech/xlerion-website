/* Tiny WebAudio synth — every sound is generated, no audio files.
   Off by default; turned on from the HUD equaliser button. */
class SoundEngine {
  ctx = null;
  master = null;
  ambient = null;
  enabled = false;

  ensure() {
    if (!this.ctx) {
      const AC =
        window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  setEnabled(on) {this.enabled = on;
    if (on) {
      this.ensure();
      this.startAmbient();
    } else {this.stopAmbient();
    }
  }

  tone(freq, dur, type = "sine", gain = 0.06, when = 0, slideTo) {const ctx = this.ctx;
    if (!ctx || !this.master || !this.enabled) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  noise(dur, gain = 0.15) {const ctx = this.ctx;
    if (!ctx || !this.master || !this.enabled) return;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    const g = ctx.createGain();
    g.gain.value = gain;
    src.connect(filter).connect(g).connect(this.master);
    src.start();
  }

  play(name) {if (!this.enabled) return;
    switch (name) {
      case "click":
        this.tone(880, 0.06, "square", 0.025, 0, 1320);
        break;
      case "hover":
        this.tone(1600, 0.03, "sine", 0.012);
        break;
      case "open":
        this.tone(420, 0.14, "sine", 0.05, 0, 840);
        break;
      case "close":
        this.tone(840, 0.14, "sine", 0.05, 0, 420);
        break;
      case "unlock":
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.38, "triangle", 0.07, i * 0.085));
        break;
      case "coin":
        this.tone(988, 0.08, "square", 0.035);
        this.tone(1319, 0.28, "square", 0.035, 0.08);
        break;
      case "crash":
        this.noise(0.55, 0.22);
        this.tone(140, 0.5, "sawtooth", 0.05, 0, 40);
        break;
      case "start":
        this.tone(220, 0.45, "sawtooth", 0.035, 0, 880);
        break;
      case "deny":
        this.tone(190, 0.14, "square", 0.045);
        this.tone(140, 0.26, "square", 0.045, 0.15);
        break;
    }
  }

  /* warm, slow drone: detuned oscillators through a breathing low-pass */
  startAmbient() {const ctx = this.ctx;
    if (!ctx || !this.master || this.ambient) return;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, ctx.currentTime);
    out.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 2.5);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 520;
    filter.Q.value = 0.8;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain).connect(filter.frequency);
    const oscs = [55, 82.41, 110, 164.81].map((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 ? "triangle" : "sawtooth";
      o.frequency.value = f;
      o.detune.value = (i - 1.5) * 7;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.5 : 0.22;
      o.connect(g).connect(filter);
      o.start();
      return o;
    });
    filter.connect(out).connect(this.master);
    lfo.start();
    this.ambient = {stop: () => {
        const t = ctx.currentTime;
        out.gain.cancelScheduledValues(t);
        out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), t);
        out.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
        window.setTimeout(() => {
          oscs.forEach((o) => o.stop());
          lfo.stop();
          out.disconnect();
        }, 800);
      } };
  }

  stopAmbient() {this.ambient?.stop();
    this.ambient = null;
  }
}

export const sound = new SoundEngine();
