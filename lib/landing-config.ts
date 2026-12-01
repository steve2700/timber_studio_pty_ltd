// Single source of truth for contact details + Google Ads conversion IDs
// used by the landing pages in /app/lp/*.

export const CONTACT = {
  businessName: "The Timber Studio",
  phoneDisplay: "063 397 7498",
  phoneTel: "+27633977498",
  whatsappNumber: "27633977498",
  email: "info@timberstudio.co.za",
}

// Paste your Google Ads conversion labels here once you've created the
// conversion actions in Google Ads (Goals > Conversions > New conversion action).
// Format: "AW-XXXXXXXXXX/AbCdEfGhIjKlMnOp". Leave "" to skip.
export const ADS_CONVERSIONS = {
  call: "",
  whatsapp: "",
  form: "",
}

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`
}
