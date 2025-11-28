"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface PaymentFlowContextProps {
  currentStep: number;
  goNext: () => void;
  goPrev: () => void;
  selectedWallet: "gbp" | "ngn";
  setSelectedWallet: (wallet: "gbp" | "ngn") => void;
  pin: string;
  setPin: (pin: string) => void;
  paymentStatus: "pending" | "success" | "failed";
  setPaymentStatus: (status: "pending" | "success" | "failed") => void;
}

const PaymentFlowContext = createContext<PaymentFlowContextProps | undefined>(
  undefined
);

export const usePaymentFlow = () => {
  const context = useContext(PaymentFlowContext);
  if (!context) throw new Error("usePaymentFlow must be used inside Provider");
  return context;
};

export const PaymentFlowProvider = ({ children }: { children: ReactNode }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedWallet, setSelectedWallet] = useState<"gbp" | "ngn">("gbp");
  const [pin, setPin] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<
    "pending" | "success" | "failed"
  >("pending");

  const goNext = () => setCurrentStep((prev) => prev + 1);
  const goPrev = () => setCurrentStep((prev) => prev - 1);

  return (
    <PaymentFlowContext.Provider
      value={{
        currentStep,
        goNext,
        goPrev,
        selectedWallet,
        setSelectedWallet,
        pin,
        setPin,
        paymentStatus,
        setPaymentStatus
      }}
    >
      {children}
    </PaymentFlowContext.Provider>
  );
};
