"use client";
import { useState, useCallback } from 'react';
import { useBelyftedPayContext } from '@/lib/BelyftedPayProvider';
import { AuthHookReturn, AuthParams, PaymentError } from '@/lib/types';

export const useBelyftedAuth = (): AuthHookReturn => {
    const { isAuthenticated, accessToken, authenticate: contextAuthenticate } = useBelyftedPayContext();
    const [error, setError] = useState<PaymentError | null>(null);

    const authenticate = useCallback(async (params: AuthParams): Promise<void> => {
        try {
            setError(null);
            await contextAuthenticate(params);
        } catch (err) {
            const paymentError: PaymentError = {
                code: 'AUTH_FAILED',
                message: err instanceof Error ? err.message : 'Authentication failed',
                details: err instanceof Error ? err.stack : undefined,
                timestamp: new Date(),
            };
            setError(paymentError);
            throw paymentError;
        }
    }, [contextAuthenticate]);

    return {
        authenticate,
        isAuthenticated,
        accessToken,
        error,
    };
};
