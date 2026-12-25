export function getErrorMessage(error, fallback = 'Something went wrong.') {
  const detail = error?.response?.data?.detail;
  if (typeof detail === 'string' && detail.trim()) return detail;
  if (typeof detail?.message === 'string' && detail.message.trim()) {
    return detail.message;
  }
  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => item?.msg)
      .filter((message) => typeof message === 'string' && message.trim());
    if (messages.length) return messages.join(' ');
  }
  if (error?.code === 'ECONNABORTED') {
    return 'The server took too long to respond. Try again.';
  }
  if (!error?.response) {
    return 'Cannot reach ClassPulse. Check that the backend is running.';
  }
  return fallback;
}
