export type RestSoundStyle = 'chime' | 'click' | 'bell' | 'silent';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  return sharedAudioCtx;
}

/**
 * Call synchronously inside user interaction handlers (Done button / Start Rest button / Test Alarm)
 * so mobile and desktop browsers unlock AudioContext for the end-of-rest alarm.
 */
export function unlockRestAudioContext(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    // Play a 1-sample silent buffer inside the user gesture to lock-in audio playback on iOS/Android
    const buffer = ctx.createBuffer(1, 1, ctx.sampleRate || 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // Audio optional in restricted environments
  }
}

function createLoudMasterStage(ctx: AudioContext): AudioNode {
  // Master gain + dynamics compressor maximizer for maximum clean loudness without harsh clipping
  const preGain = ctx.createGain();
  preGain.gain.setValueAtTime(1.85, ctx.currentTime);

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-14, ctx.currentTime);
  compressor.knee.setValueAtTime(8, ctx.currentTime);
  compressor.ratio.setValueAtTime(10, ctx.currentTime);
  compressor.attack.setValueAtTime(0.002, ctx.currentTime);
  compressor.release.setValueAtTime(0.12, ctx.currentTime);

  const makeupGain = ctx.createGain();
  makeupGain.gain.setValueAtTime(1.35, ctx.currentTime);

  preGain.connect(compressor);
  compressor.connect(makeupGain);
  makeupGain.connect(ctx.destination);
  return preGain;
}

function scheduleFiveRings(ctx: AudioContext, style: RestSoundStyle): void {
  const master = createLoudMasterStage(ctx);
  const now = ctx.currentTime + 0.01;
  const ringOffsets = [0, 0.42, 0.84, 1.26, 1.68]; // 5 clear rings

  if (style === 'click') {
    ringOffsets.forEach((offset) => {
      const strikeOsc = ctx.createOscillator();
      const bodyOsc = ctx.createOscillator();
      const strikeGain = ctx.createGain();
      const bodyGain = ctx.createGain();

      strikeOsc.type = 'square';
      strikeOsc.frequency.setValueAtTime(2200, now + offset);
      strikeOsc.frequency.exponentialRampToValueAtTime(880, now + offset + 0.07);

      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(1320, now + offset);

      strikeGain.gain.setValueAtTime(0.001, now + offset);
      strikeGain.gain.linearRampToValueAtTime(0.95, now + offset + 0.004);
      strikeGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);

      bodyGain.gain.setValueAtTime(0.001, now + offset);
      bodyGain.gain.linearRampToValueAtTime(0.85, now + offset + 0.005);
      bodyGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);

      strikeOsc.connect(strikeGain);
      bodyOsc.connect(bodyGain);
      strikeGain.connect(master);
      bodyGain.connect(master);

      strikeOsc.start(now + offset);
      bodyOsc.start(now + offset);
      strikeOsc.stop(now + offset + 0.17);
      bodyOsc.stop(now + offset + 0.17);
    });
    return;
  }

  if (style === 'chime') {
    // 5 loud high-visibility chime rings (alternating bright gym chord partials)
    const freqs = [1046.5, 1318.51, 1567.98, 1318.51, 1567.98]; // C6-E6-G6-E6-G6
    ringOffsets.forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const harmGain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freqs[idx], now + offset);
      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(freqs[idx] * 2, now + offset);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.95, now + offset + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.36);

      harmGain.gain.setValueAtTime(0.001, now + offset);
      harmGain.gain.linearRampToValueAtTime(0.55, now + offset + 0.008);
      harmGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.28);

      osc.connect(gain);
      harmonic.connect(harmGain);
      gain.connect(master);
      harmGain.connect(master);

      osc.start(now + offset);
      harmonic.start(now + offset);
      osc.stop(now + offset + 0.38);
      harmonic.stop(now + offset + 0.3);
    });
    return;
  }

  // 'bell' (Default): 5 loud, sharp metallic gym timer bell rings engineered to cut through gym noise
  ringOffsets.forEach((offset) => {
    const fundamental = ctx.createOscillator();
    const brightPartial = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const clapper = ctx.createOscillator();

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    const g3 = ctx.createGain();
    const gStrike = ctx.createGain();

    fundamental.type = 'triangle';
    fundamental.frequency.setValueAtTime(1046.5, now + offset); // C6 loud core
    brightPartial.type = 'sine';
    brightPartial.frequency.setValueAtTime(2093.0, now + offset); // C7 octave shimmer
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(2793.83, now + offset); // Metallic bell partial
    clapper.type = 'square';
    clapper.frequency.setValueAtTime(3135.96, now + offset); // Crisp bell strike attack

    g1.gain.setValueAtTime(0.001, now + offset);
    g1.gain.linearRampToValueAtTime(0.95, now + offset + 0.006);
    g1.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.38);

    g2.gain.setValueAtTime(0.001, now + offset);
    g2.gain.linearRampToValueAtTime(0.65, now + offset + 0.005);
    g2.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.32);

    g3.gain.setValueAtTime(0.001, now + offset);
    g3.gain.linearRampToValueAtTime(0.45, now + offset + 0.004);
    g3.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.22);

    gStrike.gain.setValueAtTime(0.001, now + offset);
    gStrike.gain.linearRampToValueAtTime(0.5, now + offset + 0.002);
    gStrike.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.045);

    fundamental.connect(g1);
    brightPartial.connect(g2);
    overtone.connect(g3);
    clapper.connect(gStrike);

    g1.connect(master);
    g2.connect(master);
    g3.connect(master);
    gStrike.connect(master);

    fundamental.start(now + offset);
    brightPartial.start(now + offset);
    overtone.start(now + offset);
    clapper.start(now + offset);

    fundamental.stop(now + offset + 0.39);
    brightPartial.stop(now + offset + 0.34);
    overtone.stop(now + offset + 0.24);
    clapper.stop(now + offset + 0.055);
  });
}

export function playRestFinishedAlarm(style: RestSoundStyle = 'bell'): void {
  if (style === 'silent') return;

  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      // 5 distinct strong vibration pulses matching the 5 rings
      navigator.vibrate([220, 140, 220, 140, 220, 140, 220, 140, 300]);
    }
  } catch {
    // Vibration optional
  }

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          scheduleFiveRings(ctx, style);
        })
        .catch(() => {});
    } else {
      scheduleFiveRings(ctx, style);
    }
  } catch {
    // Ignore audio errors if blocked
  }
}
