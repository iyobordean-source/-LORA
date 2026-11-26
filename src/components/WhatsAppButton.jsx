import { whatsappLink } from '../config.js'

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink('Hello, I would love to know more about ÉLORA.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Start a WhatsApp conversation with ÉLORA"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="M20.1 11.8a8.1 8.1 0 0 1-11.9 7.1L4 20l1.2-4A8.1 8.1 0 1 1 20.1 11.8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M9 8.6c.2-.3.4-.3.6-.3h.4c.1 0 .3.1.4.3l.7 1.6c.1.2 0 .3-.1.5l-.5.6c-.2.2-.2.3-.1.5.5.8 1.1 1.5 2 1.9.2.1.3.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.4 0 .3-.2 1.1-.7 1.4-.4.3-.9.5-1.5.4-.4 0-.9-.2-1.5-.4-2.5-1-4.1-3.5-4.2-3.6-.1-.2-1-1.3-1-2.4s.5-1.6.7-1.8Z" fill="currentColor" />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}
