"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BrandLogo from "@/public/Images/brandLogo.svg";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function SignIn() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    localStorage.setItem("belyfted_user", JSON.stringify({ username }));
    router.push("/checkout");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FD] px-4">
      <div
        className="max-w-[618px]  w-full  bg-white dark:bg-dark.card
 rounded-2xl p-8 shadow-sm space-y-6"
      >
        {/* Back */}
        <button
          onClick={() => router.back()}
          className="text-sm flex items-center gap-1 text-gray-600"
        >
          ← Change Payment Method
        </button>

        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <Image src={BrandLogo} width={84.19} height={66} alt="logo" />
          <p className="text-sm text-gray-500">
            Choose your secure payment method for Jumia Limited
          </p>
        </div>

        {/* Total Payment */}
        <div className="flex items-center justify-between bg-[#F3F3F3] p-4 rounded-lg border">
          <p className="text-sm font-medium text-gray-800">Total Payment</p>
          <p className="font-semibold">GBP 12,000.00</p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <h3 className="font-semibold text-lg">Sign in</h3>
            <p className="text-sm text-gray-500">
              Sign in to authorize your payment
            </p>
          </div>

          {/* Username */}
          <div className="space-y-1">
            <label className="text-sm text-gray-700">Username</label>
            <input
              className="w-full border rounded-lg p-3"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-sm text-gray-700">Password</label>
            <input
              type="password"
              className="w-full border rounded-lg p-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            //  disabled={isLoading}
            className="w-full bg-[#FCDCA7] text-white py-4 rounded-xl cursor-pointer hover:bg-primary-dark transition"
          >
            {false ? "Processing..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}
