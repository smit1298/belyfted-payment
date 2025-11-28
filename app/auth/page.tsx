"use client";

import { useState } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/ui/PageHeader";
import { YellowButton } from "@/components/ui/buttons";
import { usePaymentFlow } from "@/context/PaymentFlow";

export default function SignIn() {
    const { goNext, goPrev} = usePaymentFlow();
  

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    localStorage.setItem("belyfted_user", JSON.stringify({ username }));
    goNext();
  };

  return (
    <PageWrapper>
      <Card>
        <button
          onClick={goPrev}
          className="text-sm cursor-pointer text-[#606060] flex items-center gap-1"
        >
          ← Change Payment Method
        </button>

        <PageHeader
          showLogo
          subtitle={
            <>
              Choose your secure payment method <br />
              for Jumia Limited
            </>
          }
        />

        <div className="flex items-center justify-between bg-[#F4F4F4] p-4 rounded-lg text-gray-800 border">
          <p className="text-sm font-medium text-[#737373]">Total Payment</p>
          <p className="text-base font-semibold text-[#262626]">
            GBP 12,000.00
          </p>
        </div>

        {/* 🔹 Sign In Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg text-[#262626]">Sign In</h3>
            <p className="text-sm text-gray-500">
              Sign in to authorize your payment
            </p>
          </div>

          <label className="block space-y-1 text-sm">
            <span className="text-gray-700">Username</span>
            <input
              className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-[#FCDCA7]"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label className="block space-y-1 text-sm">
            <span className="text-gray-700">Password</span>
            <input
              type="password"
              className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-[#FCDCA7]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <YellowButton  type="submit">
            Login
          </YellowButton>
        </form>
      </Card>
    </PageWrapper>
  );
}
