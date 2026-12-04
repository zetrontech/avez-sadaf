import { useEffect, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

function remaining(target) {
  const diff = target - Date.now()
  if (diff <= 0) return ['00', '00', '00', '00']
  return [
    pad(Math.floor(diff / 86400000)),
    pad(Math.floor((diff % 86400000) / 3600000)),
    pad(Math.floor((diff % 3600000) / 60000)),
    pad(Math.floor((diff % 60000) / 1000)),
  ]
}

export default function Countdown({ target }) {
  const t = new Date(target).getTime()
  const [parts, setParts] = useState(() => remaining(t))
  useEffect(() => {
    const id = setInterval(() => setParts(remaining(t)), 1000)
    return () => clearInterval(id)
  }, [t])
  const labels = ['Days', 'Hours', 'Minutes', 'Seconds']
  return (
    <>
      <div className="countdown-heading">
        <div className="heading-small">The Countdown</div>
        <div className="heading-main">Until the Beautiful Day</div>
      </div>
      <div className="countdown">
        {parts.map((v, i) => (
          <div className="count" key={labels[i]}>
            <strong>{v}</strong>
            <span>{labels[i]}</span>
          </div>
        ))}
      </div>
    </>
  )
}
