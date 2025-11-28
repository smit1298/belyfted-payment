export const RATE_GBP_TO_NGN = 2000;
export function convertCurrency(
    amount: number,
    from: "GBP" | "NGN",
    to: "GBP" | "NGN"
): number {
    if (from === to) return amount;
    if (from === "GBP" && to === "NGN") return amount * RATE_GBP_TO_NGN;
    if (from === "NGN" && to === "GBP") return amount / RATE_GBP_TO_NGN;
    throw new Error("Unsupported currency pair");
}

export function formatCurrency(value: number, currency: "GBP" | "NGN") {
    if (currency === "GBP") {
        return `GBP ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `NGN ${Math.round(value).toLocaleString()}`;
}
