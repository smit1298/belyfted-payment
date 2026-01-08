"use client";

import { useState, useEffect } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import { usePaymentFlow } from "@/context/PaymentFlow";
import Card from "../ui/Card";
import PageHeader from "../ui/PageHeader";

export default function SecurePayment() {
  const { setPaymentStatus, goPrevBankStep } = usePaymentFlow();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const accessCode = "31447";

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // When timer expires, set payment as failed
          setPaymentStatus("failed");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate auto-update after payment (for demo purposes)
    const autoComplete = setTimeout(() => {
      setPaymentStatus("success");
    }, 15000); // Auto complete after 15 seconds for demo

    return () => {
      clearInterval(timer);
      clearTimeout(autoComplete);
    };
  }, [setPaymentStatus]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleCancel = () => {
    goPrevBankStep();
  };

  return (
    <PageWrapper>
      <Card>
        {/* Header */}
        <PageHeader showLogo />

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Secure Payment Authorization
          </h2>
          <p className="text-sm text-gray-600">
            Almost there, Just follow these steps to finish
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4 mb-8">
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center text-[#042656]  justify-center font-semibold">
              1
            </div>
            <p className="text-[#737373] pt-1">
              Log in to your{" "}
              <span className="font-medium">
                National Bank Mobile Banking App
              </span>
            </p>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-[#042656] font-semibold">
              2
            </div>
            <p className="text-black pt-1">
              Navigate to{" "}
              <span className="font-semibold">
                Security &gt; Third Party Permissions.
              </span>
            </p>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-[#042656] font-semibold">
              3
            </div>
            <p className="text-[#737373] pt-1">
              Enter the following Access Code into your mobile app to confirm
              the payment.
            </p>
          </div>
        </div>

        {/* Access Code Box */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 mb-6 bg-[#F4F8FE]">
          <p className="text-center text-sm text-gray-600 mb-2">
            Access Code (Valid for 5 minutes)
          </p>
          <h1 className="text-5xl font-bold text-center text-gray-900 mb-4">
            {accessCode}
          </h1>
          <p className="text-center text-sm text-gray-500">
            {formatTime(timeLeft)}
          </p>
        </div>

        {/* Auto-update notice */}
        <p className="text-xs text-gray-600 text-center mb-6">
          This screen automatically updates once authentication is complete in
          your mobile app.
        </p>

        {/* Cancel Button */}
        <button
          onClick={handleCancel}
          className="w-full text-red-600 cursor-pointer hover:text-red-700 font-medium py-2"
        >
          Cancel Payment
        </button>
      </Card>
    </PageWrapper>
  );
}
