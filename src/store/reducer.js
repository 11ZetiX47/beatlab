import { clampBpm, emptyTracks, toggleStep } from '../audio/pattern'
export const initial = { pattern: { name: 'Мій біт', genre: 'Власні', bpm: 120, tracks: emptyTracks() }, saved: [], favorites: [], muted: [], solo: null, volume: 0.8 }
const flip = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
export function reducer(state, a) {
  const edit = (patch) => ({ ...state, pattern: { ...state.pattern, ...patch } })
  switch (a.type) {
    case 'step': return edit({ tracks: { ...state.pattern.tracks, [a.track]: toggleStep(state.pattern.tracks[a.track], a.index) } })
    case 'bpm': return edit({ bpm: clampBpm(a.value) })
    case 'name': return edit({ name: a.value })
    case 'clear': return edit({ tracks: emptyTracks() })
    case 'volume': return { ...state, volume: Number(a.value) }
    case 'mute': return { ...state, muted: flip(state.muted, a.track) }
    case 'solo': return { ...state, solo: state.solo === a.track ? null : a.track }
    case 'load': return { ...state, pattern: { ...a.pattern } }
    case 'add': return { ...state, saved: [...state.saved, { ...a.pattern, id: a.id }] }
    case 'remove': return { ...state, saved: state.saved.filter((p) => p.id !== a.id), favorites: state.favorites.filter((x) => x !== a.id) }
    case 'favorite': return { ...state, favorites: flip(state.favorites, a.id) }
    default: return state
  }
}
