import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { useReducer } from 'react'
import Grid from './components/studio/Grid'
import { initial, reducer } from './store/reducer'
import { audible, clampBpm, isPattern } from './audio/pattern'
import { select } from './services/presets'
function Harness() {
  const [state, dispatch] = useReducer(reducer, initial)
  return <Grid state={state} step={-1} dispatch={dispatch} />
}
describe('BeatLab', () => {
  it('обмежує темп і враховує соло', () => {
    expect([clampBpm(10), clampBpm(999)]).toEqual([60, 200])
    expect(audible('kick', ['kick'], 'kick')).toBe(true)
    expect(audible('hat', [], 'kick')).toBe(false)
  })
  it('перевіряє патерн', () => {
    expect(isPattern(initial.pattern)).toBe(true)
    expect(isPattern({ name: 'x', tracks: {} })).toBe(false)
  })
  it('зберігає та видаляє', () => {
    const added = reducer(initial, { type: 'add', id: '1', pattern: initial.pattern })
    expect(added.saved).toHaveLength(1)
    expect(reducer(added, { type: 'remove', id: '1' }).saved).toHaveLength(0)
  })
  it('фільтрує і ділить на сторінки', () => {
    const list = Array.from({ length: 6 }, (_, i) => ({ id: `${i}`, name: `Біт ${i}`, genre: 'A', bpm: 100 }))
    expect(select(list, { page: 2 }).items).toHaveLength(2)
    expect(select(list, { query: 'біт 3' }).items).toHaveLength(1)
  })
  it('вмикає крок у сітці', () => {
    render(<Harness />)
    const pad = screen.getByRole('button', { name: 'Бочка, крок 1' })
    fireEvent.click(pad)
    expect(pad.getAttribute('aria-pressed')).toBe('true')
  })
})
