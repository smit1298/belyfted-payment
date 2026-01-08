"use client";

import { useState } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import { usePaymentFlow } from "@/context/PaymentFlow";
import Card from "../ui/Card";
import { GhostButton } from "@/components/ui/buttons";

const banks = [
  { id: "revolute", name: "Revolute", logo: "R" },
  { id: "bank-norwegian-1", name: "Bank Norwegian", logo: "BN" },
  { id: "bank-norwegian-2", name: "Bank Norwegian", logo: "BN" },
  { id: "revolute-2", name: "Revolute", logo: "R" },
  { id: "bank-norwegian-3", name: "Bank Norwegian", logo: "BN" },
  { id: "bank-norwegian-4", name: "Bank Norwegian", logo: "BN" },
  { id: "revolute-3", name: "Revolute", logo: "R" },
  { id: "bank-norwegian-5", name: "Bank Norwegian", logo: "BN" },
  { id: "bank-norwegian-6", name: "Bank Norwegian", logo: "BN" },
  { id: "revolute-4", name: "Revolute", logo: "R" },
  { id: "bank-norwegian-7", name: "Bank Norwegian", logo: "BN" },
  { id: "bank-norwegian-8", name: "Bank Norwegian", logo: "BN" }
];

export default function SelectBank() {
  const { goNextBankStep, goPrevBankStep, setPaymentMethod, goPrev } =
    usePaymentFlow();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBank, setSelectedBank] = useState<string | null>(null);

  const filteredBanks = banks.filter((bank) =>
    bank.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBankClick = (bankId: string) => {
    setSelectedBank(bankId);
    // Move to next step after selection
    setTimeout(() => {
      goNextBankStep();
    }, 300);
  };

  const handleBack = () => {
    setPaymentMethod(null);
  };

  return (
    <PageWrapper>
      <Card>
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={goPrev}
            className="text-sm cursor-pointer text-[#606060] flex items-center gap-1"
          >
            ← Change Payment Method
          </button>
          <h2 className="text-2xl font-semibold text-gray-900">
            Select your Bank
          </h2>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search bank"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Banks Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {filteredBanks.map((bank) => (
            <button
              key={bank.id}
              onClick={() => handleBankClick(bank.id)}
              className={`flex flex-col items-center gap-2 p-4 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition ${
                selectedBank === bank.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold ${
                  bank.name === "Revolute" ? "bg-black" : "bg-purple-600"
                }`}
              >
                {bank.logo === "R" ? (
                  <span>R</span>
                ) : (
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                )}
              </div>
              <span className="text-xs text-center text-gray-700">
                {bank.name}
              </span>
            </button>
          ))}
        </div>

        {/* Footer Text */}
        <p className="text-xs text-gray-600 text-center">
          By continuing, you agree to securely connect your bank via TrueLayer.
        </p>
      </Card>
    </PageWrapper>
  );
}
