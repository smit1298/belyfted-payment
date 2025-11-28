"use client";

import { useState } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import Card from "@/components/ui/Card";
import { PrimaryButton } from "@/components/ui/buttons";
import { paymentOptions } from "@/lib/constant";
import { usePaymentFlow } from "@/context/PaymentFlow";

export default function Step1_Checkout() {
  const { goNext, setSelectedWallet } = usePaymentFlow();
  const [method, setMethod] = useState("belyfted");
  const [isLoading, setIsLoading] = useState(false);
  const price = 12.0;

 const handleSubmit = async (e: React.FormEvent) => {
   e.preventDefault();
   setIsLoading(true);

   try {
     // Map method to wallet type
     const wallet = method === "belyfted" ? "gbp" : "ngn";
     setSelectedWallet(wallet);

     console.log("Selected wallet:", wallet);
     goNext();
   } catch (error) {
     console.error("Payment error:", error);
   } finally {
     setIsLoading(false);
   }
 };

  return (
    <PageWrapper>
      <>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Header */}
          <div className="space-y-2 text-center">
            <h3 className="text-3xl font-semibold text-gray-900">Check Out</h3>
            <p className="text-sm text-gray-600">Select your payment method</p>
          </div>

          {/* Payment Options */}
          <div className="space-y-3">
            {paymentOptions.map((option) => (
              <label
                key={option.value}
                className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer hover:border-gray-400 transition ${
                  method === option.value ? "bg-primary-blue border" : ""
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={option.value}
                  checked={method === option.value}
                  onChange={(e) => setMethod(e.target.value)}
                  className="mt-1"
                />
                <div>
                  <p className="font-medium text-gray-900">{option.label}</p>
                  {option.description && (
                    <p className="text-sm text-gray-600">
                      {option.description}
                    </p>
                  )}
                </div>
              </label>
            ))}
          </div>

          {/* Submit Button */}
          <PrimaryButton type="submit" disabled={isLoading}>
            {isLoading
              ? "Processing..."
              : `Pay GBP ₤${price.toFixed(2)} with Belyfted Pay`}
          </PrimaryButton>
        </form>
      </>
    </PageWrapper>
  );
}
