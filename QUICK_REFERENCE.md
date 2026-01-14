# Belyfted Pay SDK - Quick Reference Guide

## 📦 What's Been Created

Your payment project has been restructured as an SDK that works with both React and vanilla JavaScript/HTML projects.

### New Files Created

1. **`lib/types.ts`** - All TypeScript type definitions
2. **`lib/BelyftedPayProvider.tsx`** - React context provider
3. **`lib/hooks/useBelyftedAuth.ts`** - Authentication hook
4. **`lib/hooks/useWalletPayment.ts`** - Wallet payment hook
5. **`lib/hooks/useBankPayment.ts`** - Bank payment hook
6. **`lib/hooks/usePaymentStatus.ts`** - Payment status monitoring hook
7. **`lib/BelyftedPay.ts`** - Vanilla JavaScript SDK class
8. **`lib/index.ts`** - Main export file
9. **`SDK_DOCUMENTATION.md`** - Complete SDK documentation
10. **`public/vanilla-js-example.html`** - Example vanilla JS implementation

---

## 🚀 Quick Start

### For React/Next.js Projects

```tsx
// 1. Wrap your app with the provider
import { BelyftedPayProvider } from "@/lib";

const config = {
  clientId: process.env.NEXT_PUBLIC_BELYFTED_CLIENT_ID!,
  clientSecret: process.env.NEXT_PUBLIC_BELYFTED_CLIENT_SECRET!,
  environment: "sandbox",
  redirectUri: "https://yourapp.com/callback",
  encryptionKey: process.env.NEXT_PUBLIC_BELYFTED_ENCRYPTION_KEY!
};

<BelyftedPayProvider config={config}>
  <YourApp />
</BelyftedPayProvider>;

// 2. Use the hooks in your components
import { useWalletPayment } from "@/lib";

const { initiatePayment } = useWalletPayment({
  onComplete: (result) => {
    if (result.isSuccessful) {
      // Handle success
    }
  }
});
```

### For Vanilla JavaScript/HTML Projects

```html
<!-- Include the SDK -->
<script type="module">
  import BelyftedPay from "/lib/BelyftedPay.js";

  const belyftedPay = new BelyftedPay({
    clientId: "your_client_id",
    clientSecret: "your_client_secret",
    environment: "sandbox",
    redirectUri: "https://yourapp.com/callback",
    encryptionKey: "your_encryption_key"
  });

  // Authenticate
  await belyftedPay.authenticate();

  // Initiate payment
  await belyftedPay.initiateWalletPayment(request, callbacks);
</script>
```

---

## 🎯 Key Features

### ✅ Payment Methods

- **Wallet Payments** - Direct from Belyfted wallet balance
- **Bank Payments** - Open Banking via TrueLayer

### ✅ Event System

All payment methods support callbacks:

- `onStatusChange` - Payment status updates
- `onComplete` - Payment completion (success/failure)
- `onEvent` - SDK events (cancel, authentication, etc.)
- `onError` - Error handling

### ✅ Payment Statuses

- `newPayment`
- `awaitingAuthorization`
- `authorized`
- `pending`
- `completed`
- `failed`

### ✅ Dual Platform Support

- Works in React/Next.js applications
- Works in vanilla JavaScript/HTML projects
- TypeScript support included

---

## 📚 Available Hooks (React)

### useBelyftedAuth()

```tsx
const { authenticate, isAuthenticated, accessToken, error } = useBelyftedAuth();
```

### useWalletPayment(callbacks?)

```tsx
const { initiatePayment, checkStatus, cancelPayment } = useWalletPayment({
  onStatusChange: (status) => {},
  onComplete: (result) => {},
  onEvent: (event) => {},
  onError: (error) => {}
});
```

### useBankPayment(callbacks?)

```tsx
const { initiatePayment, checkStatus } = useBankPayment({
  onStatusChange: (status) => {},
  onComplete: (result) => {},
  onEvent: (event) => {},
  onError: (error) => {}
});
```

### usePaymentStatus(paymentRequestId)

```tsx
const { status, checkStatus, isLoading } = usePaymentStatus("payment_123");
```

---

## 🔧 Vanilla JS API

