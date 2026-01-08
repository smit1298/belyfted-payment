"use client";

import { useRouter } from "next/navigation";
import PageWrapper from "@/components/layout/PageWrapper";
import Card from "@/components/ui/Card";
import { GhostButton } from "@/components/ui/buttons";
import { usePaymentFlow } from "@/context/PaymentFlow";
import Wallet from "@/public/Icons/Wallet";
import PageHeader from "../ui/PageHeader";
import Bank from "@/public/Icons/Bank";
import SelectBank from "./SelectBanks";
import ConfirmConnection from "./ConfirmConnection";
import SecurePayment from "./SecurePayment";

export default function Step2_SelectWallet() {
  const router = useRouter();
  const {
    goNext,
    goPrev,
    selectedWallet,
    paymentMethod,
    setPaymentMethod,
    bankStep
  } = usePaymentFlow();

  const handleWalletClick = () => {
    const isLoggedIn = true; // Simulate login
    if (!isLoggedIn) {
      console.log("Redirect to Auth step");
    } else {
      goNext();
    }
  };

  const handleBankClick = () => {
    setPaymentMethod("bank");
    router.push("/bank/select");
  };

  const walletLabel =
    selectedWallet === "gbp" ? "Belyfted GBP Wallet" : "Belyfted NGN Wallet";

  // If bank payment method is selected, show bank flow steps
  if (paymentMethod === "bank") {
    switch (bankStep) {
      case 1:
        return <SelectBank />;
      case 2:
        return <ConfirmConnection />;
      case 3:
        return <SecurePayment />;
      default:
        return <SelectBank />;
    }
  }

  return (
    <PageWrapper>
      <Card>
        {/* Use PageHeader component */}
        <PageHeader
          showLogo
          subtitle={
            <>
              Choose your secure payment method <br />
              for Jumia Limited
            </>
          }
        />

        {/* Total Payment */}
        <div className="flex justify-between items-center bg-[#F4F4F4] p-4 rounded-lg text-gray-800 mt-4">
          <p className="text-sm font-medium text-[#737373]">Total Payment</p>
          <p className="text-base font-semibold text-[#262626]">
            GBP 12,000.00
          </p>
        </div>

        {/* Wallet Section */}
        <div
          onClick={handleWalletClick}
          className="p-4 border border-[#d3d3d3] rounded-lg bg-[#F4F8FE] flex items-center gap-3 cursor-pointer hover:border-gray-400 transition mt-4"
        >
          <Wallet />
          <div>
            <h3 className="font-medium text-[#262626]">
              Pay with Wallet ({walletLabel})
            </h3>
            <p className="text-xs text-[#166534]">Fast and Secure</p>
          </div>
        </div>
        <div
          onClick={handleBankClick}
          className="p-4 border border-[#d3d3d3] rounded-lg bg-[#F4F8FE] flex items-center gap-3 cursor-pointer hover:border-gray-400 transition mt-4"
        >
          <Bank />
          <div>
            <h3 className="font-medium text-[#262626]">Pay with Bank </h3>
            <p className="text-xs text-gray-600">
              Pay with your bank app to complete your payment.
            </p>
          </div>
        </div>

        {/* Change Payment Method */}
        <GhostButton onClick={goPrev}>Change Payment Method</GhostButton>
      </Card>
    </PageWrapper>
  );
}
