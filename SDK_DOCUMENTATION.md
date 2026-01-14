# Belyfted Pay SDK Documentation

The Belyfted Pay SDK enables third-party ecommerce applications to integrate Open Banking payment functionality through Belyfted's payment platform. The SDK supports two payment methods:

- **Belyfted Wallet**: Direct payments from users' Belyfted wallet balance
- **Bank Payments**: Open Banking payments via TrueLayer integration

## Table of Contents

1. [Installation](#installation)
2. [React Integration](#react-integration)
3. [Vanilla JavaScript Integration](#vanilla-javascript-integration)
4. [Authentication](#authentication)
5. [Payment Methods](#payment-methods)
6. [API Reference](#api-reference)
7. [Events & Callbacks](#events--callbacks)
8. [Best Practices](#best-practices)

---

## Installation

For React projects, the SDK is already included in your project under the `lib` directory.

For vanilla JavaScript/HTML projects, you can include the SDK directly:

```html
<script src="/lib/BelyftedPay.js"></script>
```

---

## React Integration

### 1. Wrap Your App with BelyftedPayProvider

```tsx
import { BelyftedPayProvider } from "@/lib";

const config = {
  clientId: process.env.NEXT_PUBLIC_BELYFTED_CLIENT_ID!,
  clientSecret: process.env.NEXT_PUBLIC_BELYFTED_CLIENT_SECRET!,
  environment: "sandbox", // or 'production'
  redirectUri: "https://yourapp.com/payment/callback",
  encryptionKey: process.env.NEXT_PUBLIC_BELYFTED_ENCRYPTION_KEY!
};

function App() {
  return (
    <BelyftedPayProvider config={config}>
      <YourApp />
    </BelyftedPayProvider>
  );
}
```

### 2. Authenticate with Belyfted

```tsx
import { useBelyftedAuth } from "@/lib";
import { useEffect } from "react";

function PaymentComponent() {
  const { authenticate, isAuthenticated, error } = useBelyftedAuth();

  useEffect(() => {
    const getToken = async () => {
      try {
        await authenticate({
          grantType: "client_credentials",
          scope: "payment:create payment:read"
        });
      } catch (err) {
        console.error("Authentication failed:", err);
      }
    };

    if (!isAuthenticated) {
      getToken();
    }
  }, [authenticate, isAuthenticated]);

  return (
    <div>
      {isAuthenticated ? (
        <p>Ready to accept payments</p>
      ) : (
        <p>Authenticating...</p>
      )}
    </div>
  );
}
```

### 3. Wallet Payment Implementation

```tsx
import { useWalletPayment } from "@/lib";
import { useState } from "react";

function WalletPaymentScreen() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("idle");

  const { initiatePayment, checkStatus, cancelPayment } = useWalletPayment({
    onStatusChange: (status) => {
      console.log("Payment status:", status);
      setPaymentStatus(status);
    },
    onComplete: (result) => {
      setIsProcessing(false);
      if (result.isSuccessful) {
        window.location.href = `/success?txn=${result.transactionId}`;
      } else {
        alert(`Payment failed: ${result.errorMessage}`);
      }
    },
    onEvent: (event) => {
      console.log("Payment event:", event);
    },
    onError: (error) => {
      console.error("Payment error:", error);
      setIsProcessing(false);
    }
  });

  const handleWalletPayment = async () => {
    setIsProcessing(true);

    try {
      // Create payment request on your backend first
      const paymentRequestId = await createPaymentRequestOnBackend();

      await initiatePayment({
        paymentRequestId,
        amount: 100.0,
        currency: "GBP",
        reference: `ORDER-${Date.now()}`,
        description: "Payment for Order #12345",
        merchantBusinessName: "Your Store Name"
      });
    } catch (error) {
      console.error("Payment initiation failed:", error);
      setIsProcessing(false);
    }
  };

  return (
    <div>
      <button onClick={handleWalletPayment} disabled={isProcessing}>
        {isProcessing ? "Processing..." : "Pay with Wallet"}
      </button>
      {isProcessing && <p>Status: {paymentStatus}</p>}
    </div>
  );
}
```

### 4. Bank Payment Implementation

```tsx
import { useBankPayment } from "@/lib";
import { useState } from "react";

function BankPaymentScreen() {
  const [isProcessing, setIsProcessing] = useState(false);

  const { initiatePayment } = useBankPayment({
    onStatusChange: (status) => {
    //   console.log("Payment status:", status);
    },
    onComplete: (result) => {
      setIsProcessing(false);
      if (result.isSuccessful) {
        window.location.href = `/success?txn=${result.transactionId}`;
      }
    },
    onError: (error) => {
      console.error("Payment error:", error);
      setIsProcessing(false);
    }
  });

  const handleBankPayment = async () => {
    setIsProcessing(true);

    try {
      await initiatePayment({
        amount: 150.0,
        currency: "GBP",
        reference: `ORDER-${Date.now()}`,
        description: "Payment for Order #67890",
        merchantBusinessName: "Your Store Name",
        redirectUri: "https://yourapp.com/payment/callback"
      });
    } catch (error) {
      console.error("Bank payment initiation failed:", error);
      setIsProcessing(false);
    }
  };

  return (
    <div>
      <button onClick={handleBankPayment} disabled={isProcessing}>
        {isProcessing ? "Processing..." : "Pay with Bank"}
      </button>
    </div>
  );
}
```

### 5. Monitor Payment Status

```tsx
import { usePaymentStatus } from "@/lib";
import { useEffect } from "react";

function PaymentStatusMonitor({
  paymentRequestId
}: {
  paymentRequestId: string;
}) {
  const { status, checkStatus, isLoading } = usePaymentStatus(paymentRequestId);

  useEffect(() => {
    // Poll for status every 2 seconds
    const interval = setInterval(async () => {
      const currentStatus = await checkStatus();

      // Stop polling if payment is in final state
      if (currentStatus === "completed" || currentStatus === "failed") {
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [checkStatus]);

  return (
    <div>
      <p>Payment Status: {status}</p>
      {isLoading && <p>Checking status...</p>}
    </div>
  );
}
```

---

## Vanilla JavaScript Integration

### 1. Include the SDK

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Belyfted Payment</title>
  </head>
  <body>
    <div id="payment-container">
      <h1>Checkout</h1>
      <button id="wallet-payment-btn">Pay with Wallet</button>
      <button id="bank-payment-btn">Pay with Bank</button>
      <div id="status"></div>
    </div>

    <script src="/lib/BelyftedPay.js"></script>
    <script src="/app.js"></script>
  </body>
</html>
```

### 2. Initialize and Use the SDK

```javascript
// app.js
const config = {
  clientId: "your_client_id",
  clientSecret: "your_client_secret",
  environment: "sandbox",
  redirectUri: "https://yourapp.com/payment/callback",
  encryptionKey: "your_encryption_key"
};

// Initialize SDK
const belyftedPay = new BelyftedPay(config);

// Authenticate on page load
async function init() {
  try {
    await belyftedPay.authenticate("payment:create payment:read");
    console.log("Authentication successful");
  } catch (error) {
    console.error("Authentication failed:", error);
  }
}

// Wallet payment handler
document
  .getElementById("wallet-payment-btn")
  .addEventListener("click", async () => {
    const statusDiv = document.getElementById("status");

    try {
      // First, create payment request on your backend
      const paymentRequestId = await createPaymentRequestOnBackend();

      // Initiate wallet payment with callbacks
      await belyftedPay.initiateWalletPayment(
        {
          paymentRequestId: paymentRequestId,
          amount: 100.0,
          currency: "GBP",
          reference: `ORDER-${Date.now()}`,
          description: "Payment for Order #12345",
          merchantBusinessName: "Your Store Name"
        },
        {
          onStatusChange: (status) => {
            statusDiv.textContent = `Status: ${status}`;
          },
          onComplete: (result) => {
            if (result.isSuccessful) {
              window.location.href = `/success.html?txn=${result.transactionId}`;
            } else {
              alert(`Payment failed: ${result.errorMessage}`);
            }
          },
          onEvent: (event) => {
            console.log("Event:", event);
          },
          onError: (error) => {
            console.error("Error:", error);
            alert(`Error: ${error.message}`);
          }
        }
      );
    } catch (error) {
      console.error("Payment initiation failed:", error);
      statusDiv.textContent = "Payment failed";
    }
  });

// Bank payment handler
document
  .getElementById("bank-payment-btn")
  .addEventListener("click", async () => {
    const statusDiv = document.getElementById("status");

    try {
      await belyftedPay.initiateBankPayment(
        {
          amount: 150.0,
          currency: "GBP",
          reference: `ORDER-${Date.now()}`,
          description: "Payment for Order #67890",
          merchantBusinessName: "Your Store Name",
          redirectUri: "https://yourapp.com/payment/callback"
        },
        {
          onStatusChange: (status) => {
            statusDiv.textContent = `Status: ${status}`;
          },
          onEvent: (event) => {
            console.log("Event:", event);
          },
          onError: (error) => {
            console.error("Error:", error);
            alert(`Error: ${error.message}`);
          }
        }
      );
    } catch (error) {
      console.error("Bank payment initiation failed:", error);
      statusDiv.textContent = "Payment failed";
    }
  });

// Helper function to create payment request on backend
async function createPaymentRequestOnBackend() {
  const response = await fetch("/api/create-payment-intent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: 100.0,
      currency: "GBP",
      reference: `ORDER-${Date.now()}`
    })
  });

  const data = await response.json();
  return data.paymentRequestId;
}

// Initialize on page load
init();
```

---

## Authentication

### Authentication Parameters

| Parameter | Type                 | Description                                                          |
| --------- | -------------------- | -------------------------------------------------------------------- |
| grantType | 'client_credentials' | OAuth 2.0 grant type                                                 |
| scope     | string               | Space-separated list of scopes (e.g., 'payment:create payment:read') |

---

## Payment Methods

### Wallet Payment User Journey

1. **Payment Request Creation**: Create payment request on Belyfted server
2. **Authentication**: User logs in to their Belyfted account
3. **Authorization**: User authorizes the payment from their wallet
4. **Payment Execution**: SDK executes the payment
5. **Result Display**: User sees success/failure screen

### Bank Payment User Journey

1. **Bank Selection**: User selects their bank from the SDK UI
2. **Consent Screen**: User sees consent screen
3. **Bank Redirect**: Redirected to bank's website
4. **Bank Authentication**: User logs in and authorizes payment
5. **Result Display**: SDK shows payment result

---

## API Reference

### Types

#### PaymentStatus

```typescript
type PaymentStatus =
  | "newPayment"
  | "awaitingAuthorization"
  | "authorized"
  | "pending"
  | "completed"
  | "failed"
  | "undefined";
```

#### WalletPaymentEvent

```typescript
type WalletPaymentEvent =
  | "paymentCancel"
  | "paymentAuthorizationCancel"
  | "paymentSuccessful"
  | "paymentFailed"
  | "authenticationSuccessful"
  | "authenticationFailed";
```

#### BankPaymentEvent

```typescript
type BankPaymentEvent =
  | "paymentInitiated"
  | "awaitingAuthorisation"
  | "genericError"
  | "bankSelectionLoaded"
  | "confirmPageLoaded"
  | "bankLaunchedLoaded";
```

---

## Events & Callbacks

All payment methods accept an optional callbacks object:

```typescript
interface PaymentCallbacks {
  onStatusChange?: (status: PaymentStatus) => void;
  onComplete?: (result: PaymentResult) => void;
  onEvent?: (event: PaymentEvent) => void;
  onError?: (error: PaymentError) => void;
}
```

---

## Best Practices

### 1. Security

- **Never hardcode credentials** in your code
- Use environment variables for all sensitive data
- Validate payment amounts before submission
- Use HTTPS for all communications

```tsx
// ✅ DO: Load from environment variables
const config = {
  clientId: process.env.NEXT_PUBLIC_BELYFTED_CLIENT_ID!,
  clientSecret: process.env.NEXT_PUBLIC_BELYFTED_CLIENT_SECRET!,
  environment: process.env.NODE_ENV === "production" ? "production" : "sandbox"
};
```

### 2. Error Handling

Always implement comprehensive error handling:

```tsx
try {
  await initiatePayment(request);
} catch (error) {
  if (error.code === "INSUFFICIENT_FUNDS") {
    // Show balance error
  } else if (error.code === "AUTH_FAILED") {
    // Re-authenticate
  } else {
    // Generic error handling
  }
}
```

### 3. Status Polling

Poll for payment status to ensure timely updates:

```tsx
useEffect(() => {
  const interval = setInterval(async () => {
    const status = await checkStatus();
    if (status === "completed" || status === "failed") {
      clearInterval(interval);
    }
  }, 2000);

  return () => clearInterval(interval);
}, []);
```

### 4. User Experience

- Show loading indicators during payment processing
- Provide clear feedback for each step
- Never close the window during payment
- Display error messages clearly

---

## Common Error Codes

| Code               | Description              | Recommended Action                |
| ------------------ | ------------------------ | --------------------------------- |
| AUTH_FAILED        | Authentication failed    | Prompt user to retry login        |
| INSUFFICIENT_FUNDS | Not enough balance       | Show balance, suggest alternative |
| PAYMENT_DECLINED   | Bank declined payment    | Ask user to contact their bank    |
| NETWORK_ERROR      | Network connection issue | Retry the request                 |
| TIMEOUT            | Request timed out        | Retry the payment                 |
| CANCELLED          | User cancelled payment   | Return to payment selection       |

---

## Support

For additional help:

- **Technical Documentation**: https://docs.belyfted.com
- **API Reference**: https://api.belyfted.com/docs
- **Support Email**: support@belyfted.com

---

## License

MIT License - see LICENSE file for details
