import { createContext, useContext, useEffect, useReducer, useState } from 'react'
import { initial, reducer } from '../store/reducer'
import { load, save } from '../services/storage'
const Context = createContext(null)
export const useStore = () => useContext(Context)
export function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial, (base) => ({ ...base, ...load('beatlab', {}) }))
  const [presets, setPresets] = useState([])
  const [error, setError] = useState('')
  useEffect(() => {
    const { pattern, saved, favorites, volume } = state
    save('beatlab', { pattern, saved, favorites, volume })
  }, [state])
  useEffect(() => {
    fetch('./presets.json').then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then(setPresets)
      .catch(() => setError('Не вдалося завантажити пресети. Оновіть сторінку.'))
  }, [])
  return <Context.Provider value={{ state, dispatch, presets, error, all: [...presets, ...state.saved] }}>{children}</Context.Provider>
}
