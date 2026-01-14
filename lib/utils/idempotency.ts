/**
 * Idempotency utilities for Belyfted Pay SDK
 */

/**
 * Generate unique reference for each payment attempt
 * @param orderId - The order ID to include in the reference
 * @returns A unique payment reference string
 */
export const generatePaymentReference = (orderId: string): string => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 10);
    return `${orderId}-${timestamp}-${random}`;
};

/**
 * Validate payment amount
 * @param amount - The payment amount
 * @param currency - The payment currency
 * @throws Error if validation fails
 */
export const validatePayment = (amount: number, currency: string): boolean => {
    if (amount <= 0 || amount > 10000) {
        throw new Error('Invalid payment amount');
    }

    if (!['GBP', 'EUR', 'USD'].includes(currency)) {
        throw new Error('Unsupported currency');
    }

    return true;
};
