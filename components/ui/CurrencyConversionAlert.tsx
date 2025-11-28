import Conversion from "@/public/Icons/Conversion";

interface CurrencyConversionAlertProps {
  selectedWallet: string;
  transactionAmount: string;
  exchangeRate: string;
}

export default function CurrencyConversionAlert({
  selectedWallet,
  transactionAmount,
  exchangeRate
}: CurrencyConversionAlertProps) {
  if (selectedWallet !== "ngn") return null;

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2">
        <span><Conversion color="warning" size="small" /></span>
        <p className="font-medium text-yellow-900">
          Currency Conversion Applied
        </p>
      </div>
      <div className="flex justify-between text-sm">
        <p className="text-yellow-800">Transaction Amount</p>
        <p className="font-semibold text-yellow-900">{transactionAmount}</p>
      </div>
      <p className="text-xs text-yellow-700">
        is being converted to your wallet currency (NGN).
      </p>
      <div className="flex justify-between text-sm">
        <p className="text-yellow-800">Exchange Rate</p>
        <p className="font-semibold text-yellow-900">{exchangeRate}</p>
      </div>
    </div>
  );
}
