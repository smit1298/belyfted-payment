"use client";

import PaymentFlowController from "@/components/PaymentFlowController";
import { PaymentFlowProvider } from "@/context/PaymentFlow";

export default function CheckoutPage() {
  return (
    <PaymentFlowProvider>
      <PaymentFlowController />
    </PaymentFlowProvider>
  );
}
