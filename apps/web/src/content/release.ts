/** DEC-V1-STATIC-01. Number sourced from the unchanged main index.html. */
export const release = {
  decision: "DEC-V1-STATIC-01",
  mode: "static-marketing",
  channel: "whatsapp",
  bookingEngine: false,
  database: false,
  admin: false,
  requiredHost: null,
} as const;
export const whatsappContact = {
  digits: "972584429998",
  display: "+972 58 442 9998",
} as const;
export const inquiryHref =
  `https://wa.me/${whatsappContact.digits}?text=` +
  encodeURIComponent("مرحباً ثرا، أود الاستفسار عن الفلل والتوفّر في أريحا.");
