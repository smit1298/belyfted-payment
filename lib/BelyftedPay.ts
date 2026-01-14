/**
 * Belyfted Pay SDK - Vanilla JavaScript API
 * For use in basic HTML/CSS/JavaScript projects without React
 */
import { validatePayment } from './utils/idempotency';

// Environment-driven base URLs (no fallbacks; must be supplied via env)
const SANDBOX_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_SANDBOX_API_BASE;
const PROD_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_API_BASE;
const SANDBOX_APP_BASE = process.env.NEXT_PUBLIC_BELYFTED_SANDBOX_APP_BASE;
const PROD_APP_BASE = process.env.NEXT_PUBLIC_BELYFTED_APP_BASE;

const requireEnv = (name: string, value?: string) => {
    if (!value) {
        throw new Error(`Environment variable ${name} is not configured`);
    }
    return value;
};

const getApiBase = (env: 'sandbox' | 'production') =>
    env === 'production'
        ? requireEnv('NEXT_PUBLIC_BELYFTED_API_BASE', PROD_API_BASE)
        : requireEnv('NEXT_PUBLIC_BELYFTED_SANDBOX_API_BASE', SANDBOX_API_BASE);

const getAppBase = (env: 'sandbox' | 'production') =>
    env === 'production'
        ? requireEnv('NEXT_PUBLIC_BELYFTED_APP_BASE', PROD_APP_BASE)
        : requireEnv('NEXT_PUBLIC_BELYFTED_SANDBOX_APP_BASE', SANDBOX_APP_BASE);

interface BelyftedPayConfig {
    environment: 'sandbox' | 'production';
    redirectUri: string;
    encryptionKey: string;
    tokenEndpoint?: string; // backend endpoint to retrieve token
}

interface WalletPaymentRequest {
    paymentRequestId: string;
    amount: number;
    currency: string;
    reference: string;
    description: string;
    merchantBusinessName: string;
}

interface BankPaymentRequest {
    amount: number;
    currency: string;
    reference: string;
    description: string;
    merchantBusinessName: string;
    redirectUri: string;
}

interface PaymentResult {
    isSuccessful: boolean;
    transactionId?: string;
    amount?: number;
    currency?: string;
    errorMessage?: string;
    errorCode?: string;
    timestamp: Date;
}

interface PaymentError {
    code: string;
    message: string;
    details?: string;
    timestamp: Date;
}

interface PaymentCallbacks {
    onStatusChange?: (status: string) => void;
    onComplete?: (result: PaymentResult) => void;
    onEvent?: (event: string) => void;
    onError?: (error: PaymentError) => void;
}

class BelyftedPay {
    private config: BelyftedPayConfig;
    private accessToken: string | null = null;
    private isAuthenticated: boolean = false;

    constructor(config: BelyftedPayConfig) {
        this.config = config;
    }

