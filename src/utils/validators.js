/**
 * Validate required text field.
 */
export function validateRequired(value, label = 'This field') {
  if (!value || !String(value).trim()) {
    return `${label} is required.`;
  }
  return '';
}

/**
 * Validate Indian or standard 10-digit phone number.
 */
export function validatePhone(phone) {
  if (!phone || !String(phone).trim()) {
    return 'Phone number is required.';
  }
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    return 'Please enter a valid 10-digit phone number.';
  }
  return '';
}

/**
 * Validate email address.
 */
export function validateEmail(email) {
  if (!email || !String(email).trim()) {
    return 'Email address is required.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(String(email).trim())) {
    return 'Please enter a valid email address.';
  }
  return '';
}

/**
 * Validate check-in and check-out dates.
 */
export function validateDateRange(checkIn, checkOut) {
  if (!checkIn) return 'Check-in date is required.';
  if (!checkOut) return 'Check-out date is required.';
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (end <= start) {
    return 'Check-out date must be after check-in date.';
  }
  return '';
}

/**
 * Validate guest booking form fields.
 */
export function validateBookingForm({ guestName, guestEmail, guestPhone, checkIn, checkOut }) {
  const errors = {};
  const nameErr = validateRequired(guestName, 'Full name');
  if (nameErr) errors.guestName = nameErr;

  const emailErr = validateEmail(guestEmail);
  if (emailErr) errors.guestEmail = emailErr;

  const phoneErr = validatePhone(guestPhone);
  if (phoneErr) errors.guestPhone = phoneErr;

  const dateErr = validateDateRange(checkIn, checkOut);
  if (dateErr) errors.dates = dateErr;

  return errors;
}

/**
 * Validate table reservation form fields.
 */
export function validateReservationForm({ name, date, time, partySize, phone }) {
  const errors = {};
  const nameErr = validateRequired(name, 'Guest name');
  if (nameErr) errors.name = nameErr;

  const dateErr = validateRequired(date, 'Reservation date');
  if (dateErr) errors.date = dateErr;

  const timeErr = validateRequired(time, 'Time slot');
  if (timeErr) errors.time = timeErr;

  if (!partySize || Number(partySize) < 1 || Number(partySize) > 20) {
    errors.partySize = 'Party size must be between 1 and 20.';
  }

  const phoneErr = validatePhone(phone);
  if (phoneErr) errors.phone = phoneErr;

  return errors;
}

/**
 * Validate contact or banquet inquiry form.
 */
export function validateContactForm({ name, email, phone, message }) {
  const errors = {};
  const nameErr = validateRequired(name, 'Name');
  if (nameErr) errors.name = nameErr;

  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;

  const phoneErr = validatePhone(phone);
  if (phoneErr) errors.phone = phoneErr;

  const msgErr = validateRequired(message, 'Message');
  if (msgErr) errors.message = msgErr;

  return errors;
}
