# Deposit screen

`DepositFundScreen.tsx` loads supported assets, creates a draft with `{ asset, amountUSD }` when the user requests deposit instructions, and displays the exact address, amount, and network returned by the backend. It checks that the created deposit matches the selected asset before showing the address. After the user confirms the transfer, it submits the draft ID for review and shows the pending status. The API does not provide deposit-specific phrase challenge fields, so this flow does not add a local phrase check.
