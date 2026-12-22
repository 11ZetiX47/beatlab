function envelope(ctx, out, time, level, length) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(level, time)
  gain.gain.exponentialRampToValueAtTime(0.001, time + length)
  gain.connect(out)
  return gain
}
function tone(ctx, out, time, type, from, to, level, length) {
  const osc = ctx.createOscillator()
  osc.type = type
  osc.frequency.setValueAtTime(from, time)
  osc.frequency.exponentialRampToValueAtTime(to, time + length)
  osc.connect(envelope(ctx, out, time, level, length))
  osc.start(time)
  osc.stop(time + length)
}
function noise(ctx, out, time, frequency, level, length) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  source.buffer = buffer
  filter.type = 'highpass'
  filter.frequency.value = frequency
  source.connect(filter)
  filter.connect(envelope(ctx, out, time, level, length))
  source.start(time)
}
export const voices = {
  kick: (c, o, t) => tone(c, o, t, 'sine', 150, 40, 1, 0.35),
  snare: (c, o, t) => { noise(c, o, t, 1500, 0.7, 0.18); tone(c, o, t, 'triangle', 220, 120, 0.4, 0.1) },
  hat: (c, o, t) => noise(c, o, t, 7000, 0.35, 0.05),
  clap: (c, o, t) => [0, 0.012, 0.024].forEach((d) => noise(c, o, t + d, 1100, 0.45, 0.1)),
  bass: (c, o, t) => tone(c, o, t, 'sawtooth', 58, 52, 0.35, 0.22),
}
