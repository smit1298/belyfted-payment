export interface PaymentOption {
    value: string;
    label: string;
    description?: string;
}

export const paymentOptions: PaymentOption[] = [
    {
        value: "belyfted",
        label: "Belyfted Pay",
        description:
            "Pay from your Belyfted wallet or pay with your bank app, no cards needed."
    },
    {
        value: "card",
        label: "Credit/Debit Card"
    }
];

export interface Wallet {
    id: string;
    flag: string;
    name: string;
    amount: string;
}

export const walletData: Wallet[] = [
    {
        id: "gbp",
        flag: "GBPFlag",
        name: "Belyfted GBP Wallet",
        amount: "GBP 1,200.00"
    },
    {
        id: "ngn",
        flag: "NGNFlag",
        name: "Belyfted NGN Wallet",
        amount: "NGN 12,000,000.00"
    }
];

export const availableBalancesData = {
    gbp: 1200,
    ngn: 120000000000
};

export const PAYMENT_AMOUNT_GBP = 12000;

export const MERCHANT_NAME = "Jumia Limited";

export const EXCHANGE_RATE = "1 GBP = 2000 NGN";

export const TRANSACTION_AMOUNT = "GBP 12.00";