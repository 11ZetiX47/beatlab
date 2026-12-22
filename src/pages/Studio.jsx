import { useStore } from '../app/store'
import { useSequencer } from '../hooks/useSequencer'
import Grid from '../components/studio/Grid'
export default function Studio() {
  const { state, dispatch } = useStore()
  const { playing, step, toggle } = useSequencer(state)
  return (
    <>
      <h1>Студія</h1>
      <div className="bar">
        <button onClick={toggle}>{playing ? 'Стоп' : 'Грати'}</button>
        <label>Темп {state.pattern.bpm}<input type="range" min="60" max="200" value={state.pattern.bpm} onChange={(e) => dispatch({ type: 'bpm', value: e.target.value })} /></label>
        <label>Гучність<input type="range" min="0" max="1" step="0.05" value={state.volume} onChange={(e) => dispatch({ type: 'volume', value: e.target.value })} /></label>
      </div>
      <Grid state={state} step={step} dispatch={dispatch} />
      <div className="bar">
        <label>Назва<input value={state.pattern.name} onChange={(e) => dispatch({ type: 'name', value: e.target.value })} /></label>
        <button disabled={!state.pattern.name.trim()} onClick={() => dispatch({ type: 'add', id: crypto.randomUUID(), pattern: { ...state.pattern, genre: 'Власні' } })}>Зберегти</button>
        <button onClick={() => dispatch({ type: 'clear' })}>Очистити</button>
      </div>
    </>
  )
}
