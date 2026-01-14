"use client";
import { useState, useCallback, useEffect } from 'react';
import { useBelyftedPayContext } from '@/lib/BelyftedPayProvider';
import {
    PaymentStatusHookReturn,
    PaymentStatus,
} from '@/lib/types';

// Environment-driven base URLs
const SANDBOX_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_SANDBOX_API_BASE;
const PROD_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_API_BASE;

const getApiBase = (env: 'sandbox' | 'production') =>
    env === 'production' ? PROD_API_BASE : SANDBOX_API_BASE;

export const usePaymentStatus = (paymentRequestId: string): PaymentStatusHookReturn => {
    const { config, accessToken } = useBelyftedPayContext();
    const [status, setStatus] = useState<PaymentStatus>('undefined');
    const [isLoading, setIsLoading] = useState(false);

    const checkStatus = useCallback(async (): Promise<PaymentStatus> => {
        if (!paymentRequestId || !accessToken) {
            return 'undefined';
        }

        setIsLoading(true);

        try {
            const apiUrl = `${getApiBase(config.environment)}/v1/payments/${paymentRequestId}/status`;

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
            const newStatus = data.status as PaymentStatus;

            setStatus(newStatus);
            return newStatus;
        } catch (error) {
            console.error('Error checking payment status:', error);
            return 'undefined';
        } finally {
            setIsLoading(false);
        }
    }, [config, accessToken, paymentRequestId]);

    // Initial status check
    useEffect(() => {
        if (paymentRequestId && accessToken) {
            checkStatus();
        }
    }, [paymentRequestId, accessToken, checkStatus]);

    return {
        status,
        checkStatus,
        isLoading,
    };
};
