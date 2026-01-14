# Publishing the Belyfted Pay SDK as an NPM Package

If you want to publish this SDK as an NPM package for others to use, follow these steps:

## 1. Create a Separate Package Structure

You may want to create a separate directory for the SDK package:

```bash
mkdir belyfted-pay-sdk
cd belyfted-pay-sdk
```

## 2. Create package.json for the SDK

```json
{
  "name": "@belyfted/pay-react-sdk",
  "version": "1.0.0",
  "description": "Belyfted Pay SDK for React and Vanilla JavaScript",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "files": ["dist", "README.md"],
  "scripts": {
    "build": "rollup -c",
    "prepublishOnly": "npm run build"
  },
  "keywords": [
    "belyfted",
    "payment",
    "open-banking",
    "react",
    "sdk",
    "wallet",
    "truelayer"
  ],
  "author": "Belyfted",
  "license": "MIT",
  "peerDependencies": {
    "react": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0",
    "react-dom": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0"
  },
  "devDependencies": {
    "@rollup/plugin-typescript": "^11.1.5",
    "@types/react": "^18.0.0",
    "rollup": "^4.9.0",
    "typescript": "^5.0.0"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/Belyfted-Infrastructure/belyftedpay-react-and-web-sdk"
  }
}
```

## 3. Create rollup.config.js

```javascript
import typescript from "@rollup/plugin-typescript";

export default [
  {
    input: "src/index.ts",
    output: [
      {
        file: "dist/index.js",
        format: "cjs",
        sourcemap: true
      },
      {
        file: "dist/index.esm.js",
        format: "esm",
        sourcemap: true
      }
    ],
    external: ["react", "react-dom"],
    plugins: [
      typescript({
        tsconfig: "./tsconfig.json",
        declaration: true,
        declarationDir: "dist"
      })
    ]
  }
];
```

## 4. Create tsconfig.json for the SDK

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM"],
    "jsx": "react",
    "declaration": true,
    "declarationMap": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "node"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

## 5. Copy SDK Files

Copy these files from your current project to the SDK package:

```
src/
  ├── index.ts                      (from lib/index.ts)
  ├── types.ts                      (from lib/types.ts)
  ├── BelyftedPayProvider.tsx       (from lib/BelyftedPayProvider.tsx)
  ├── BelyftedPay.ts                (from lib/BelyftedPay.ts)
  └── hooks/
      ├── useBelyftedAuth.ts
      ├── useWalletPayment.ts
      ├── useBankPayment.ts
      └── usePaymentStatus.ts
```

Update import paths in the copied files to use relative paths instead of `@/lib`.

## 6. Create README.md

Copy the content from `SDK_DOCUMENTATION.md` to the package's README.md.

## 7. Build the Package

```bash
npm install
npm run build
```

This will create:

- `dist/index.js` - CommonJS build
- `dist/index.esm.js` - ES Module build
- `dist/index.d.ts` - TypeScript definitions

## 8. Test the Package Locally

```bash
npm link
```

Then in your Next.js project:

```bash
npm link @belyfted/pay-react-sdk
```

## 9. Publish to NPM

```bash
# Login to NPM
npm login

# Publish the package
npm publish --access public
```

## 10. Use in Other Projects

After publishing, others can install it:

```bash
npm install @belyfted/pay-react-sdk
# or
yarn add @belyfted/pay-react-sdk
# or
pnpm add @belyfted/pay-react-sdk
```

And use it:

```tsx
import { BelyftedPayProvider, useWalletPayment } from "@belyfted/pay-react-sdk";
```

---

## Alternative: Keep SDK in Current Project

If you don't want to publish as a separate package, you can keep the SDK in your current project and use it via the `lib` directory:

```tsx
import { BelyftedPayProvider, useWalletPayment } from "@/lib";
```

This is perfectly fine for internal use and is how the SDK is currently structured in your project.

---

## Version Management

Follow semantic versioning (semver):

- **1.0.0** - Initial release
- **1.0.1** - Bug fixes
- **1.1.0** - New features (backward compatible)
- **2.0.0** - Breaking changes

Update version in package.json before each publish:

```bash
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.1 -> 1.1.0
npm version major  # 1.1.0 -> 2.0.0
npm publish
```

---

## GitHub Actions CI/CD (Optional)

Create `.github/workflows/publish.yml`:

```yaml
name: Publish Package

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"
          registry-url: "https://registry.npmjs.org"
      - run: npm ci
      - run: npm run build
      - run: npm publish --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

This will automatically publish to NPM when you create a GitHub release.

---

## Current Project Structure

Your current project is a Next.js application with the SDK built-in. This is ideal for:

- Internal use within your company
- Testing and development
- Direct integration without dependency management

The SDK files are in the `lib` directory and can be used directly in your Next.js app.

---

## Recommendation

For now, keep the SDK in your project and use it via `@/lib` imports. This gives you:

1. Easy development and testing
2. No publishing/versioning overhead
3. Direct access to modify SDK as needed
4. All code in one repository

If later you need to share the SDK with other teams or publish it publicly, you can extract it to a separate package following the steps above.
