"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { MERCHANT_NAME, PAYMENT_AMOUNT_GBP } from "@/lib/constant";
import Alert from "@/public/Icons/Alert";
import { useState } from "react";

export default function PaymentSuccess() {
  const router = useRouter();
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleReturn = () => {
    setIsRedirecting(true);
    router.push("/redirect");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FD] px-4">
      <div className="max-w-md w-full rounded-2xl p-8 space-y-6 text-center">
        {/* Success Icon */}
        <div className="flex justify-center">
          <Alert size="large" />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">
            Payment Successful
          </h1>
          <p className="text-sm text-gray-600">
            Your payment of GBP {PAYMENT_AMOUNT_GBP} to {MERCHANT_NAME} has been
            processed successfully via Belyfted Wallet.
          </p>
        </div>

        {/* Details */}
        <div className="space-y-3 bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between text-sm">
            <p className="text-gray-600">Merchant Name</p>
            <p className="font-semibold text-gray-900">{MERCHANT_NAME}</p>
          </div>
          <div className="flex justify-between text-sm">
            <p className="text-gray-600">Payment Amount</p>
            <p className="font-semibold text-gray-900">
              GBP {PAYMENT_AMOUNT_GBP}
            </p>
          </div>
        </div>

        {/* Button */}
        <Button
          type="button"
          onClick={handleReturn}
          disabled={isRedirecting}
          className="w-full py-4 bg-primary cursor-pointer text-white rounded-lg hover:bg-primary-dark transition disabled:opacity-50"
        >
          Return to {MERCHANT_NAME}
        </Button>
      </div>
    </div>
  );
}