### Constructor

```javascript
const belyftedPay = new BelyftedPay(config);
```

### Methods

- `authenticate(scope)` - Authenticate with Belyfted API
- `initiateWalletPayment(request, callbacks)` - Start wallet payment
- `executeWalletPayment(paymentRequestId, callbacks)` - Execute wallet payment
- `initiateBankPayment(request, callbacks)` - Start bank payment
- `checkPaymentStatus(paymentRequestId)` - Check payment status
- `cancelPayment(paymentRequestId)` - Cancel a payment
- `getAuthStatus()` - Get current authentication status

---

## 🔐 Configuration

All SDK instances require this configuration:

```typescript
{
  clientId: string; // Your Belyfted client ID
  clientSecret: string; // Your Belyfted client secret
  environment: "sandbox" | "production";
  redirectUri: string; // OAuth redirect URI
  encryptionKey: string; // Encryption key for secure comms
}
```

⚠️ **Security Note**: Never commit credentials to version control. Use environment variables.

---

## 🎨 Example Usage Patterns

### React - Complete Payment Flow

```tsx
function CheckoutPage() {
  const [status, setStatus] = useState("idle");

  const { initiatePayment } = useWalletPayment({
    onStatusChange: setStatus,
    onComplete: (result) => {
      if (result.isSuccessful) {
        router.push("/success");
      }
    }
  });

  const handlePayment = async () => {
    await initiatePayment({
      paymentRequestId: "req_123",
      amount: 100.0,
      currency: "GBP",
      reference: "ORDER-123",
      description: "Order payment",
      merchantBusinessName: "My Store"
    });
  };

  return <button onClick={handlePayment}>Pay Now</button>;
}
```

### Vanilla JS - Complete Payment Flow

```javascript
const paymentBtn = document.getElementById("pay-btn");

paymentBtn.addEventListener("click", async () => {
  await belyftedPay.initiateWalletPayment(
    {
      paymentRequestId: "req_123",
      amount: 100.0,
      currency: "GBP",
      reference: "ORDER-123",
      description: "Order payment",
      merchantBusinessName: "My Store"
    },
    {
      onStatusChange: (status) => {
        console.log("Status:", status);
      },
      onComplete: (result) => {
        if (result.isSuccessful) {
          window.location.href = "/success.html";
        }
      }
    }
  );
});
```

---

## 📖 Documentation Files

- **`SDK_DOCUMENTATION.md`** - Complete SDK documentation with all features
- **`README.md`** - Original project README (can be updated)
- **`QUICK_REFERENCE.md`** - This file

---

## 🧪 Testing

### Sandbox Environment

Use `environment: 'sandbox'` for testing. No real money is processed.

### Example Test Flow

1. Authenticate with the SDK
2. Initiate a wallet or bank payment
3. Monitor status changes via callbacks
4. Handle completion in `onComplete` callback

---

## 🔗 API Endpoints

The SDK automatically uses the correct endpoints based on environment:

### Sandbox

- Auth: `https://sandbox-api.belyfted.com/oauth/token`
- Payments: `https://sandbox-api.belyfted.com/v1/payments/*`

### Production

- Auth: `https://api.belyfted.com/oauth/token`
- Payments: `https://api.belyfted.com/v1/payments/*`

---

## ❗ Common Issues

### "Not authenticated" error

- Make sure to call `authenticate()` before initiating payments
- Check that credentials are correct

### Payment not completing

- Ensure you're polling for status updates
- Check that redirect URIs match exactly

### TypeScript errors

- All types are exported from `@/lib/types`
- Import types as needed: `import type { PaymentStatus } from '@/lib/types'`

---

## 📞 Support

- Check `SDK_DOCUMENTATION.md` for detailed information
- Review example in `public/vanilla-js-example.html`
- Contact: support@belyfted.com

---

## ✨ Next Steps

1. Update your environment variables with real credentials
2. Test the SDK in sandbox environment
3. Integrate into your existing payment flows
4. Review and customize the example implementations
5. Deploy to production when ready

---

**Note**: The SDK is designed to work alongside your existing Next.js application while also being usable as a standalone library for vanilla JavaScript projects.