    /**
     * Authenticate with Belyfted API
     */
    async authenticate(scope: string = 'payment:create payment:read'): Promise<void> {
        // Use backend to obtain token securely
        const endpoint = this.config.tokenEndpoint || '/api/belyfted/auth';

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    grant_type: 'client_credentials',
                    scope,
                    environment: this.config.environment,
                }),
            });

            if (!response.ok) {
                throw new Error(`Authentication failed: ${response.statusText}`);
            }

            const data = await response.json();
            this.accessToken = data.access_token;
            this.isAuthenticated = true;
        } catch (error) {
            console.error('Authentication error:', error);
            this.isAuthenticated = false;
            this.accessToken = null;
            throw error;
        }
    }

    /**
     * Initiate wallet payment
     */
    async initiateWalletPayment(
        request: WalletPaymentRequest,
        callbacks?: PaymentCallbacks
    ): Promise<void> {
        if (!this.isAuthenticated || !this.accessToken) {
            throw new Error('Not authenticated. Please call authenticate() first.');
        }

        try {
            validatePayment(request.amount, request.currency);
            callbacks?.onStatusChange?.('newPayment');

            // Create authorization URL
            const authUrl = `${getAppBase(this.config.environment)}/authorize`;

            const authParams = new URLSearchParams({
                payment_request_id: request.paymentRequestId,
                amount: request.amount.toString(),
                currency: request.currency,
                merchant_name: request.merchantBusinessName,
                description: request.description,
                redirect_uri: this.config.redirectUri,
            });

            callbacks?.onStatusChange?.('awaitingAuthorization');
            callbacks?.onEvent?.('authenticationSuccessful');

            const fullAuthUrl = `${authUrl}?${authParams.toString()}`;

            // Redirect to authorization page
            window.location.href = fullAuthUrl;

            // After user authorizes and returns, you would call executeWalletPayment
        } catch (error) {
            callbacks?.onEvent?.('paymentFailed');
            callbacks?.onStatusChange?.('failed');
            callbacks?.onError?.({
                code: 'PAYMENT_INITIATION_FAILED',
                message: error instanceof Error ? error.message : 'Failed to initiate payment',
                timestamp: new Date(),
            });
            throw error;
        }
    }

    /**
     * Execute wallet payment (called after user authorization)
     */
    async executeWalletPayment(
        paymentRequestId: string,
        callbacks?: PaymentCallbacks
    ): Promise<PaymentResult> {
        if (!this.isAuthenticated || !this.accessToken) {
            throw new Error('Not authenticated. Please call authenticate() first.');
        }

        try {
            callbacks?.onStatusChange?.('pending');

            const apiUrl = `${getApiBase(this.config.environment)}/v1/payments/execute`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.accessToken}`,
                },
                body: JSON.stringify({
                    payment_request_id: paymentRequestId,
                }),
            });

            if (!response.ok) {
                throw new Error(`Payment execution failed: ${response.statusText}`);
            }

            const data = await response.json();

            if (data.status === 'completed') {
                callbacks?.onStatusChange?.('completed');
                callbacks?.onEvent?.('paymentSuccessful');

                const result = {
                    isSuccessful: true,
                    transactionId: data.transaction_id,
                    amount: data.amount,
                    currency: data.currency,
                    timestamp: new Date(),
                };

                callbacks?.onComplete?.(result);
                return result;
            } else {
                throw new Error('Payment not completed');
            }
        } catch (error) {
            callbacks?.onEvent?.('paymentFailed');
            callbacks?.onStatusChange?.('failed');

            const errorResult = {
                isSuccessful: false,
                errorMessage: error instanceof Error ? error.message : 'Payment failed',
                errorCode: 'PAYMENT_EXECUTION_FAILED',
                timestamp: new Date(),
            };

            callbacks?.onComplete?.(errorResult);
            callbacks?.onError?.({
                code: 'PAYMENT_EXECUTION_FAILED',
                message: error instanceof Error ? error.message : 'Failed to execute payment',
                timestamp: new Date(),
            });

            return errorResult;
        }
    }

    /**
     * Initiate bank payment via Open Banking
     */
    async initiateBankPayment(
        request: BankPaymentRequest,
        callbacks?: PaymentCallbacks
    ): Promise<void> {
        if (!this.isAuthenticated || !this.accessToken) {
            throw new Error('Not authenticated. Please call authenticate() first.');
        }

        try {
            validatePayment(request.amount, request.currency);
            callbacks?.onStatusChange?.('newPayment');
            callbacks?.onEvent?.('paymentInitiated');

            const apiUrl = `${getApiBase(this.config.environment)}/v1/payments/bank/create`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.accessToken}`,
                },
                body: JSON.stringify({
                    amount: request.amount,
                    currency: request.currency,
                    reference: request.reference,
                    description: request.description,
                    merchant_business_name: request.merchantBusinessName,
                    redirect_uri: request.redirectUri,
                }),
            });

            if (!response.ok) {
                throw new Error(`Failed to create bank payment: ${response.statusText}`);
            }

            const data = await response.json();
            const authorizationUrl = data.authorization_url;

            callbacks?.onEvent?.('bankSelectionLoaded');
            callbacks?.onEvent?.('confirmPageLoaded');
            callbacks?.onEvent?.('bankLaunchedLoaded');
            callbacks?.onStatusChange?.('awaitingAuthorization');
            callbacks?.onEvent?.('awaitingAuthorisation');

            // Redirect to bank authorization
            window.location.href = authorizationUrl;
        } catch (error) {
            callbacks?.onEvent?.('genericError');
            callbacks?.onStatusChange?.('failed');
            callbacks?.onError?.({
                code: 'BANK_PAYMENT_INITIATION_FAILED',
                message: error instanceof Error ? error.message : 'Failed to initiate bank payment',
                timestamp: new Date(),
            });
            throw error;
        }
    }

    /**
     * Check payment status
     */
    async checkPaymentStatus(paymentRequestId: string): Promise<string> {
        if (!this.isAuthenticated || !this.accessToken) {
            throw new Error('Not authenticated. Please call authenticate() first.');
        }

        try {
            const apiUrl = `${getApiBase(this.config.environment)}/v1/payments/${paymentRequestId}/status`;

            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.accessToken}`,
                },
            });

            if (!response.ok) {
                throw new Error(`Failed to check payment status: ${response.statusText}`);
            }

            const data = await response.json();
            return data.status;
        } catch (error) {
            console.error('Error checking payment status:', error);
            return 'undefined';
        }
    }

    /**
     * Cancel payment
     */
    async cancelPayment(paymentRequestId: string): Promise<boolean> {
        if (!this.isAuthenticated || !this.accessToken) {
            throw new Error('Not authenticated. Please call authenticate() first.');
        }

        try {
            const apiUrl = `${getApiBase(this.config.environment)}/v1/payments/${paymentRequestId}/cancel`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.accessToken}`,
                },
            });

            return response.ok;
        } catch (error) {
            console.error('Error cancelling payment:', error);
            return false;
        }
    }

    /**
     * Get authentication status
     */
    getAuthStatus(): { isAuthenticated: boolean; accessToken: string | null } {
        return {
            isAuthenticated: this.isAuthenticated,
            accessToken: this.accessToken,
        };
    }
}

// Export for use in browser
if (typeof window !== 'undefined') {
    (window as unknown as { BelyftedPay: typeof BelyftedPay }).BelyftedPay = BelyftedPay;
}

// Export for use in modules
export default BelyftedPay;
