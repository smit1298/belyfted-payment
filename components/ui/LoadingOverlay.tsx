"use client";
export default function LoadingOverlay({
  visible,
  label
}: {
  visible: boolean;
  label?: string;
}) {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center">
      <div className="flex items-center gap-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-100 px-4 py-3 rounded-md shadow-lg">
        <span className="inline-block w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
        <span className="text-sm font-medium">
          {label || "Processing payment…"}
        </span>
      </div>
    </div>
  );
}
