import { useEffect, useRef, useState } from 'react'
import { voices } from '../audio/engine'
import { STEPS, audible, stepDuration } from '../audio/pattern'
export function useSequencer(state) {
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(-1)
  const latest = useRef(state)
  const audio = useRef(null)
  useEffect(() => {
    latest.current = state
    if (audio.current) audio.current.master.gain.value = state.volume
  }, [state])
  useEffect(() => {
    if (!playing) return undefined
    const { ctx, master } = audio.current
    let next = ctx.currentTime + 0.05
    let index = 0
    const queue = []
    const timer = setInterval(() => {
      const { pattern, muted, solo } = latest.current
      while (next < ctx.currentTime + 0.12) {
        for (const [id, row] of Object.entries(pattern.tracks)) {
          if (row[index] === 'x' && audible(id, muted, solo)) voices[id](ctx, master, next)
        }
        queue.push([index, next])
        next += stepDuration(pattern.bpm)
        index = (index + 1) % STEPS
      }
      while (queue.length && queue[0][1] <= ctx.currentTime) setStep(queue.shift()[0])
    }, 25)
    return () => { clearInterval(timer); setStep(-1) }
  }, [playing])
  useEffect(() => () => { audio.current?.ctx.close() }, [])
  const toggle = () => {
    if (!audio.current) {
      const ctx = new AudioContext()
      const master = ctx.createGain()
      master.gain.value = latest.current.volume
      master.connect(ctx.destination)
      audio.current = { ctx, master }
    }
    audio.current.ctx.resume()
    setPlaying((p) => !p)
  }
  return { playing, step, toggle }
}
