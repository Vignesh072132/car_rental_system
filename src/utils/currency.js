// Currency conversion utility
// Converts USD to INR and formats currency

// Current exchange rate (you can update this or fetch from API)
const USD_TO_INR_RATE = 83.50; // Approximate rate

/**
 * Convert USD to INR
 * @param {number} usdAmount - Amount in USD
 * @returns {number} Amount in INR
 */
export const convertUSDToINR = (usdAmount) => {
  return Math.round(usdAmount * USD_TO_INR_RATE);
};

/**
 * Format currency in INR
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
export const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Convert USD price to formatted INR string
 * @param {number} usdPrice - Price in USD
 * @returns {string} Formatted INR price string
 */
export const convertAndFormatPrice = (usdPrice) => {
  const inrAmount = convertUSDToINR(usdPrice);
  return formatINR(inrAmount);
};

/**
 * Get price per day in INR
 * @param {number} usdPrice - Daily price in USD
 * @returns {object} Object with INR amount and formatted string
 */
export const getPricePerDay = (usdPrice) => {
  const inrAmount = convertUSDToINR(usdPrice);
  return {
    amount: inrAmount,
    formatted: formatINR(inrAmount),
    perDay: `${formatINR(inrAmount)}/day`
  };
};

/**
 * Calculate total rental cost
 * @param {number} dailyPriceUSD - Daily price in USD
 * @param {number} days - Number of days
 * @returns {object} Cost breakdown
 */
export const calculateRentalCost = (dailyPriceUSD, days) => {
  const dailyPriceINR = convertUSDToINR(dailyPriceUSD);
  const subtotal = dailyPriceINR * days;
  const tax = Math.round(subtotal * 0.18); // 18% GST
  const total = subtotal + tax;
  
  return {
    dailyPrice: dailyPriceINR,
    days: days,
    subtotal: subtotal,
    tax: tax,
    total: total,
    formatted: {
      dailyPrice: formatINR(dailyPriceINR),
      subtotal: formatINR(subtotal),
      tax: formatINR(tax),
      total: formatINR(total)
    }
  };
};
