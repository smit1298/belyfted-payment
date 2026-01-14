"use client";
import { useCallback, useState } from 'react';
import { useBelyftedPayContext } from '@/lib/BelyftedPayProvider';
import { validatePayment } from '@/lib/utils/idempotency';
import { usePaymentTracker } from '@/lib/hooks/usePaymentTracker';
import { usePaymentLogger } from '@/lib/hooks/usePaymentLogger';
import {
    BankPaymentHookReturn,
    BankPaymentRequest,
    PaymentStatus,
    PaymentCallbacks,
    PaymentResult,
    PaymentError,
    BankPaymentEvent,
} from '@/lib/types';

// Environment-driven base URLs
const SANDBOX_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_SANDBOX_API_BASE;
const PROD_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_API_BASE;

const getApiBase = (env: 'sandbox' | 'production') =>
    env === 'production' ? PROD_API_BASE : SANDBOX_API_BASE;

export const useBankPayment = (callbacks?: PaymentCallbacks): BankPaymentHookReturn => {
    const { config, accessToken, isAuthenticated } = useBelyftedPayContext();
    const { isProcessed, markAsProcessed } = usePaymentTracker();
    const { logPaymentInitiated, logStatusChange, logPaymentComplete, logError } = usePaymentLogger();
    const [isLoading, setIsLoading] = useState(false);
    const updateStatus = useCallback((status: PaymentStatus) => {
        callbacks?.onStatusChange?.(status);
    }, [callbacks]);

    const emitEvent = useCallback((event: BankPaymentEvent) => {
        callbacks?.onEvent?.(event);
    }, [callbacks]);

    const handleError = useCallback((error: PaymentError) => {
        callbacks?.onError?.(error);
    }, [callbacks]);

    const executeBankPayment = useCallback(async (paymentRequestId: string): Promise<void> => {
        try {
            setIsLoading(true);
            updateStatus('pending');
            logStatusChange(paymentRequestId, 'pending');

            const apiUrl = `${getApiBase(config.environment)}/v1/payments/bank/execute`;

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
                throw new Error(`Bank payment execution failed: ${response.statusText}`);
            }

            const data = await response.json();

            if (data.status === 'completed') {
                updateStatus('completed');

                const result: PaymentResult = {
                    isSuccessful: true,
                    transactionId: data.transaction_id,
                    amount: data.amount,
                    currency: data.currency,
                    timestamp: new Date(),
                };

                callbacks?.onComplete?.(result);
                logPaymentComplete(paymentRequestId, true);
                setIsLoading(false);
            } else if (data.status === 'pending') {
                updateStatus('pending');
                // Keep polling for status
            } else {
                throw new Error('Payment not completed');
            }
        } catch (error) {
            const paymentError: PaymentError = {
                code: 'BANK_PAYMENT_EXECUTION_FAILED',
                message: error instanceof Error ? error.message : 'Failed to execute bank payment',
                details: error instanceof Error ? error.stack : undefined,
                timestamp: new Date(),
            };

            handleError(paymentError);
            emitEvent('genericError');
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
    }, [config, accessToken, updateStatus, callbacks, handleError, emitEvent, logStatusChange, logPaymentComplete, logError]);

    const initiatePayment = useCallback(async (request: BankPaymentRequest): Promise<void> => {
        try {
            setIsLoading(true);
            if (!isAuthenticated || !accessToken) {
                throw new Error('Not authenticated. Please authenticate first.');
            }

            validatePayment(request.amount, request.currency);
            if (isProcessed(request.reference)) {
                return;
            }
            markAsProcessed(request.reference);

            logPaymentInitiated(request.reference, request.amount);
            updateStatus('newPayment');
            emitEvent('paymentInitiated');

            const apiUrl = `${getApiBase(config.environment)}/v1/payments/bank/create`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`,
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
            const paymentRequestId = data.payment_request_id;
            const authorizationUrl = data.authorization_url;

            emitEvent('bankSelectionLoaded');
            emitEvent('confirmPageLoaded');
            emitEvent('bankLaunchedLoaded');
            updateStatus('awaitingAuthorization');
            emitEvent('awaitingAuthorisation');
            logStatusChange(paymentRequestId, 'awaitingAuthorization');

            console.log('Bank authorization URL:', authorizationUrl);

            updateStatus('authorized');
            logStatusChange(paymentRequestId, 'authorized');
            await executeBankPayment(paymentRequestId);

        } catch (error) {
            const paymentError: PaymentError = {
                code: 'BANK_PAYMENT_INITIATION_FAILED',
                message: error instanceof Error ? error.message : 'Failed to initiate bank payment',
                details: error instanceof Error ? error.stack : undefined,
                timestamp: new Date(),
            };

            handleError(paymentError);
            emitEvent('genericError');
            updateStatus('failed');
            logError(request.reference, error);
            setIsLoading(false);
            throw paymentError;
        }
    }, [config, accessToken, isAuthenticated, updateStatus, emitEvent, handleError, executeBankPayment, isProcessed, markAsProcessed, logPaymentInitiated, logStatusChange, logError]);

    const checkStatus = useCallback(async (requestId: string): Promise<PaymentStatus> => {
        try {
            const apiUrl = `${getApiBase(config.environment)}/v1/payments/bank/${requestId}/status`;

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
            console.error('Error checking bank payment status:', error);
            emitEvent('genericError');
            return 'undefined';
        }
    }, [config, accessToken, updateStatus, emitEvent, logStatusChange]);

    return {
        initiatePayment,
        checkStatus,
        isLoading,
    };
};
