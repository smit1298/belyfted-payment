# Belyfted Payment Gateway

A modern, secure payment gateway built with Next.js that enables seamless wallet-based transactions with currency conversion support.

## Features

- **Multi-Currency Support**: GBP and NGN wallet payments with real-time conversion
- **Secure PIN Authentication**: 4-digit PIN verification for transactions
- **Payment Status Tracking**: Success and failure screens with detailed transaction info
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **Type-Safe**: Built with TypeScript for better development experience

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js 18.0 or higher
- pnpm (package manager)

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd belyfted-payment
```

2. Install dependencies using pnpm:

```bash
pnpm install
```

## Environment Setup

Currently, the application runs without environment variables. All configuration is hardcoded in `lib/constant.ts`.

**For future use**, if you need to add environment variables, create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_MERCHANT_NAME=Your Merchant Name
NEXT_PUBLIC_EXCHANGE_RATE=2000
```

Note: The `.env.local` file is git-ignored and should never be committed to version control.

## Running the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Key Files

### Constants (`lib/constant.ts`)

All configuration is stored here:

- `PAYMENT_AMOUNT_GBP`: Base payment amount in GBP (default: 12000)
- `EXCHANGE_RATE`: GBP to NGN conversion rate display (default: "1 GBP = 2000 NGN")
- `RATE_GBP_TO_NGN`: Numeric exchange rate for calculations (default: 2000)
- `availableBalancesData`: User wallet balances
  - `gbp`: 1200
  - `ngn`: 12000000
- `MERCHANT_NAME`: Merchant details (default: "Jumia Limited")
- `TRANSACTION_AMOUNT`: Display transaction amount (default: "GBP 12.00")

## Testing PIN Authentication

The app uses hardcoded PIN **1234** for testing:

- **Valid PIN**: `1234` → Shows success screen
- **Invalid PIN**: Any other 4-digit code → Shows error screen

## Payment Flow

1. **Home Page** (`/`)

   - Initial payment method selection

2. **Confirm Page**

   - Payment confirmation with merchant details

3. **Log in**
   - credentials Username: `admin`
   - Password: `1234`


4. **Checkout Page**

   - Select wallet (GBP or NGN)
   - View payment amount with automatic currency conversion
   - See available balance and conversion alert (for NGN)
   - Insufficient balance check prevents payment

5. **PIN Modal**

   - Enter 4-digit transaction PIN
   - Test with PIN: `1234` for success

6. **Success Screen** (`/Success`)

   - Display transaction confirmation
   - Show payment details
   - Button redirects to redirect page

7. **Error Screen** (`/Error`)

   - Display transaction failure
   - Show possible issues
   - Option to retry

8. **Redirect Page** (`/redirect`)
   - 4-second countdown spinner
   - Auto-redirect to home page

## Styling

- **Framework**: Tailwind CSS
- **Font**: Montserrat (Google Fonts)
- **Color Scheme**: Blue primary with gray accents
- **Responsive**: Mobile-first approach

## Building for Production

```bash
pnpm build
```

## Preview Production Build

```bash
pnpm build
pnpm start
```
## Available Scripts

```bash
# Development
pnpm dev

# Build
pnpm build

# Start production server
pnpm start

# Lint
pnpm lint
```

## Component Guide

### Button Component

Reusable button component with loading and disabled states.

### PINModal Component

4-digit PIN entry modal with auto-focus between inputs and PIN validation.

### CurrencyConversionAlert Component

Conditional alert showing conversion details when NGN wallet is selected.

## Future Development

1. would add more dyanmic endpoints to enable transactions other than nigeria alone
2. would also make seamless transaction for non belyfted customers using their bank details, phone number and little kyc to enable them initiate a transaction without having an account thus creating an account at point of transacting

```




