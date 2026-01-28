
/**
 * Get today's date in YYYY-MM-DD format
 */
export const getTodayDate = (): string => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Get tomorrow's date in YYYY-MM-DD format
 */
export const getTomorrowDate = (): string => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

/**
 * Validate date range
 */
export const validateDateRange = (startDate: string, endDate: string): string | null => {
  if (!startDate || !endDate) {
    return 'Both dates are required';
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (start < today) {
    return 'Start date cannot be in the past';
  }

  if (end <= start) {
    return 'End date must be after start date';
  }

  return null;
};

/**
 * Format price with currency
 */
export const formatPrice = (price: number, currency: string = 'DH'): string => {
  return `${price.toLocaleString()} ${currency}`;
};