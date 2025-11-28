"use client";

import { PaymentFlowProvider } from "@/context/PaymentFlow";
import SignIn from "./SignIn";

export default function AuthPageWrapper() {
  return (
    <PaymentFlowProvider>
      <SignIn />
    </PaymentFlowProvider>
  );
}
