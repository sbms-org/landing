# ServiceBook marketing site — retired

> **Status: retired (2026-12-07).** This Vue marketing site is not part of the
> revision-2 SBMS delivery and must not be deployed as-is.

## Why

- The site still describes the earlier pharmacy/delivery product: medicine
  search, carts, stock, barcode scanning, home delivery and a Chapa payment
  gateway.
- Revision 2 is a services marketplace. Payments, settlement and payouts are
  explicitly out of scope; clients and providers settle directly.
- The six revision-2 deliverables are `api/`, `web/`, `admin/`, `mobile/`,
  `technical/` and `guide-docs/`. Marketing copy is not one of them.

## What changed before retirement

- The Terms page no longer claims that payments are processed through Chapa.
  It now states that ServiceBook does not process payments in this release.
- The Privacy Policy no longer refers to medical search data, licensed
  providers or delivery details.
- The English and Amharic payment strings describe direct settlement.
- `index.html` metadata no longer advertises healthcare or drug delivery.

## If it is revived

Rewrite the copy against the revision-2 report and the API contract, remove
all payment-gateway claims, and treat `web/` as the source of truth for client
flows. Do not deploy this repository until that rewrite is complete.
