/**
 * Calculates the future value of an investment using compound interest.
 * @param principal The initial investment amount.
 * @param annualRate The annual interest rate (decimal, e.g., 0.05 for 5%).
 * @param years The number of years the money is invested.
 * @returns The projected future value.
 */
export function calculateFutureValue(principal: number, annualRate: number, years: number): number {
    if (years < 0) return principal;
    // Formula: A = P(1 + r)^t
    // Just a simple annual compound for this dashboard
    return principal * Math.pow(1 + annualRate, years);
}

/**
 * Formats a number as currency (USD).
 */
export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

/**
 * Formats a percentage.
 */
export function formatPercentage(rate: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    }).format(rate);
}
