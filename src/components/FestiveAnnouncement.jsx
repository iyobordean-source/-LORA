import { useEffect, useState } from 'react'
import { whatsappLink } from '../config.js'
import { festiveOffer } from '../data/festiveOffer.js'

function getTimeRemaining() {
  return Math.max(0, festiveOffer.endsAt - Date.now())
}

export function FestiveAnnouncement() {
  const [remaining, setRemaining] = useState(getTimeRemaining)

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getTimeRemaining()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (remaining === 0) {
    return <div className="announcement-bar"><span>The Christmas offer has ended.</span></div>
  }

  const totalSeconds = Math.floor(remaining / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const message = `Hello, I would like to redeem the ÉLORA Christmas offer with code ${festiveOffer.code}.`

  return (
    <div className="announcement-bar">
      <a
        className="announcement-bar__offer"
        href={whatsappLink(message)}
        target="_blank"
        rel="noreferrer"
      >
        Christmas offer · {festiveOffer.discount}% off with code {festiveOffer.code}
      </a>
      <span className="announcement-bar__detail">Ends {festiveOffer.endLabel}</span>
      <time className="announcement-bar__countdown" dateTime={festiveOffer.endsAtISO}>
        <span>{days}d</span>
        <span>{String(hours).padStart(2, '0')}h</span>
        <span>{String(minutes).padStart(2, '0')}m</span>
        <span>{String(seconds).padStart(2, '0')}s</span>
      </time>
    </div>
  )
}
