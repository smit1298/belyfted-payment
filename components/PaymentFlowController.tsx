"use client";
import { usePaymentFlow } from "@/context/PaymentFlow";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Checkout from "./steps/ConfirmPayment";
import PaymentSuccess from "@/app/Success/page";
import PaymentFailed from "@/app/Error/page";
import Step2_SelectWallet from "./steps/Step2_SelectWallet";
import SignIn from "@/app/auth/SignIn";

export default function PaymentFlowController() {
  const { currentStep, paymentStatus, paymentMethod, bankStep } =
    usePaymentFlow();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (paymentStatus === "success" && pathname !== "/success") {
      router.push("/success");
    } else if (paymentStatus === "failed" && pathname !== "/error") {
      router.push("/error");
    }
  }, [paymentStatus, pathname, router]);

  if (paymentStatus === "success") return <PaymentSuccess />;
  if (paymentStatus === "failed") return <PaymentFailed />;

  // Handle bank payment flow routes
  if (pathname.startsWith("/bank")) {
    return <Step2_SelectWallet />;
  }

  // Handle wallet payment flow
  switch (currentStep) {
    case 1:
      return <Step2_SelectWallet />;
    case 2:
      return <SignIn />;
    case 3:
      return <Checkout />;
    default:
      return <Step2_SelectWallet />;
  }
}
