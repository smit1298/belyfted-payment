/**
 * Belyfted Pay React SDK
 * Main export file for React integration
 */

// Provider
export { BelyftedPayProvider, useBelyftedPayContext } from './BelyftedPayProvider';

// Hooks
export { useBelyftedAuth } from './hooks/useBelyftedAuth';
export { useWalletPayment } from './hooks/useWalletPayment';
export { useBankPayment } from './hooks/useBankPayment';
export { usePaymentStatus } from './hooks/usePaymentStatus';
export { usePaymentTracker } from './hooks/usePaymentTracker';

// Vanilla JS SDK
export { default as BelyftedPay } from './BelyftedPay';

// Utils
export { generatePaymentReference, validatePayment } from './utils/idempotency';

// Types
export type {
    BelyftedPayConfig,
    AuthParams,
    PaymentStatus,
    WalletPaymentEvent,
    BankPaymentEvent,
    PaymentEvent,
    WalletPaymentRequest,
    BankPaymentRequest,
    PaymentResult,
    PaymentError,
    PaymentCallbacks,
    AuthHookReturn,
    WalletPaymentHookReturn,
    BankPaymentHookReturn,
    PaymentStatusHookReturn,
    BelyftedPayContextValue,
} from './types';
