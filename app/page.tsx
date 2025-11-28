"use client";

import Button from "@/components/ui/Button";
import { paymentOptions } from "@/lib/constant";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [method, setMethod] = useState("belyfted");
  const [isLoading, setIsLoading] = useState(false);
  const price = 12.0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      console.log("Processing payment with method:", method);
      router.push("/confirm");
    } catch (error) {
      console.error("Payment error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FD]">
      <main className="flex flex-col items-center justify-center p-6 w-full">
        <form
          onSubmit={handleSubmit}
          className="p-10 max-w-lg w-full space-y-[22px]"
        >
          {/* Header */}
          <div className="space-y-10">
            <h3 className="text-3xl font-semibold leading-[100%] tracking-normal text-gray-900">
              Check Out
            </h3>
            <p className="text-sm text-[#262626]">Select your payment method</p>
          </div>

          {/* Payment Options */}
          <div className="space-y-3">
            {paymentOptions.map((option) => (
              <label
                key={option.value}
                className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer hover:border-gray-400 transition ${
                  method === option.value ? "bg-primary-blue border " : ""
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={option.value}
                  checked={method === option.value}
                  onChange={(e) => setMethod(e.target.value)}
                  className="size-4 mt-1"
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

          {/* Pay Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white text-xs md:text-sm py-4 rounded-xl cursor-pointer hover:bg-primary-dark transition"
          >
            {isLoading
              ? "Processing..."
              : `Pay GBP ₤${price.toFixed(2)} with Belyfted Pay`}
          </Button>
        </form>
      </main>
    </div>
  );
}
