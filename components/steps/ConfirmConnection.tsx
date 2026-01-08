"use client";

import { useState } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import { usePaymentFlow } from "@/context/PaymentFlow";
import Card from "../ui/Card";
import PageHeader from "../ui/PageHeader";
import Check from "@/public/Icons/Check";
import Cancel from "@/public/Icons/Cancel";
import Permission from "@/public/Icons/Permission";

export default function ConfirmConnection() {
  const { goNextBankStep, goPrevBankStep } = usePaymentFlow();
  const [isLoading, setIsLoading] = useState(false);

  const handleAuthorise = () => {
    setIsLoading(true);
    // Simulate redirect to bank
    setTimeout(() => {
      goNextBankStep();
      setIsLoading(false);
    }, 1000);
  };

  const handleCancel = () => {
    goPrevBankStep();
  };

  return (
    <PageWrapper>
      <Card>
        {/* Header */}
        <PageHeader showLogo />
        <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">
          Confirm Connection to National Bank
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          You are authorizing a single, secure payment via Open Banking
        </p>

        {/* Merchant and Payment Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex justify-between border-b border-b-[#737373] items-center p-3 ">
            <span className="text-sm text-[#737373]">Merchant Name</span>
            <span className="text-sm font-medium text-gray-900">
              Jumia Limited
            </span>
          </div>
          <div className="flex justify-between items-center p-3 rounded-lg">
            <span className="text-sm text-gray-600">Payment Amount</span>
            <span className="text-sm font-semibold text-gray-900">
              GBP 12,000.00
            </span>
          </div>
        </div>

        {/* Permissions Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-2 mb-3">
            <Permission />
            <h3 className="font-semibold text-blue-900">
              Permissions You Are Granting
            </h3>
          </div>

          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex gap-2">
              <Check />
              <div>
                <span className="font-medium">Payment Initiation:</span>{" "}
                Initiate a one-off transfer of GBP 12,000 from your chosen
                account at National Bank
              </div>
            </li>
            <li className="flex gap-2">
              <Check />
              <div>
                <span className="font-medium">Account Check:</span> View the
                account name and balance for the selected account to confirm
                sufficient funds are available
              </div>
            </li>
            <li className="flex gap-2">
              <Cancel />
              <div>
                <span className="font-medium">NO Access to History:</span>{" "}
                Belyfted Pay will not see or store your transaction history at
                National Bank
              </div>
            </li>
          </ul>

          <p className="text-xs text-gray-600 mt-4 italic">
            Expires immediately after this single payment is complete.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleAuthorise}
            disabled={isLoading}
            className="w-full py-3 px-4 bg-green-500 hover:bg-green-600 rounded-lg text-white font-medium cursor-pointer"
          >
            {isLoading
              ? "Redirecting..."
              : "Authorise & Redirect to Open National Bank"}
          </button>

          <button
            onClick={handleCancel}
            className="w-full py-3 px-4 border border-gray-300 rounded-lg text-red-600 cursor-pointer hover:bg-red-50 transition font-medium"
          >
            Cancel & Choose Another Bank
          </button>
        </div>

        {/* Footer */}
        <p className="text-[14px] text-gray-500 text-center mt-6">
          Secured by TrueLayer, fully compliant with Open Banking regulations.
        </p>
      </Card>
    </PageWrapper>
  );
}
