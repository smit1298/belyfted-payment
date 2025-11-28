"use client";
import { usePaymentFlow } from "@/context/PaymentFlow";
import Step1_Checkout from "./steps/Step1_Checkout";
import SignIn from "@/app/auth/page";
import Checkout from "./steps/ConfirmPayment";
import PaymentSuccess from "@/app/Success/page";
import PaymentFailed from "@/app/Error/page";
import Step2_SelectWallet from "./steps/Step2_SelectWallet";

export default function PaymentFlowController() {
  const { currentStep, paymentStatus } = usePaymentFlow();

  if (paymentStatus === "success") return <PaymentSuccess />;
  if (paymentStatus === "failed") return <PaymentFailed />;

  switch (currentStep) {
    case 1:
      return <Step1_Checkout />;
    case 2:
      return <Step2_SelectWallet />;
      case 3: 
      return <SignIn />
    case 4:
      return <Checkout />;
    default:
      return <Step1_Checkout />;
  }
}
