export function parseDecimalToMinor(input: string): number {
  if (!input || typeof input !== 'string') return NaN;
  
  // Replace comma with dot
  const normalized = input.trim().replace(/,/g, '.');
  
  if (normalized === '') return NaN;
  if (normalized.startsWith('-')) return NaN; // Or negative if we allow negative expenses, but usually we reject
  
  // Reject exponent notation
  if (normalized.toLowerCase().includes('e')) return NaN;
  
  // Validate format (digits optionally followed by dot and 1-2 digits)
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    // If it has more than 2 decimal places or weird characters, reject or we can just parse it by truncating.
    // Let's be strict or lenient? The test said "10.555", maybe we just reject?
    // Let's actually extract parts
  }
  
  // A robust way to parse up to 2 decimal places exactly without floating point math:
  const match = normalized.match(/^(\d+)(?:\.(\d+))?$/);
  if (!match) return NaN;
  
  const intPart = match[1];
  let decPart = match[2] || '';
  
  // Reject precision beyond 2 decimal places for money inputs
  if (decPart.length > 2) return NaN;
  if (decPart.length === 1) decPart += '0';
  if (decPart.length === 0) decPart = '00';
  
  // Remove leading zeros from intPart for BigInt/parsing
  const cleanIntPart = intPart.replace(/^0+/, '') || '0';
  
  const totalMinorStr = cleanIntPart + decPart;
  
  
  const minor = parseInt(totalMinorStr, 10);
  
  if (minor > Number.MAX_SAFE_INTEGER) return NaN;
  
  return minor;
}

export function formatMinorForInput(minor: number): string {
  if (!Number.isSafeInteger(minor) || minor < 0) {
    throw new Error('Amount must be a non-negative safe integer');
  }

  const amount = BigInt(minor);
  const whole = amount / 100n;
  const fractional = (amount % 100n).toString().padStart(2, '0');
  return `${whole}.${fractional}`;
}

function getLocaleForCurrency(currency: string): string {
  switch (currency.toUpperCase()) {
    case 'INR':
      return 'en-IN';
    case 'USD':
      return 'en-US';
    case 'GBP':
      return 'en-GB';
    case 'EUR':
      return 'en-IE';
    case 'JPY':
      return 'ja-JP';
    case 'CAD':
      return 'en-CA';
    case 'AUD':
      return 'en-AU';
    default:
      return 'en-US';
  }
}

export function formatMoney(minor: number, currency: string = 'INR'): string {
  const isNegative = minor < 0;
  const absMinor = Math.abs(minor);
  
  // Integer division for integer part
  const intPart = Math.floor(absMinor / 100);
  // Modulo for decimal part
  let decPart = (absMinor % 100).toString();
  if (decPart.length === 1) decPart = '0' + decPart;

  const locale = getLocaleForCurrency(currency);
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // Locale-aware integer grouping (e.g. 1,00,000 for INR vs 100,000 for USD)
  const groupedInt = new Intl.NumberFormat(locale).format(intPart);
  
  // Get currency symbol
  const parts = formatter.formatToParts(0);
  const symbolPart = parts.find(p => p.type === 'currency');
  const symbol = symbolPart ? symbolPart.value : currency;

  const sign = isNegative ? '-' : '';
  
  return `${sign}${symbol}${groupedInt}.${decPart}`;
}
