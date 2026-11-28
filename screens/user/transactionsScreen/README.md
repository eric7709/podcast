# Transactions screen

The screen reads paginated ledger entries through `features/transactions/hooks.ts`. It maps backend `kind` and `status` values for display; amounts remain native asset units as returned by the API.
