(function (root, factory) {
  const formLogic = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = formLogic;
  } else {
    root.AhezaFormLogic = formLogic;
  }
})(globalThis, function () {
  function isValidEmail(email) {
    return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidTravelDate(date) {
    if (date === '') return true;
    if (typeof date !== 'string' || !/^\d{2}\/\d{2}\/\d{4}$/.test(date)) return false;

    const [day, month, year] = date.split('/').map(Number);
    const parsed = new Date(year, month - 1, day);
    return parsed.getFullYear() === year &&
      parsed.getMonth() === month - 1 &&
      parsed.getDate() === day;
  }

  function isValidPeopleCount(value) {
    if (typeof value !== 'string' || !value.trim()) return false;
    return Number.isSafeInteger(Number(value)) && Number(value) >= 1;
  }

  function getReviewRating(value) {
    const rating = Number(value);
    return Number.isInteger(rating) && rating >= 1 && rating <= 5 ? rating : null;
  }

  function getReviewField(review, field) {
    if (!review || typeof review !== 'object' || typeof field !== 'string') return undefined;
    const key = Object.keys(review).find(candidate => candidate.toLowerCase() === field.toLowerCase());
    return key === undefined ? undefined : review[key];
  }

  function toggleSelection(selected, value) {
    if (!Array.isArray(selected)) throw new TypeError('Selected experiences must be an array');
    if (typeof value !== 'string' || !value.trim()) throw new TypeError('Experience must be a non-empty string');

    return selected.includes(value)
      ? selected.filter(experience => experience !== value)
      : [...selected, value];
  }

  function isHoneypotFilled(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function isEnquiryRateLimited(lastSentAt, now) {
    return now - lastSentAt < 30000;
  }

  function getEmailSendErrorMessage(status) {
    if (status === 404) return 'Email setup is incomplete — check the EmailJS Public Key, Service ID and Template ID';
    if (status === 412) return 'Email template setup is incomplete — check the template variables';
    if (status === 429) return 'Too many emails sent — please try again later or WhatsApp us';
    return 'Couldn\'t send — please check your connection or WhatsApp us directly';
  }

  return Object.freeze({
    isValidEmail,
    isValidTravelDate,
    isValidPeopleCount,
    getReviewRating,
    getReviewField,
    toggleSelection,
    isHoneypotFilled,
    isEnquiryRateLimited,
    getEmailSendErrorMessage
  });
});
