// Web Audio API Sound Synthesizer for GTA Portfolio Effects & Procedural Radio Music

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isMuted: boolean = false;
  private activeMusicOscillators: { stop: () => void }[] = [];
  private currentRadioStation: string | null = null;
  private isRadioPlaying: boolean = false;

  private gunSounds: HTMLAudioElement[] = [];
  private currentGunSound = 0;

  constructor() {
    this.gunSounds = [
      new Audio('/gun-silencer.mp3'),
      new Audio('/silencer-gunshot-lucky.mp3')
    ];
    this.gunSounds.forEach(s => {
      s.preload = 'auto';
      s.volume = 0.5;
    });
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.gain.value = 0.3;
      this.sfxGain.gain.value = 0.5;

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(muted ? 0 : 1, this.ctx.currentTime);
    }
  }

  public getMuted() {
    return this.isMuted;
  }

  public setVolume(volume: number) {
    this.initCtx();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : volume, this.ctx.currentTime);
    }
  }

  // --- SFX EFFECTS ---

  // Button Click / Weapon Switch
  public playClick() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  // AWM / Heavy Sniper Shot — Big boom, supersonic crack, long reverb tail
  public playGunshot() {
    if (this.isMuted) return;
    const sound = this.gunSounds[this.currentGunSound];
    // Clone node to allow rapid playback
    const clone = sound.cloneNode() as HTMLAudioElement;
    clone.volume = this.masterGain && this.ctx ? this.masterGain.gain.value * 0.5 : 0.5;
    clone.play().catch(() => {});
    
    // Alternate sound
    this.currentGunSound = this.currentGunSound === 0 ? 1 : 0;
  }

  // Cash Register Cha-Ching
  public playCashRegister() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const frequencies = [987.77, 1318.51, 1567.98, 1975.53];

    frequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);

      gain.gain.setValueAtTime(0, now + idx * 0.04);
      gain.gain.linearRampToValueAtTime(0.3, now + idx * 0.04 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.3);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.3);
    });
  }

  // Mission Passed GTA Fanfare
  public playMissionPassed() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const notes = [
      { f: 293.66, t: 0, d: 0.15 },
      { f: 349.23, t: 0.15, d: 0.15 },
      { f: 392.00, t: 0.3, d: 0.15 },
      { f: 440.00, t: 0.45, d: 0.2 },
      { f: 523.25, t: 0.65, d: 0.25 },
      { f: 587.33, t: 0.9, d: 0.8 },
    ];

    notes.forEach(note => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(note.f, now + note.t);

      gain.gain.setValueAtTime(0, now + note.t);
      gain.gain.linearRampToValueAtTime(0.4, now + note.t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + note.t + note.d);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + note.t);
      osc.stop(now + note.t + note.d);
    });
  }

  // Police Siren Flash SFX
  public playSiren() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.linearRampToValueAtTime(1100, now + 0.3);
    osc.frequency.linearRampToValueAtTime(600, now + 0.6);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.65);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.65);
  }

  // Radio Station Tuning Static White Noise
  public playRadioTuning() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.25;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1200;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(now);
  }

  // --- PROCEDURAL GTA RADIO STATIONS (much better music) ---

  public stopRadio() {
    this.activeMusicOscillators.forEach(item => item.stop());
    this.activeMusicOscillators = [];
    this.isRadioPlaying = false;
    this.currentRadioStation = null;
  }

  // Helper: create a hi-hat sound
  private playHiHat(time: number, volume: number = 0.08) {
    if (!this.ctx || !this.musicGain) return;
    const bufLen = this.ctx.sampleRate * 0.03;
    const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 3);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 7000;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.03);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.musicGain);
    src.start(time);
  }

  // Helper: create a snare sound
  private playSnare(time: number, volume: number = 0.2) {
    if (!this.ctx || !this.musicGain) return;
    const bufLen = this.ctx.sampleRate * 0.1;
    const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 2);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2500;
    bp.Q.value = 0.8;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.musicGain);
    src.start(time);
    // Add tonal body
    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.frequency.setValueAtTime(200, time);
    osc.frequency.exponentialRampToValueAtTime(80, time + 0.05);
    og.gain.setValueAtTime(volume * 0.6, time);
    og.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
    osc.connect(og);
    og.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.06);
  }

  // Helper: play a sustained pad chord
  private playPadChord(time: number, freqs: number[], dur: number, vol: number = 0.06) {
    if (!this.ctx || !this.musicGain) return;
    freqs.forEach(f => {
      if (!this.ctx || !this.musicGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      // Gentle fade in/out
      g.gain.setValueAtTime(0, time);
      g.gain.linearRampToValueAtTime(vol, time + dur * 0.15);
      g.gain.setValueAtTime(vol, time + dur * 0.7);
      g.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + dur);
    });
  }

  public playRadioStation(stationId: string) {
    this.initCtx();
    this.stopRadio();
    this.playRadioTuning();

    this.currentRadioStation = stationId;
    this.isRadioPlaying = true;

    if (!this.ctx || !this.musicGain) return;

    let isRunning = true;
    const timerIds: number[] = [];

    const playBeatLoop = () => {
      if (!isRunning || !this.ctx || !this.musicGain) return;

      // Station-specific tempos and note progressions
      const config: Record<string, { tempo: number; bassType: OscillatorType; chords: number[][]; bassNotes: number[]; leadScale: number[]; hasArp: boolean; padVol: number }> = {
        synthwave: {
          tempo: 110,
          bassType: 'sawtooth',
          // Am - F - C - G progression (nice dark wave feel)
          chords: [
            [220, 277.18, 329.63],   // Am
            [174.61, 220, 261.63],     // F
            [261.63, 329.63, 392],     // C
            [196, 246.94, 293.66]      // G
          ],
          bassNotes: [110, 110, 87.31, 87.31, 130.81, 130.81, 98, 98],
          leadScale: [440, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880],
          hasArp: true,
          padVol: 0.05
        },
        hiphop: {
          tempo: 85,
          bassType: 'triangle',
          // Cm - Ab - Eb - Bb (dark trap vibe)
          chords: [
            [130.81, 155.56, 196],       // Cm
            [103.83, 130.81, 155.56],    // Ab
            [155.56, 196, 233.08],       // Eb  
            [116.54, 146.83, 174.61]     // Bb
          ],
          bassNotes: [65.41, 65.41, 51.91, 51.91, 77.78, 77.78, 58.27, 58.27],
          leadScale: [261.63, 293.66, 311.13, 349.23, 392, 415.30, 466.16, 523.25],
          hasArp: false,
          padVol: 0.04
        },
        rock: {
          tempo: 128,
          bassType: 'square',
          // Em - C - G - D (power anthem)
          chords: [
            [164.81, 196, 246.94],     // Em
            [130.81, 164.81, 196],     // C
            [196, 246.94, 293.66],     // G
            [146.83, 184.99, 220]      // D
          ],
          bassNotes: [82.41, 82.41, 65.41, 65.41, 98, 98, 73.42, 73.42],
          leadScale: [329.63, 369.99, 392, 440, 493.88, 523.25, 587.33, 659.25],
          hasArp: false,
          padVol: 0.03
        },
        pop: {
          tempo: 118,
          bassType: 'triangle',
          // C - G - Am - F (classic pop)
          chords: [
            [261.63, 329.63, 392],     // C
            [196, 246.94, 293.66],     // G
            [220, 261.63, 329.63],     // Am
            [174.61, 220, 261.63]      // F
          ],
          bassNotes: [130.81, 130.81, 98, 98, 110, 110, 87.31, 87.31],
          leadScale: [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5],
          hasArp: true,
          padVol: 0.05
        }
      };

      const station = config[stationId] || config.synthwave;
      const stepTime = 60 / station.tempo / 4; // 16th note duration
      let step = 0;
      let bar = 0;

      const scheduleStep = () => {
        if (!isRunning || !this.ctx || !this.musicGain) return;
        const now = this.ctx.currentTime;
        const beatInBar = step % 16; // 16 steps per bar (16th notes)

        // Every 16 steps = 1 bar, advance chord
        if (beatInBar === 0) {
          bar = (bar + 1) % station.chords.length;
          // Play pad chord for the whole bar
          this.playPadChord(now, station.chords[bar], stepTime * 16, station.padVol);
        }

        // KICK on beats 1, 5, 9, 13 (every quarter note)
        if (beatInBar % 4 === 0) {
          const kickOsc = this.ctx.createOscillator();
          const kickGain = this.ctx.createGain();
          kickOsc.frequency.setValueAtTime(160, now);
          kickOsc.frequency.exponentialRampToValueAtTime(35, now + 0.12);
          kickGain.gain.setValueAtTime(0.4, now);
          kickGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
          kickOsc.connect(kickGain);
          kickGain.connect(this.musicGain);
          kickOsc.start(now);
          kickOsc.stop(now + 0.15);
        }

        // SNARE on beats 5 and 13 (beats 2 and 4)
        if (beatInBar === 4 || beatInBar === 12) {
          this.playSnare(now, 0.15);
        }

        // HI-HAT pattern — every other 16th for groove
        if (beatInBar % 2 === 0) {
          this.playHiHat(now, 0.06);
        }
        // Open hat on off-beats for synthwave/pop
        if ((stationId === 'synthwave' || stationId === 'pop') && beatInBar % 4 === 2) {
          this.playHiHat(now, 0.04);
        }

        // BASS line — plays on every other 16th note
        if (beatInBar % 2 === 0) {
          const bassIdx = Math.floor(beatInBar / 2) % station.bassNotes.length;
          const bassOsc = this.ctx.createOscillator();
          const bassGain = this.ctx.createGain();
          bassOsc.type = station.bassType;
          bassOsc.frequency.setValueAtTime(station.bassNotes[bassIdx], now);

          // Lowpass the bass for warmth
          const bassLP = this.ctx.createBiquadFilter();
          bassLP.type = 'lowpass';
          bassLP.frequency.value = stationId === 'synthwave' ? 600 : 400;

          bassGain.gain.setValueAtTime(0.18, now);
          bassGain.gain.exponentialRampToValueAtTime(0.01, now + stepTime * 1.8);

          bassOsc.connect(bassLP);
          bassLP.connect(bassGain);
          bassGain.connect(this.musicGain);
          bassOsc.start(now);
          bassOsc.stop(now + stepTime * 1.8);
        }

        // LEAD / ARP — melodic content on certain steps
        if (station.hasArp && (beatInBar % 3 === 1 || beatInBar === 7 || beatInBar === 15)) {
          const noteIdx = (step + bar * 3) % station.leadScale.length;
          const leadOsc = this.ctx.createOscillator();
          const leadGain = this.ctx.createGain();
          leadOsc.type = 'sine';
          leadOsc.frequency.setValueAtTime(station.leadScale[noteIdx], now);

          // Detune slightly for richness
          const leadOsc2 = this.ctx.createOscillator();
          const leadGain2 = this.ctx.createGain();
          leadOsc2.type = 'sine';
          leadOsc2.frequency.setValueAtTime(station.leadScale[noteIdx] * 1.003, now);

          leadGain.gain.setValueAtTime(0.08, now);
          leadGain.gain.exponentialRampToValueAtTime(0.001, now + stepTime * 2);
          leadGain2.gain.setValueAtTime(0.06, now);
          leadGain2.gain.exponentialRampToValueAtTime(0.001, now + stepTime * 2);

          leadOsc.connect(leadGain);
          leadGain.connect(this.musicGain);
          leadOsc2.connect(leadGain2);
          leadGain2.connect(this.musicGain);

          leadOsc.start(now);
          leadOsc.stop(now + stepTime * 2);
          leadOsc2.start(now);
          leadOsc2.stop(now + stepTime * 2);
        }

        // Hip-hop has a different melodic feel — sparse piano-like hits
        if (stationId === 'hiphop' && (beatInBar === 0 || beatInBar === 6 || beatInBar === 10)) {
          const noteIdx = (bar * 2 + Math.floor(beatInBar / 6)) % station.leadScale.length;
          const pianoOsc = this.ctx.createOscillator();
          const pianoGain = this.ctx.createGain();
          pianoOsc.type = 'triangle';
          pianoOsc.frequency.setValueAtTime(station.leadScale[noteIdx], now);
          pianoGain.gain.setValueAtTime(0.1, now);
          pianoGain.gain.exponentialRampToValueAtTime(0.001, now + stepTime * 4);
          pianoOsc.connect(pianoGain);
          pianoGain.connect(this.musicGain);
          pianoOsc.start(now);
          pianoOsc.stop(now + stepTime * 4);
        }

        // Rock has power chord stabs
        if (stationId === 'rock' && (beatInBar === 0 || beatInBar === 8)) {
          const chord = station.chords[bar];
          chord.forEach(f => {
            if (!this.ctx || !this.musicGain) return;
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.type = 'sawtooth';
            o.frequency.value = f;
            g.gain.setValueAtTime(0.06, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + stepTime * 6);
            o.connect(g);
            g.connect(this.musicGain);
            o.start(now);
            o.stop(now + stepTime * 6);
          });
        }

        step++;
      };

      const intervalId = window.setInterval(scheduleStep, stepTime * 1000);
      timerIds.push(intervalId);
    };

    playBeatLoop();

    this.activeMusicOscillators.push({
      stop: () => {
        isRunning = false;
        timerIds.forEach(id => clearInterval(id));
      }
    });
  }

  public getIsRadioPlaying() {
    return this.isRadioPlaying;
  }

  public getCurrentRadioStation() {
    return this.currentRadioStation;
  }
}

export const soundEngine = new SoundEngine();
