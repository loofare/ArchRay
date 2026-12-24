# Privacy Policy

- **Canonical URL**: https://archray.dev/legal/privacy/
- **Summary**: How ArchRay protects your privacy: zero source code upload, manifest-only SBOM metadata, Stripe billing data handling and deletion rights.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Last updated: 2026-12-24 · Contact: pro@archray.dev

## 1. Zero Source Code Upload

ArchRay local scans run 100% on your machine. Our cloud hub (mcp.archray.dev) strictly rejects payloads containing source code, local file paths, .env variables, or secrets.

## 2. Data Collected for Paid Subscriptions

When you subscribe via Stripe, we store only your billing email, Stripe customer/subscription IDs, plan tier, SHA-256 hash of your API key (we never store plaintext keys), and the sanitized package manifests (ecosystem, package name, version, and optional exposure metadata) you explicitly register for guard patrol.

## 3. Payment & Email Processors

Payments and card details are handled exclusively by Stripe; ArchRay never sees or stores card numbers. Transactional emails (API key delivery and vulnerability alerts) are sent from alerts@archray.dev via Cloudflare Email Sending (or Resend fallback).

## 4. Retention & Deletion

You can delete any guarded project at any time via the Guard API, or request full account and billing-record removal by emailing pro@archray.dev from your subscription email address.

Manage subscription & invoices: [Stripe Customer Portal](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00) · [Back to Pro plans](https://archray.dev/pro/)
