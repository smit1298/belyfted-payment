"use client";

import PaymentFlowController from "@/components/PaymentFlowController";
import { PaymentFlowProvider } from "@/context/PaymentFlow";

export default function PaymentPage() {
  return (
    <PaymentFlowProvider>
      <PaymentFlowController />
    </PaymentFlowProvider>
  );
}
