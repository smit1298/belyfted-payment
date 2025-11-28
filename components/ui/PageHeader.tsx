"use client";

import Image from "next/image";
import BrandLogo from "@/public/Images/brandLogo.svg";

interface PageHeaderProps {
  title?: string;
  subtitle?: React.ReactNode;
    showLogo?: boolean;
  className?: string;
}


export default function PageHeader({
  title,
  subtitle,
  showLogo = false,
  className = ""
}: PageHeaderProps) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      {showLogo && (
        <Image src={BrandLogo} width={84} height={66} alt="Belyfted" />
      )}
      {title && (
        <h3 className="text-xl font-semibold text-gray-900 text-center">
          {title}
        </h3>
      )}
      {subtitle && (
        <p className="text-sm text-gray-600 text-center">{subtitle}</p>
      )}
    </div>
  );
}
