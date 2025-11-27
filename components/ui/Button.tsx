"use client";

import React from "react";
import clsx from "clsx";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  bg?: string; 
  color?: string; 
  radius?: string; 
  padding?: string;
  className?: string; 
}

export default function Button({
  children,
  onClick,
  bg = "bg-[#042656]",
  color = "text-white",
  radius = "rounded-full",
  padding = "px-10 py-3",
  className
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        bg,
        color,
        radius,
        padding,
        "font-medium transition hover:opacity-90",
        className
      )}
    >
      {children}
    </button>
  );
}
