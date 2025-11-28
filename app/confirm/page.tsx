"use client";

import Wallet from "@/public/Icons/Wallet";
import Image from "next/image";
import BrandLogo from "@/public/Images/brandLogo.svg";
import { useRouter } from "next/navigation";

export default function ConfirmPayment() {
  const router = useRouter();

  const handleWalletClick = () => {
    const isLoggedIn = false; // Simulated login status

    if (!isLoggedIn) {
      router.push("/auth");
    } else {
      router.push("/confirm");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7FC] px-4">
      <div className="max-w-[618px] w-full bg-white shadow-sm rounded-2xl p-6 space-y-6">
        {/* Logo */}
        <div className="flex flex-col w-4/6 mx-auto items-center gap-4">
          <Image src={BrandLogo} width={84.19} height={66} alt="Belyfted" />
          <p className="text-base font-medium text-[#737373] text-center leading-tight">
            Choose your secure payment method for <br /> Jumia Limited
          </p>
        </div>

        <div className="flex justify-between items-center bg-[#F4F4F4] p-4 rounded-lg text-gray-800">
          <p className="text-sm font-medium text-[#737373]">Total Payment</p>
          <p className="text-base font-semibold text-[#262626]">
            GBP 12,000.00
          </p>
        </div>

        {/* WALLET CLICK SECTION */}
        <div
          onClick={handleWalletClick}
          className="p-4 border border-[#d3d3d3] rounded-lg bg-[#F4F8FE] flex items-center gap-3 cursor-pointer hover:border-gray-400 transition"
        >
          <Wallet />
          <div>
            <h3 className="font-medium text-[#262626]">
              Pay with Wallet (Belyfted)
            </h3>
            <p className="text-xs text-[#166534]">Fast and Secure</p>
          </div>
        </div>

        <p
          onClick={() => router.back()}
          className="text-center text-sm text-primary font-medium cursor-pointer underline"
        >
          Change Payment Method
        </p>
      </div>
    </div>
  );
}
