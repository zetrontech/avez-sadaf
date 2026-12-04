import { useEffect, useRef, useState } from 'react'
import { wedding as w } from './data.js'
import Countdown from './Countdown.jsx'
import Credit from './Credit.jsx'

function Opening({ state, onOpen }) {
  if (state === 'gone') return null
  return (
    <div id="opening-overlay" className={state === 'opening' ? 'open' : ''}>
      <div className="opening-pattern" />
      <div className="opening-arch" />
      <div className="curtain left" />
      <div className="curtain right" />
      <div className="opening-content" onClick={onOpen} role="button" aria-label="Open the invitation">
        <div className="opening-label">A Wedding Invitation</div>
        <div className="opening-bismillah" lang="ar" dir="rtl">{w.bismillah}</div>
        <div className="monogram"><span>{w.monogram}</span></div>
        <div className="opening-names">{w.groom}<em>weds</em>{w.bride}</div>
        <div className="opening-line" />
        <div className="opening-tap">Tap to open the invitation</div>
      </div>
    </div>
  )
}

function Flowers() {
  return ['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((p) => (
    <div className={`flower ${p}`} key={p}><i /></div>
  ))
}

function Intro() {
  return (
    <section className="introduction">
      <div className="bismillah" lang="ar" dir="rtl">{w.bismillah}</div>
      <div className="translation">{w.translation}</div>
      <div className="nikah-label">{w.heading}</div>
      <div className="host">{w.host}</div>
      <div className="ornament"><span>✦</span></div>
      <div className="invitation-line">{w.request}</div>
    </section>
  )
}

function Names() {
  return (
    <section className="names-area">
      <div className="person">
        <div className="person-label">The Groom</div>
        <div className="person-name">{w.groom}</div>
        <div className="parent">{w.groomParent}</div>
      </div>
      <div className="weds">weds</div>
      <div className="person">
        <div className="person-label">The Bride</div>
        <div className="person-name">{w.bride}</div>
        <div className="parent">{w.brideParent}</div>
      </div>
      <div className="ornament"><span>❖</span></div>
      <div className="date-panel">
        <div className="date-main"><span>Insha Allah on</span><span>{w.date}</span></div>
        <div className="date-hijri">{w.hijri}</div>
      </div>
    </section>
  )
}

function Dua() {
  return (
    <section className="dua-area">
      <div className="no-gifts"> {w.noGifts} </div>
      <div className="dua-symbol">✦</div>
      <div className="dua-arabic" lang="ar" dir="rtl">{w.duaArabic}</div>
      <div className="dua-english">{w.duaEnglish}</div>
    </section>
  )
}

function EventVenue() {
  return (
    <>
      <div className="event">
        <div className="event-title">{w.heading.toUpperCase()}</div>
        <div className="event-badge">INSHA ALLAH</div>
        <div className="event-date">{w.date}</div>
        <div className="event-time"><i className="fa-regular fa-clock" />&nbsp; {w.timeLines[0]}</div>
        <div className="event-time">{w.timeLines[1]}</div>
      </div>
      <div className="venue">
        <div className="venue-label">❖ VENUE ❖</div>
        <div className="venue-name">{w.venueName}</div>
        <div className="address">
          {w.venueLines.map((l, i) => (
            <span key={i}>{l}{i < w.venueLines.length - 1 && <br />}</span>
          ))}
        </div>
        <div className="buttons">
          <a className="button" href={w.mapUrl} target="_blank" rel="noreferrer">
            <i className="fa-solid fa-location-arrow" /> Directions
          </a>
          <a className="button" href={w.calendarUrl} target="_blank" rel="noreferrer">
            <i className="fa-regular fa-calendar" /> Save Date
          </a>
        </div>
        <a className="ics-link" href="/avez-sadaf-wedding.ics" download>Add to Apple / other calendar</a>
      </div>
    </>
  )
}

function Closing() {
  return (
    <section className="closing">
      <div className="closing-line" />
      <div className="closing-small">{w.awaiting}</div>
      <div className="closing-text">{w.compliments}</div>
      <div className="family">{w.family.split(", ").map((t, i, a) => <span key={i} style={{ display: "block" }}>{t}{i < a.length - 1 ? "," : ""}</span>)}</div>
      <div className="appreciate">{w.appreciate}</div>
    </section>
  )
}

function usePetals(active) {
  useEffect(() => {
    if (!active) return
    const timers = []
    const make = () => {
      const p = document.createElement('div')
      p.className = 'petal'
      p.style.left = Math.random() * 100 + 'vw'
      p.style.animationDuration = 5 + Math.random() * 4 + 's'
      p.style.animationDelay = Math.random() * 0.5 + 's'
      p.style.transform = `rotate(${Math.random() * 360}deg)`
      document.body.appendChild(p)
      timers.push(setTimeout(() => p.remove(), 10000))
    }
    for (let i = 0; i < 15; i++) timers.push(setTimeout(make, i * 160))
    const iv = setInterval(make, 850)
    return () => { clearInterval(iv); timers.forEach(clearTimeout) }
  }, [active])
}

export default function App() {
  const audio = useRef(null)
  const [stage, setStage] = useState('closed') // closed -> opening -> gone
  const [playing, setPlaying] = useState(false)
  usePetals(stage !== 'closed')

  const play = () => audio.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false))

  const open = () => {
    if (stage !== 'closed') return
    setStage('opening')
    play()
    setTimeout(() => setStage('gone'), 1100)
  }

  const toggle = () => {
    if (audio.current.paused) play()
    else { audio.current.pause(); setPlaying(false) }
  }

  return (
    <>
      <Opening state={stage} onOpen={open} />
      <audio ref={audio} loop preload="auto" src="/wedding-song2.mp3" />
      <button className={`music-button${playing ? ' playing' : ''}`} onClick={toggle} aria-label="Music">
        <i className={playing ? 'fa-solid fa-music' : 'fa-solid fa-volume-xmark'} />
      </button>
      <main className="page">
        <div className="invitation">
          <Flowers />
          <Intro />
          <Names />
          <Dua />
          <section className="info-area">
            <Countdown target={w.countdownTarget} />
            <EventVenue />
          </section>
          <Closing />
        </div>
        <Credit />
      </main>
    </>
  )
}
