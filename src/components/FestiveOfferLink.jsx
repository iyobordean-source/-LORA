import { useEffect, useState } from 'react'
import { festiveOffer } from '../data/festiveOffer.js'
import { whatsappLink } from '../config.js'

export function FestiveOfferLink({ className, children }) {
  const [active, setActive] = useState(() => Date.now() < festiveOffer.endsAt)

  useEffect(() => {
    if (!active) return undefined

    let timer
    const checkExpiry = () => {
      const remaining = festiveOffer.endsAt - Date.now()
      if (remaining <= 0) {
        setActive(false)
        return
      }

      timer = window.setTimeout(checkExpiry, Math.min(remaining, 2_147_000_000))
    }

    checkExpiry()
    return () => window.clearTimeout(timer)
  }, [active])

  if (!active) return null

  const message = `Hello, I would like to redeem the ÉLORA Christmas offer with code ${festiveOffer.code}.`

  return (
    <a className={className} href={whatsappLink(message)} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
