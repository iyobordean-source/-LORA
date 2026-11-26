export const siteConfig = {
  name: 'ÉLORA',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '16134688087').replace(/\D/g, ''),
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/',
}

export function whatsappLink(message) {
  const phone = siteConfig.whatsappNumber
  const base = phone ? `https://wa.me/${phone}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(message)}`
}
