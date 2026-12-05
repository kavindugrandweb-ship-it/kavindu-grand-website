// Shared by the browser form and the server function (api/enquiry.js).
// Pure JS, no dependencies, so the same rules run on both sides.
export const MAX_GUESTS = 600
export const EVENT_TYPES = ['Wedding', 'Wedding reception', 'Homecoming', 'Engagement', 'Birthday celebration', 'Corporate event', 'Anniversary', 'Private celebration', 'Other']

// eslint-disable-next-line no-control-regex -- strips control characters on purpose
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max)

export function normalize(raw = {}) {
  return {
    name: clean(raw.name, 100),
    email: clean(raw.email, 160).toLowerCase(),
    phone: clean(raw.phone, 30),
    type: clean(raw.type, 40),
    date: clean(raw.date, 10),
    guests: clean(raw.guests, 4),
    message: clean(raw.message, 2000),
    package: clean(raw.package, 60),
  }
}

// Returns { ok, errors, data }.
export function validateEnquiry(raw) {
  const data = normalize(raw)
  const errors = {}
  if (data.name.length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = 'Enter a valid email address so we can reply.'
  if (!/^\+?[\d\s()-]{9,18}$/.test(data.phone)) errors.phone = 'Enter a phone number we can reach, for example 077 123 4567.'
  if (!EVENT_TYPES.includes(data.type)) errors.type = 'Choose the kind of event you are planning.'
  if (data.date) {
    const d = new Date(`${data.date}T00:00:00Z`)
    const today = new Date(); today.setUTCHours(0, 0, 0, 0)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || Number.isNaN(d.getTime())) errors.date = 'Enter a valid date.'
    else if (d.getTime() < today.getTime() - 86400000) errors.date = 'Please choose a date in the future.'
  }
  if (data.guests) {
    const n = Number(data.guests)
    if (!/^\d{1,4}$/.test(data.guests) || n < 1) errors.guests = 'Enter the number of guests, for example 250.'
    else if (n > MAX_GUESTS) errors.guests = `Our hall welcomes up to ${MAX_GUESTS} guests.`
  }
  if (data.message.length > 2000) errors.message = 'Please keep your message under 2000 characters.'
  return { ok: Object.keys(errors).length === 0, errors, data }
}
