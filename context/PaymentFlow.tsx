"use client";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect
} from "react";
import { useRouter, usePathname } from "next/navigation";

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
  paymentMethod: "wallet" | "bank" | null;
  setPaymentMethod: (method: "wallet" | "bank" | null) => void;
  bankStep: number;
  goNextBankStep: () => void;
  goPrevBankStep: () => void;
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
  const router = useRouter();
  const pathname = usePathname();

  // Initialize step from URL path
  const getStepFromPath = (path: string) => {
    const stepMap: Record<string, number> = {
      "/": 1,
      "/select-payment": 1,
      "/auth": 2,
      "/confirm-payment": 3
    };
    return stepMap[path] || 1;
  };

  const getBankStepFromPath = (path: string) => {
    const bankStepMap: Record<string, number> = {
      "/bank/select": 1,
      "/bank/confirm": 2,
      "/bank/authorize": 3
    };
    return bankStepMap[path] || 1;
  };

  const [currentStep, setCurrentStep] = useState(() =>
    getStepFromPath(pathname)
  );
  const [selectedWallet, setSelectedWallet] = useState<"gbp" | "ngn">("gbp");
  const [pin, setPin] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<
    "pending" | "success" | "failed"
  >("pending");
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "bank" | null>(
    pathname.startsWith("/bank") ? "bank" : null
  );
  const [bankStep, setBankStep] = useState(() => getBankStepFromPath(pathname));

  const goNext = () => {
    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    const routes = ["/select-payment", "/auth", "/confirm-payment"];
    if (nextStep <= routes.length) {
      router.push(routes[nextStep - 1]);
    }
  };

  const goPrev = () => {
    const prevStep = currentStep - 1;
    if (prevStep >= 1) {
      setCurrentStep(prevStep);
      const routes = ["/select-payment", "/auth", "/confirm-payment"];
      router.push(routes[prevStep - 1]);
    }
  };

  const goNextBankStep = () => {
    const nextStep = bankStep + 1;
    setBankStep(nextStep);
    const routes = ["/bank/select", "/bank/confirm", "/bank/authorize"];
    if (nextStep <= routes.length) {
      router.push(routes[nextStep - 1]);
    }
  };

  const goPrevBankStep = () => {
    const prevStep = bankStep - 1;
    if (prevStep >= 1) {
      setBankStep(prevStep);
      const routes = ["/bank/select", "/bank/confirm", "/bank/authorize"];
      router.push(routes[prevStep - 1]);
    } else {
      // Go back to select-payment and clear payment method
      setPaymentMethod(null);
      router.push("/select-payment");
    }
  };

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
        setPaymentStatus,
        paymentMethod,
        setPaymentMethod,
        bankStep,
        goNextBankStep,
        goPrevBankStep
      }}
    >
      {children}
    </PaymentFlowContext.Provider>
  );
};
