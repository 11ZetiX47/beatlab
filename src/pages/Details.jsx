import { useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../app/store'
import { TRACKS } from '../audio/pattern'
export default function Details() {
  const { id } = useParams()
  const go = useNavigate()
  const { state, dispatch, all } = useStore()
  const p = all.find((x) => x.id === id)
  if (!p) return <h1>Патерн не знайдено</h1>
  const own = state.saved.some((x) => x.id === id)
  const download = () => {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([JSON.stringify(p)], { type: 'application/json' }))
    link.download = `${p.name}.json`
    link.click()
    URL.revokeObjectURL(link.href)
  }
  const duplicate = () => {
    const copy = crypto.randomUUID()
    dispatch({ type: 'add', id: copy, pattern: { ...p, name: `${p.name} (копія)`, genre: 'Власні' } })
    go(`/library/${copy}`)
  }
  return (
    <>
      <h1>{p.name}</h1>
      <p>{p.genre}, {p.bpm} BPM</p>
      <pre>{TRACKS.map(([key, label]) => `${label.padEnd(6)} ${p.tracks[key]}`).join('\n')}</pre>
      <div className="bar">
        <button onClick={() => { dispatch({ type: 'load', pattern: p }); go('/') }}>Відкрити в студії</button>
        <button onClick={duplicate}>Дублювати</button>
        <button onClick={download}>Експорт JSON</button>
        {own && <button onClick={() => { dispatch({ type: 'remove', id }); go('/library') }}>Видалити</button>}
      </div>
    </>
  )
}
