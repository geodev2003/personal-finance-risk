import { calculateFutureValue, formatCurrency, formatPercentage } from '@/lib/financial-math';

describe('Financial Utils', () => {
    describe('calculateFutureValue', () => {
        it('should correctly calculate compound interest for 1 year', () => {
            // 1000 * (1 + 0.05)^1 = 1050
            expect(calculateFutureValue(1000, 0.05, 1)).toBeCloseTo(1050);
        });

        it('should correctly calculate compound interest for 10 years', () => {
            // 1000 * (1 + 0.05)^10 = 1628.89...
            expect(calculateFutureValue(1000, 0.05, 10)).toBeCloseTo(1628.89, 2);
        });

        it('should return principal if years is 0', () => {
            expect(calculateFutureValue(1000, 0.05, 0)).toBe(1000);
        });

        it('should handle 0 interest rate', () => {
            expect(calculateFutureValue(1000, 0, 10)).toBe(1000);
        });
    });

    describe('formatCurrency', () => {
        it('should format numbers as USD', () => {
            // Note: Implementation uses Intl, outputs can vary slightly by node version/locale env
            // but 'en-US' usually produces "$1,000"
            // We check for the presence of '$' and the value
            const result = formatCurrency(1000);
            expect(result).toContain('$');
            expect(result).toContain('1,000');
        });
    });

    describe('formatPercentage', () => {
        it('should format simple decimal as percentage', () => {
            expect(formatPercentage(0.05)).toBe('5.0%');
        });

        it('should handle decimals', () => {
            expect(formatPercentage(0.055)).toBe('5.5%');
        });
    });
});
