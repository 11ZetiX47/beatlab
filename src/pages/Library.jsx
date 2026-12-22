import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../app/store'
import { select } from '../services/presets'
import { isPattern } from '../audio/pattern'
export default function Library() {
  const { state, dispatch, all, error } = useStore()
  const [f, setF] = useState({ query: '', genre: '', sort: 'name', onlyFavorites: false, page: 1 })
  const [message, setMessage] = useState('')
  const set = (patch) => setF({ ...f, page: 1, ...patch })
  const { items, pages, page } = select(all, { ...f, favorites: state.favorites })
  const importFile = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      const p = JSON.parse(await file.text())
      if (!isPattern(p)) throw new Error()
      dispatch({ type: 'add', id: crypto.randomUUID(), pattern: { name: p.name, tracks: p.tracks, bpm: Number(p.bpm) || 120, genre: 'Власні' } })
      setMessage('Патерн імпортовано')
    } catch { setMessage('Файл не є патерном BeatLab') }
  }
  return (
    <>
      <h1>Бібліотека</h1>
      <div className="bar">
        <label>Пошук<input value={f.query} onChange={(e) => set({ query: e.target.value })} /></label>
        <label>Жанр<select value={f.genre} onChange={(e) => set({ genre: e.target.value })}><option value="">Усі</option>{[...new Set(all.map((p) => p.genre))].map((g) => <option key={g}>{g}</option>)}</select></label>
        <label>Сортування<select value={f.sort} onChange={(e) => set({ sort: e.target.value })}><option value="name">За назвою</option><option value="bpm">За темпом</option></select></label>
        <label><input type="checkbox" checked={f.onlyFavorites} onChange={(e) => set({ onlyFavorites: e.target.checked })} />Лише обрані</label>
        <label>Імпорт JSON<input type="file" accept=".json" onChange={importFile} /></label>
      </div>
      <p role="status">{error || message}</p>
      {!items.length && <p>Нічого не знайдено. Змініть фільтри або збережіть свій патерн у студії.</p>}
      <ul>
        {items.map((p) => (
          <li key={p.id}>
            <Link to={`/library/${p.id}`}>{p.name}</Link><span>{p.genre}, {p.bpm} BPM</span>
            <button aria-pressed={state.favorites.includes(p.id)} onClick={() => dispatch({ type: 'favorite', id: p.id })}>Обране</button>
          </li>
        ))}
      </ul>
      <div className="bar">
        <button disabled={page === 1} onClick={() => setF({ ...f, page: page - 1 })}>Назад</button>
        <span>{page} з {pages}</span>
        <button disabled={page === pages} onClick={() => setF({ ...f, page: page + 1 })}>Далі</button>
      </div>
    </>
  )
}
