"use client";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  width?: string;
}

export default function Card({ children, width = "max-w-[618px]" }: CardProps) {
  return (
    <div
      className={`${width} w-full bg-white shadow-sm rounded-2xl p-8 space-y-6`}
    >
      {children}
    </div>
  );
}
