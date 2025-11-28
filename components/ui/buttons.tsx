"use client";

import { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  loading?: boolean;
}

// Utility: combine classNames
const cx = (...classes: string[]) => classes.filter(Boolean).join(" ");

export const DangerOutlineButton = ({
  children,
  loading,
  disabled,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    disabled={loading || disabled}
    className={cx(
      "w-full py-4 rounded-xl bg-white border border-[#EE4444] text-[#EE4444] transition",
      loading || disabled
        ? "opacity-50 cursor-not-allowed"
        : "cursor-pointer hover:bg-red-50"
    )}
  >
    {loading ? "Loading..." : children}
  </button>
);

export const YellowButton = ({
  children,
  loading,
  disabled,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    disabled={loading || disabled}
    className={cx(
      "w-full py-4 rounded-xl text-white bg-[#F39c12] transition",
      loading || disabled
        ? "opacity-50 cursor-not-allowed"
        : "cursor-pointer hover:bg-[#e5c48a]"
    )}
  >
    {loading ? "Loading..." : children}
  </button>
);

export const PrimaryButton = ({
  children,
  loading,
  disabled,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    disabled={loading || disabled}
    className={cx(
      "w-full py-4 rounded-xl text-white bg-primary transition",
      loading || disabled
        ? "opacity-50 cursor-not-allowed"
        : "cursor-pointer hover:bg-primary-dark"
    )}
  >
    {loading ? "Loading..." : children}
  </button>
);

export const OutlineButton = ({
  children,
  loading,
  disabled,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    disabled={loading || disabled}
    className={cx(
      "w-full py-4 rounded-xl border border-[#EE4444] text-[#EE4444] transition",
      loading || disabled
        ? "opacity-50 cursor-not-allowed"
        : "cursor-pointer hover:bg-red-50"
    )}
  >
    {loading ? "Loading..." : children}
  </button>
);

export const GhostButton = ({
  children,
  loading,
  disabled,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    disabled={loading || disabled}
    className={cx(
      "text-sm text-primary underline text-center w-full",
      loading || disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
    )}
  >
    {loading ? "Loading..." : children}
  </button>
);
