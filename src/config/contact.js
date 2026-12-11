// Centralized contact & WhatsApp configuration for ORA Senior Care.
// Replace WHATSAPP_NUMBER with your live 10-digit Indian mobile number prefixed by 91 (no + or spaces).
export const CONTACT_CONFIG = {
  brandName: 'ORA Senior Care',
  whatsappNumber: '917448518518',
  displayPhone: '+91 74485 18518',
  email: 'oraseniorcare@gmail.com',
  address: '84/1, Periyar Thidal, 50, EVK Sampath Salai, Mahaveer Colony, Vepery, Periamet, Chennai, Tamil Nadu 600007',
  shortLocation: 'Vepery, Chennai',
  visitingHours: 'Open daily for family visits · 9:00 AM – 7:00 PM',
  mapsUrl: 'https://maps.google.com/?q=84/1,+Periyar+Thidal,+50,+EVK+Sampath+Salai,+Vepery,+Chennai,+Tamil+Nadu+600007',
}

/**
 * Builds a clean WhatsApp click-to-chat URL with pre-filled message text.
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(
    message ||
      'Hello ORA Senior Care team, I would like to learn more about your assisted living residence and schedule a visit.'
  )
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encoded}`
}
