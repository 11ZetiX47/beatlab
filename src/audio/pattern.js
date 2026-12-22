export const TRACKS = [['kick', 'Бочка'], ['snare', 'Малий'], ['hat', 'Хет'], ['clap', 'Клеп'], ['bass', 'Бас']]
export const STEPS = 16
export const clampBpm = (v) => Math.min(200, Math.max(60, Number(v) || 120))
export const stepDuration = (bpm) => 60 / clampBpm(bpm) / 4
export const emptyTracks = () => Object.fromEntries(TRACKS.map(([id]) => [id, '.'.repeat(STEPS)]))
export const toggleStep = (row, i) => row.slice(0, i) + (row[i] === 'x' ? '.' : 'x') + row.slice(i + 1)
export const audible = (id, muted, solo) => (solo ? solo === id : !muted.includes(id))
export const isPattern = (p) => Boolean(p && typeof p.name === 'string' && p.tracks && TRACKS.every(([id]) => /^[x.]{16}$/.test(p.tracks[id])))
