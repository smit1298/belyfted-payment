export const usePaymentLogger = () => {
    const logPaymentInitiated = (paymentRequestId: string, amount: number) => {
        console.log('[PAYMENT] Initiated:', paymentRequestId, 'Amount:', amount);
        // TODO: send to analytics
    };

    const logStatusChange = (paymentRequestId: string, status: string) => {
        console.log('[PAYMENT] Status change:', paymentRequestId, status);
    };

    const logPaymentComplete = (paymentRequestId: string, success: boolean) => {
        console.log('[PAYMENT] Completed:', paymentRequestId, 'Success:', success);
        // TODO: send to analytics
    };

    const logError = (paymentRequestId: string, error: unknown) => {
        console.error('[PAYMENT] Error:', paymentRequestId, error);
        // TODO: send to error tracking service
    };

    return {
        logPaymentInitiated,
        logStatusChange,
        logPaymentComplete,
        logError,
    };
};