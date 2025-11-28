"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import RedirectingSpinner from "@/public/Gif/redirecting.gif";
import Image from "next/image";
export default function Redirect() {
  const router = useRouter();

  useEffect(() => {
    // Redirect after 3 seconds
    const timer = setTimeout(() => {
      router.push("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FD]">
      <div className="text-center space-y-6">
        {/* Spinner */}
        <div className="flex justify-center"><Image src={RedirectingSpinner} width={50} height={50} alt="Redirecting Spinner" /></div>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="text-xl font-semibold text-gray-900">
            Redirecting you back to Jumia Limited
          </h1>
          <p className="text-sm text-gray-600">
            Thank you for using Belyfted Pay
          </p>
        </div>
      </div>
    </div>
  );
}
