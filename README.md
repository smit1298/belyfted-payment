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

## Project Structure

```
belyfted-payment/
app/                # routes: checkout, Success, Error, redirect, layout.tsx  
components/ui/      # UI components (Button, PINModal, CurrencyConversionAlert)  
lib/                # constant.ts, utils.ts  
public/             # images & icons  
styles/             # globals.css
```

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

### Utils (`lib/utils.ts`)

- `convertCurrency(amount, from, to)`: Convert between GBP and NGN
- `formatCurrency(value, currency)`: Format currency for display

## Testing PIN Authentication

The app uses hardcoded PIN **1234** for testing:

- **Valid PIN**: `1234` → Shows success screen
- **Invalid PIN**: Any other 4-digit code → Shows error screen

## Payment Flow

1. **Home Page** (`/`)

   - Initial payment method selection

2. **Confirm Page** (`/confirm`)

   - Payment confirmation with merchant details

3. **Checkout Page** (`/checkout`)

   - Select wallet (GBP or NGN)
   - View payment amount with automatic currency conversion
   - See available balance and conversion alert (for NGN)
   - Insufficient balance check prevents payment

4. **PIN Modal**

   - Enter 4-digit transaction PIN
   - Test with PIN: `1234` for success

5. **Success Screen** (`/Success`)

   - Display transaction confirmation
   - Show payment details
   - Button redirects to redirect page

6. **Error Screen** (`/Error`)

   - Display transaction failure
   - Show possible issues
   - Option to retry

7. **Redirect Page** (`/redirect`)
   - 4-second countdown spinner
   - Auto-redirect to home page

## Customization

### Updating Exchange Rate

Edit `lib/constant.ts`:

```typescript
export const EXCHANGE_RATE = "1 GBP = 2000 NGN"; // Display format
export const RATE_GBP_TO_NGN = 2000; // Numeric value for calculations
```

### Changing Merchant Name

```typescript
export const MERCHANT_NAME = "Your Merchant Name";
```

### Modifying Payment Amount

```typescript
export const PAYMENT_AMOUNT_GBP = 12000; // Amount in GBP
```

### Updating Wallet Balances

```typescript
export const availableBalancesData = {
  gbp: 1200, // GBP wallet balance
  ngn: 12000000 // NGN wallet balance
};
```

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

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Vercel will automatically build and deploy

See [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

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

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly with PIN `1234`
4. Submit a pull request

## Troubleshooting

### Font not applying globally

```bash
# Clear build cache
rm -rf .next

# Restart dev server
pnpm dev
```

### Module not found errors

```bash
# Reinstall dependencies
pnpm install

# Restart dev server
pnpm dev
```

### Currency conversion issues

- Verify `RATE_GBP_TO_NGN` value in `lib/constant.ts`
- Check `convertCurrency()` function in `lib/utils.ts`
- Ensure wallet selection updates the display amount

## License

This project is licensed under the MIT License.

## Support

For issues or questions, please contact the development team.
