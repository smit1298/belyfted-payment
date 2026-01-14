"use client";
import { useRef } from 'react';

/**
 * Hook to track processed payment requests and prevent duplicates
 */
export const usePaymentTracker = () => {
    const processedRequests = useRef(new Set<string>());

    const isProcessed = (requestId: string): boolean => {
        return processedRequests.current.has(requestId);
    };

    const markAsProcessed = (requestId: string): void => {
        processedRequests.current.add(requestId);
    };

    return { isProcessed, markAsProcessed };
};
