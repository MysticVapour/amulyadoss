import { useEffect, useState } from 'react'
import './Typewriter.css'

const PHRASES = [
  'Product Designer',
  'Problem Solver',
  'Hands-On Maker',
  'Human-Centered Designer',
]

const LONGEST = PHRASES.reduce(
  (a, b) => (b.length > a.length ? b : a),
  '',
)

const TYPE_MS = 70
const DELETE_MS = 40
const HOLD_MS = 1500
const GAP_MS = 250

export default function Typewriter() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    const phrase = PHRASES[index]
    let delay

    if (phase === 'typing') {
      if (text.length < phrase.length) {
        delay = TYPE_MS
        const id = setTimeout(
          () => setText(phrase.slice(0, text.length + 1)),
          delay,
        )
        return () => clearTimeout(id)
      }
      const id = setTimeout(() => setPhase('deleting'), HOLD_MS)
      return () => clearTimeout(id)
    }

    if (phase === 'deleting') {
      if (text.length > 0) {
        delay = DELETE_MS
        const id = setTimeout(
          () => setText(phrase.slice(0, text.length - 1)),
          delay,
        )
        return () => clearTimeout(id)
      }
      const id = setTimeout(() => {
        setIndex((i) => (i + 1) % PHRASES.length)
        setPhase('typing')
      }, GAP_MS)
      return () => clearTimeout(id)
    }
  }, [text, phase, index])

  return (
    <span className="typewriter" aria-live="polite">
      <span className="typewriter__sizer" aria-hidden="true">
        {LONGEST}|
      </span>
      <span className="typewriter__live">
        <span className="typewriter__text">{text}</span>
        <span className="typewriter__caret" aria-hidden="true">
          |
        </span>
      </span>
    </span>
  )
}
