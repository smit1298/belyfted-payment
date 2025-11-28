"use client";

export default function PageWrapper({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FD] px-4">
      {children}
    </div>
  );
}
