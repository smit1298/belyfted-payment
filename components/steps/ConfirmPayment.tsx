"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import PageWrapper from "@/components/layout/PageWrapper";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/ui/PageHeader";
import {
  DangerOutlineButton,
  PrimaryButton
} from "@/components/ui/buttons";

import PINModal from "@/components/ui/PINModal";
import CurrencyConversionAlert from "@/components/ui/CurrencyConversionAlert";

import GBPFlag from "@/public/Images/GBP.svg";
import NGNFlag from "@/public/Images/NGN.svg";

import {
  PAYMENT_AMOUNT_GBP,
  MERCHANT_NAME,
  TRANSACTION_AMOUNT,
  EXCHANGE_RATE,
  availableBalancesData
} from "@/lib/constant";

import { convertCurrency, formatCurrency } from "@/lib/utils";

export default function ConfirmPayment() {

  const [selectedWallet, setSelectedWallet] =
    useState<keyof typeof availableBalancesData>("gbp");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPINModalOpen, setIsPINModalOpen] = useState(false);

  const paymentAmountGbp = PAYMENT_AMOUNT_GBP;

  const displayAmount = useMemo(() => {
    if (selectedWallet === "ngn") {
      const ngnValue = convertCurrency(paymentAmountGbp, "GBP", "NGN");
      return formatCurrency(ngnValue, "NGN");
    }
    return formatCurrency(paymentAmountGbp, "GBP");
  }, [selectedWallet, paymentAmountGbp]);

  const walletOptions = [
    {
      id: "gbp",
      label: "Belyfted GBP Wallet",
      flag: GBPFlag,
      amt: "GBP 1,200.00"
    },
    {
      id: "ngn",
      label: "Belyfted NGN Wallet",
      flag: NGNFlag,
      amt: "NGN 12,000,000.00"
    }
  ];

  const activeWallet = walletOptions.find((w) => w.id === selectedWallet);
  const currentBalance = availableBalancesData[selectedWallet];
  const paymentAmount =
    selectedWallet === "ngn"
      ? convertCurrency(paymentAmountGbp, "GBP", "NGN")
      : paymentAmountGbp;

  const hasSufficientBalance = currentBalance >= paymentAmount;

  const handlePayment = () => setIsPINModalOpen(true);
  const handlePINConfirm = (pin: string) => {
    console.log("PIN entered:", pin);
    setIsPINModalOpen(false);
  };

  return (
    <PageWrapper>
      <Card>
        {/* Header Reused */}
        <PageHeader
          showLogo
          subtitle={
            <>
              Select wallet & confirm payment <br /> for {MERCHANT_NAME}
            </>
          }
        />

        {/* Wallet Selection */}
        <div className="mt-6 text-sm space-y-2">
          <p className="text-gray-700 font-medium">Pay From</p>

          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full border rounded-lg p-3 bg-white flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Image
                  src={activeWallet?.flag ?? GBPFlag}
                  width={20}
                  height={20}
                  alt="flag"
                />
                {activeWallet?.label} – {activeWallet?.amt}
              </span>
              <span className="text-xl">›</span>
            </button>

            {isDropdownOpen && (
              <div className="absolute z-10 bg-white w-full border rounded-lg shadow-md mt-2">
                {walletOptions.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => {
                      setSelectedWallet(w.id as "gbp" | "ngn");
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 p-3 text-sm text-left ${
                      selectedWallet === w.id
                        ? "bg-blue-100"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <Image src={w.flag} width={20} height={20} alt="flag" />
                    {w.label} – {w.amt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Balance + Exchange info */}
        <div className="flex justify-between mt-4 text-sm">
          <p className="font-medium text-gray-700">Available Balance</p>
          <div className="text-right">
            <p className="font-semibold">
              {formatCurrency(
                currentBalance,
                selectedWallet.toUpperCase() as "GBP" | "NGN"
              )}
            </p>
            {!hasSufficientBalance && (
              <p className="text-red-500 text-xs">Insufficient balance</p>
            )}
          </div>
        </div>

        <CurrencyConversionAlert
          selectedWallet={selectedWallet}
          transactionAmount={TRANSACTION_AMOUNT}
          exchangeRate={EXCHANGE_RATE}
        />

        <div className="flex justify-between mt-2 text-sm">
          <p className="font-medium">Payment Amount</p>
          <p className="font-semibold">{displayAmount}</p>
        </div>

        {/* CTA Buttons */}

        <PrimaryButton
          type="submit"
          onClick={handlePayment}
          disabled={!hasSufficientBalance}
        >
          Confirm & Pay Now
        </PrimaryButton>

        <DangerOutlineButton>Cancel Payment</DangerOutlineButton>

        <p className="text-center text-xs text-gray-500 mt-3">
          Secured with Belyfted encryption.
        </p>

        {/* PIN Auth Modal */}
        <PINModal
          isOpen={isPINModalOpen}
          onClose={() => setIsPINModalOpen(false)}
          onConfirm={handlePINConfirm}
        />
      </Card>
    </PageWrapper>
  );
}
