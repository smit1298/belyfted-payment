"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { usePaymentFlow } from "@/context/PaymentFlow";

interface PINModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (pin: string) => void;
}

export default function PINModal({
  isOpen,
  onConfirm
}: PINModalProps) {
  const router = useRouter();
  const [pin, setPin] = useState(["", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
    const {  paymentStatus } = usePaymentFlow();
  

  if (!isOpen) return null;

  const handlePINChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newPin = [...pin];
    newPin[index] = value.replace(/\D/g, "");
    setPin(newPin);

    if (value && index < 3) {
      const next = document.getElementById(
        `pin-${index + 1}`
      ) as HTMLInputElement | null;
      next?.focus();
    }
  };

  const handleConfirm = async () => {
    const pinStr = pin.join("");
    if (pinStr.length === 4) {
      setIsLoading(true);
      onConfirm(pinStr);

      // Simulate payment processing
      setTimeout(() => {
        if (pinStr === "1234") {
          router.push("/Success");
        } else {
          router.push("/Error");
        }
        setPin(["", "", "", ""]);
        setIsLoading(false);
      }, 1500);
    }
  };

  const isComplete = pin.every((d) => d !== "");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 mx-4">
        <h3 className="text-center text-lg font-semibold">
          Enter your Transaction PIN
        </h3>
        <p className="text-start text-sm text-[#303033] ml-[150px] mt-2">
          Enter PIN
        </p>

        <div className="mt-2 flex justify-center gap-3">
          {pin.map((digit, i) => (
            <input
              key={i}
              id={`pin-${i}`}
              type="password"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handlePINChange(i, e.target.value)}
              disabled={isLoading}
              className="w-12 h-12 border rounded-lg text-center text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-100"
            />
          ))}
        </div>

        <div className="mt-2 mr-[150px] text-end">
          <button className="text-sm text-primary">Forgot PIN?</button>
        </div>

        <div className="mt-12">
          <Button
            type="button"
            onClick={handleConfirm}
            disabled={!isComplete || isLoading}
            className={`w-full py-3 rounded-lg cursor-pointer transition ${
              isComplete && !isLoading
                ? "bg-primary text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {isLoading ? "Processing..." : "Confirm"}
          </Button>
        </div>
      </div>
    </div>
  );
}
