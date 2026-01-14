// SDK Configuration Types
export interface BelyftedPayConfig {
    // Client-side should not require secrets; provided via backend
    clientId?: string;
    environment: 'sandbox' | 'production';
    redirectUri: string;
    // Optional: internal token endpoint (defaults to /api/belyfted/auth)
    tokenEndpoint?: string;
}

// Authentication Types
export interface AuthParams {
    grantType: 'client_credentials';
    scope: string;
}

// Payment Status Types
export type PaymentStatus =
    | 'newPayment'
    | 'awaitingAuthorization'
    | 'authorized'
    | 'pending'
    | 'completed'
    | 'failed'
    | 'undefined';

// Payment Event Types
export type WalletPaymentEvent =
    | 'paymentCancel'
    | 'paymentAuthorizationCancel'
    | 'paymentSuccessful'
    | 'paymentFailed'
    | 'authenticationSuccessful'
    | 'authenticationFailed';

export type BankPaymentEvent =
    | 'paymentInitiated'
    | 'awaitingAuthorisation'
    | 'genericError'
    | 'bankSelectionLoaded'
    | 'confirmPageLoaded'
    | 'bankLaunchedLoaded';

export type PaymentEvent = WalletPaymentEvent | BankPaymentEvent;

// Wallet Payment Request
export interface WalletPaymentRequest {
    paymentRequestId: string;
    amount: number;
    currency: string;
    reference: string;
    description: string;
    merchantBusinessName: string;
}

// Bank Payment Request
export interface BankPaymentRequest {
    amount: number;
    currency: string;
    reference: string;
    description: string;
    merchantBusinessName: string;
    redirectUri: string;
}

// Payment Result
export interface PaymentResult {
    isSuccessful: boolean;
    transactionId?: string;
    amount?: number;
    currency?: string;
    errorMessage?: string;
    errorCode?: string;
    timestamp: Date;
}

// Payment Error
export interface PaymentError {
    code: string;
    message: string;
    details?: string;
    timestamp: Date;
}

// Payment Callbacks
export interface PaymentCallbacks {
    onStatusChange?: (status: PaymentStatus) => void;
    onComplete?: (result: PaymentResult) => void;
    onEvent?: (event: PaymentEvent) => void;
    onError?: (error: PaymentError) => void;
}

// Hook Return Types
export interface AuthHookReturn {
    authenticate: (params: AuthParams) => Promise<void>;
    isAuthenticated: boolean;
    accessToken: string | null;
    error: PaymentError | null;
}

export interface WalletPaymentHookReturn {
    initiatePayment: (request: WalletPaymentRequest) => Promise<void>;
    checkStatus: (requestId: string) => Promise<PaymentStatus>;
    cancelPayment: (requestId: string) => Promise<boolean>;
    isLoading: boolean;
}

export interface BankPaymentHookReturn {
    initiatePayment: (request: BankPaymentRequest) => Promise<void>;
    checkStatus: (requestId: string) => Promise<PaymentStatus>;
    isLoading: boolean;
}

export interface PaymentStatusHookReturn {
    status: PaymentStatus;
    checkStatus: () => Promise<PaymentStatus>;
    isLoading: boolean;
}

// Internal Context Types
export interface BelyftedPayContextValue {
    config: BelyftedPayConfig;
    isAuthenticated: boolean;
    accessToken: string | null;
    authenticate: (params: AuthParams) => Promise<void>;
}
