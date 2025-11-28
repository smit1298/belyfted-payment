"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { MERCHANT_NAME } from "@/lib/constant";
import Error from "@/public/Icons/Error";

export default function PaymentFailed() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FD] px-4">
      <div className="max-w-md w-full rounded-2xl p-8 space-y-6 text-center">
        <div className="flex justify-center">
          <Error size="large" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">Payment Failed</h1>
          <p className="text-sm text-gray-600">
            The transaction could not be completed. Please check your details or
            try a different payment method.
          </p>
        </div>

        <div className="bg-[#f9f9f9] border border-[#EE4444] rounded-lg p-4 text-left">
          <p className="font-semibold text-[#981B1B] text-sm mb-2">
            Possible issues:
          </p>
          <p className="text-sm text-[#737373] list-disc list-inside space-y-1">
            Insufficient funds, wallet login expired, or bank rejected the
            transaction.
          </p>
        </div>

        {/* Button */}
        <Button
          type="button"
          onClick={() => router.push("/checkout")}
          className="w-full py-4 cursor-pointer  bg-primary text-white rounded-lg hover:bg-primary-dark transition"
        >
          Return to {MERCHANT_NAME}
        </Button>
      </div>
    </div>
  );
}
