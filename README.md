# ArisanRahasia — Private Payroll & Remittance with Selective Disclosure

> Your salary should not be public forever.

ArisanRahasia encrypts payroll and remittance amounts **in the sender's browser**.
The public chain only ever sees a **commitment hash**. Only the recipient — or an
auditor the sender chooses — can reveal the amount with a key. A worker can also
prove *"my salary is at least X"* to a bank **without revealing the exact number**.

Built for the **BNB Chain Privacy Hackathon** (Hinkal track: private transaction
flows — payroll, treasury, selective disclosure; Privacy Pools track: private
payments and remittances).

- Demo: https://herman-234.github.io/arisanrahasia-bnb-privacy/
- Code: https://github.com/Herman-234/arisanrahasia-bnb-privacy

## What stays private, who can see, how rules are verified
| Question | Answer |
|---|---|
| What is private? | The amount. AES-GCM-256 encryption happens client-side; plaintext never leaves the browser. |
| What is public? | A SHA-256 commitment hash — safe to post on-chain or anywhere. |
| Who can reveal? | Only the holder of the reveal key (recipient or chosen auditor). |
| How is tampering caught? | Reveal re-verifies the commitment; a modified payload fails verification. |
| Threshold proof | "Salary ≥ X" is proven without exposing the exact figure. |

## Architecture
```
Sender browser ──encrypt(AES-GCM)──▶ payload + commitment hash ──▶ public (BNB Chain)
Recipient/auditor ──payload + reveal key──▶ verify commitment ──▶ amount
```
- Client-side only demo: no server, no custody, no account.
- Integration adapter for the official Hinkal SDK (`@hinkal/common`,
  `prepareEthersHinkal`) is prepared in `hinkal-adapter.js`, mapping:
  salary-in = Public→Private, payout = Private→Private, audit = selective disclosure.

## Honest limitations (verified 17 Dec 2026)
- Hinkal docs list BNB Chain (chainId 56, mainnet) as Live; no BNB testnet is
  listed as live. This project runs free/testnet-only, so the SDK transaction
  path is prepared but **not activated on mainnet** and no contract addresses
  are invented.
- Privacy Pools v2 SDK is not yet public (early access; Sepolia quickstart),
  and no official BNB-testnet Privacy Pools deployment was verified.
- The commitment scheme here is a transparent, auditable demo construction —
  not a substitute for the audited ZK systems above.

## Why Indonesia, why arisan
Arisan is Indonesia's rotating savings circle: community money that must be
transparent to the group, yet nobody's exact income should be public forever.
Migrant-worker remittances have the same shape. ArisanRahasia is that social
contract, enforced by cryptography instead of trust alone.

## Roadmap
1. Activate Hinkal SDK path the moment an official BNB testnet (or a funded
   mainnet decision) exists.
2. On-chain commitment registry contract on BNB testnet.
3. Recipient mobile view + auditor dashboard.
