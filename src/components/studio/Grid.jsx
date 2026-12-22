import { TRACKS } from '../../audio/pattern'
import css from './Grid.module.css'
export default function Grid({ state, step, dispatch }) {
  return (
    <div className={css.scroll}>
      {TRACKS.map(([id, label]) => (
        <div key={id} className={css.row}>
          <span>{label}</span>
          <button aria-label={`Вимкнути: ${label}`} aria-pressed={state.muted.includes(id)} onClick={() => dispatch({ type: 'mute', track: id })}>M</button>
          <button aria-label={`Соло: ${label}`} aria-pressed={state.solo === id} onClick={() => dispatch({ type: 'solo', track: id })}>S</button>
          {[...state.pattern.tracks[id]].map((v, i) => (
            <button key={i} className={`${css.pad} ${i === step ? css.now : ''} ${i % 4 ? '' : css.beat}`} aria-label={`${label}, крок ${i + 1}`} aria-pressed={v === 'x'} onClick={() => dispatch({ type: 'step', track: id, index: i })} />
          ))}
        </div>
      ))}
    </div>
  )
}
