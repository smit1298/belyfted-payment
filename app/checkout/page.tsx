"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import BrandLogo from "@/public/Images/brandLogo.svg";
import GBPFlag from "@/public/Images/GBP.svg";
import NGNFlag from "@/public/Images/NGN.svg";
import { useState, useMemo } from "react";
import { convertCurrency, formatCurrency } from "@/lib/utils";
import {
  PAYMENT_AMOUNT_GBP,
  MERCHANT_NAME,
  EXCHANGE_RATE,
  TRANSACTION_AMOUNT,
  availableBalancesData
} from "@/lib/constant";
import CurrencyConversionAlert from "@/components/ui/CurrencyConversionAlert";
import Button from "@/components/ui/Button";
import PINModal from "@/components/ui/PINModal";

export default function Checkout() {
  const router = useRouter();
  const [selectedWallet, setSelectedWallet] = useState("gbp");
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

  const currentBalance =
    availableBalancesData[selectedWallet as keyof typeof availableBalancesData];
  const paymentAmount =
    selectedWallet === "ngn"
      ? convertCurrency(paymentAmountGbp, "GBP", "NGN")
      : paymentAmountGbp;

  const hasSufficientBalance = currentBalance >= paymentAmount;

  const wallets = [
    {
      id: "gbp",
      flag: GBPFlag,
      name: "Belyfted GBP Wallet",
      amount: "GBP 1,200.00"
    },
    {
      id: "ngn",
      flag: NGNFlag,
      name: "Belyfted NGN Wallet",
      amount: "NGN 12,000,000.00"
    }
  ];

  const currentWallet = wallets.find((w) => w.id === selectedWallet);

  const handlePaymentClick = () => {
    setIsPINModalOpen(true);
  };

  const handlePINConfirm = (pin: string) => {
    console.log("PIN entered:", pin);
    setIsPINModalOpen(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FD] px-4">
      <div className="max-w-[618px] w-full bg-white rounded-2xl p-8 shadow-sm space-y-6">
        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <Image src={BrandLogo} width={84.19} height={66} alt="logo" />
        </div>

        <h3 className="text-xl font-bold text-gray-900">
          Confirm Wallet Payment
        </h3>
        <p className="text-sm text-gray-600">
          Select your source wallet and confirm final amount
        </p>

        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <p className="font-medium">Merchant Name</p>
            <p className="font-semibold">{MERCHANT_NAME}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium">Pay From</p>

            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between gap-3 border rounded-lg p-3 bg-white hover:border-gray-400 transition"
              >
                <span className="flex items-center gap-2">
                  <Image
                    src={currentWallet?.flag}
                    width={20}
                    height={20}
                    alt="flag"
                  />
                  {currentWallet?.name} - {currentWallet?.amount}
                </span>
                <span>›</span>
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 border rounded-lg bg-white shadow-md z-10">
                  {wallets.map((wallet) => (
                    <button
                      key={wallet.id}
                      onClick={() => {
                        setSelectedWallet(wallet.id);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 text-left transition ${
                        selectedWallet === wallet.id
                          ? "bg-blue-100"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Image
                          src={wallet.flag}
                          width={20}
                          height={20}
                          alt="flag"
                        />
                        {wallet.name} - {wallet.amount}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between text-sm">
            <p className="font-medium">Available Balance</p>
            <div className="text-right">
              <p className="font-semibold">
                {selectedWallet === "ngn"
                  ? formatCurrency(availableBalancesData.ngn, "NGN")
                  : formatCurrency(availableBalancesData.gbp, "GBP")}
              </p>
              {!hasSufficientBalance && (
                <p className="text-xs text-red-500">Insufficient balance</p>
              )}
            </div>
          </div>

          <CurrencyConversionAlert
            selectedWallet={selectedWallet}
            transactionAmount={TRANSACTION_AMOUNT}
            exchangeRate={EXCHANGE_RATE}
          />

          <div className="flex justify-between text-sm">
            <p className="font-medium">Payment Amount</p>
            <p className="font-semibold">{displayAmount}</p>
          </div>
        </div>

        <Button
          type="button"
          disabled={!hasSufficientBalance}
          onClick={handlePaymentClick}
          className={`w-full py-4 rounded-xl cursor-pointer transition ${
            hasSufficientBalance
              ? "bg-primary text-white hover:bg-primary-dark"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Confirm and Pay Now
        </Button>

        <Button
          type="button"
          className="w-full py-4 rounded-xl bg-white cursor-pointer !text-[#EE4444] border border-[#EE4444] hover:bg-red-50 transition"
          onClick={() => router.push("/")}
        >
          Cancel Payment
        </Button>

        <p className="text-center text-xs text-gray-500">
          Your transaction is secured by Belyfted&apos;s encryption protocols.
        </p>

        <PINModal
          isOpen={isPINModalOpen}
          onClose={() => setIsPINModalOpen(false)}
          onConfirm={handlePINConfirm}
        />
      </div>
    </div>
  );
}
