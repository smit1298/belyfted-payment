"use client";
import { useCallback, useState } from 'react';
import { useBelyftedPayContext } from '@/lib/BelyftedPayProvider';
import { validatePayment } from '@/lib/utils/idempotency';
import { usePaymentTracker } from '@/lib/hooks/usePaymentTracker';
import { usePaymentLogger } from '@/lib/hooks/usePaymentLogger';
import {
    WalletPaymentHookReturn,
    WalletPaymentRequest,
    PaymentStatus,
    PaymentCallbacks,
    PaymentResult,
    PaymentError,
    WalletPaymentEvent,
} from '@/lib/types';

// Environment-driven base URLs
const SANDBOX_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_SANDBOX_API_BASE;
const PROD_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_API_BASE;
const SANDBOX_APP_BASE = process.env.NEXT_PUBLIC_BELYFTED_SANDBOX_APP_BASE;
const PROD_APP_BASE = process.env.NEXT_PUBLIC_BELYFTED_APP_BASE;

const getApiBase = (env: 'sandbox' | 'production') =>
    env === 'production' ? PROD_API_BASE : SANDBOX_API_BASE;

const getAppBase = (env: 'sandbox' | 'production') =>
    env === 'production' ? PROD_APP_BASE : SANDBOX_APP_BASE;

export const useWalletPayment = (callbacks?: PaymentCallbacks): WalletPaymentHookReturn => {
    const { config, accessToken, isAuthenticated } = useBelyftedPayContext();
    const { isProcessed, markAsProcessed } = usePaymentTracker();
    const { logPaymentInitiated, logStatusChange, logPaymentComplete, logError } = usePaymentLogger();
    const [isLoading, setIsLoading] = useState(false);
    const updateStatus = useCallback((status: PaymentStatus) => {
        callbacks?.onStatusChange?.(status);
    }, [callbacks]);

    const emitEvent = useCallback((event: WalletPaymentEvent) => {
        callbacks?.onEvent?.(event);
    }, [callbacks]);

    const handleError = useCallback((error: PaymentError) => {
        callbacks?.onError?.(error);
    }, [callbacks]);

    const executePayment = useCallback(async (paymentRequestId: string): Promise<void> => {
        try {
            setIsLoading(true);
            updateStatus('pending');
            logStatusChange(paymentRequestId, 'pending');

            const apiUrl = `${getApiBase(config.environment)}/v1/payments/execute`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`,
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
                updateStatus('completed');
                emitEvent('paymentSuccessful');
                logPaymentComplete(paymentRequestId, true);

                const result: PaymentResult = {
                    isSuccessful: true,
                    transactionId: data.transaction_id,
                    amount: data.amount,
                    currency: data.currency,
                    timestamp: new Date(),
                };

                callbacks?.onComplete?.(result);
                setIsLoading(false);
            } else {
                throw new Error('Payment not completed');
            }
        } catch (error) {
            const paymentError: PaymentError = {
                code: 'PAYMENT_EXECUTION_FAILED',
                message: error instanceof Error ? error.message : 'Failed to execute payment',
                details: error instanceof Error ? error.stack : undefined,
                timestamp: new Date(),
            };

            handleError(paymentError);
            emitEvent('paymentFailed');
            updateStatus('failed');
            logError(paymentRequestId, error);
            logPaymentComplete(paymentRequestId, false);

            const result: PaymentResult = {
                isSuccessful: false,
                errorMessage: paymentError.message,
                errorCode: paymentError.code,
                timestamp: new Date(),
            };

            callbacks?.onComplete?.(result);
            setIsLoading(false);
        }
    }, [config, accessToken, emitEvent, updateStatus, callbacks, handleError, logStatusChange, logPaymentComplete, logError]);

    const initiatePayment = useCallback(async (request: WalletPaymentRequest): Promise<void> => {
        try {
            setIsLoading(true);
            if (!isAuthenticated || !accessToken) {
                throw new Error('Not authenticated. Please authenticate first.');
            }

            validatePayment(request.amount, request.currency);
            if (isProcessed(request.paymentRequestId)) {
                return;
            }
            markAsProcessed(request.paymentRequestId);

            logPaymentInitiated(request.paymentRequestId, request.amount);

            updateStatus('newPayment');

            const authUrl = `${getAppBase(config.environment)}/authorize`;

            const authParams = new URLSearchParams({
                payment_request_id: request.paymentRequestId,
                amount: request.amount.toString(),
                currency: request.currency,
                merchant_name: request.merchantBusinessName,
                description: request.description,
                redirect_uri: config.redirectUri,
            });

            updateStatus('awaitingAuthorization');
            logStatusChange(request.paymentRequestId, 'awaitingAuthorization');

            const fullAuthUrl = `${authUrl}?${authParams.toString()}`;

            emitEvent('authenticationSuccessful');

            console.log('Redirect to:', fullAuthUrl);

            updateStatus('authorized');
            logStatusChange(request.paymentRequestId, 'authorized');

            await executePayment(request.paymentRequestId);

        } catch (error) {
            const paymentError: PaymentError = {
                code: 'PAYMENT_INITIATION_FAILED',
                message: error instanceof Error ? error.message : 'Failed to initiate payment',
                details: error instanceof Error ? error.stack : undefined,
                timestamp: new Date(),
            };

            handleError(paymentError);
            emitEvent('paymentFailed');
            updateStatus('failed');
            logError(request.paymentRequestId, error);
            setIsLoading(false);
            throw paymentError;
        }
    }, [config, accessToken, isAuthenticated, updateStatus, emitEvent, handleError, executePayment, isProcessed, markAsProcessed, logPaymentInitiated, logStatusChange, logError]);

    const checkStatus = useCallback(async (requestId: string): Promise<PaymentStatus> => {
        try {
            const apiUrl = `${getApiBase(config.environment)}/v1/payments/${requestId}/status`;

            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                },
            });

            if (!response.ok) {
                throw new Error(`Failed to check payment status: ${response.statusText}`);
            }

            const data = await response.json();
            const status = data.status as PaymentStatus;

            updateStatus(status);
            logStatusChange(requestId, status);
            return status;
        } catch (error) {
            console.error('Error checking payment status:', error);
            return 'undefined';
        }
    }, [config, accessToken, updateStatus, logStatusChange]);

    const cancelPayment = useCallback(async (requestId: string): Promise<boolean> => {
        try {
            const apiUrl = `${getApiBase(config.environment)}/v1/payments/${requestId}/cancel`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                },
            });

            if (!response.ok) {
                throw new Error(`Failed to cancel payment: ${response.statusText}`);
            }

            emitEvent('paymentCancel');
            updateStatus('failed');
            logStatusChange(requestId, 'failed');
            setIsLoading(false);
            return true;
        } catch (error) {
            console.error('Error cancelling payment:', error);
            setIsLoading(false);
            return false;
        }
    }, [config, accessToken, emitEvent, updateStatus, logStatusChange]);

    return {
        initiatePayment,
        checkStatus,
        cancelPayment,
        isLoading,
    };
};
