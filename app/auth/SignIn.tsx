"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import PageWrapper from "@/components/layout/PageWrapper";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/ui/PageHeader";
import { YellowButton } from "@/components/ui/buttons";
import { usePaymentFlow } from "@/context/PaymentFlow";
import { useAuthStore } from "@/store/useAuthStore";

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  token: string;
  username: string;
}

export default function SignIn() {
  const { goNext, goPrev } = usePaymentFlow();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Dummy login API with unique credentials validation
  const dummyLoginApi = async (
    payload: LoginRequest
  ): Promise<LoginResponse> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (payload.username === "admin" && payload.password === "1234") {
          resolve({
            success: true,
            token: "dummy_token_123",
            username: payload.username
          });
        } else {
          reject(new Error("Invalid username or password"));
        }
      }, 1200);
    });
  };

 const handleLogin = async (e: React.FormEvent) => {
   e.preventDefault();
   setLoading(true);

   try {
     const res = await dummyLoginApi({ username, password });

     setAuth(res);

     await Swal.fire({
       icon: "success",
       title: "Login Successful 🎉",
       text: `Welcome back, ${res.username}!`,
       confirmButtonColor: "#FCDCA7"
     });

     goNext();
   } catch (error: unknown) {
     if (error instanceof Error) {
       Swal.fire({
         icon: "error",
         title: "Login Failed",
         text: error.message,
         confirmButtonColor: "#EE4444"
       });
     } else {
       Swal.fire({
         icon: "error",
         title: "Login Failed",
         text: "An unexpected error occurred",
         confirmButtonColor: "#EE4444"
       });
     }
   } finally {
     setLoading(false);
   }
 };


  const isDisabled =
    username.trim() === "" || password.trim() === "" || loading;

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

          <YellowButton type="submit" disabled={isDisabled}>
            {loading ? "Logging in..." : "Login"}
          </YellowButton>
        </form>
      </Card>
    </PageWrapper>
  );
}
