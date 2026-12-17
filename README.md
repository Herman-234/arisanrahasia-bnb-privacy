# ArisanRahasia — Private Payroll & Remittance for BNB Chain

**BNB Chain Privacy Hackathon** · Tracks: Privacy Pools / Hinkal · Submission deadline 16 Jan 2027 06:59 WIB (15 Jan 2027 23:59 UTC)

**Live demo:** https://herman-234.github.io/arisanrahasia-bnb-privacy/

## The problem
Indonesian migrant workers and small employers who pay wages or send remittances on-chain expose the exact salary amount to everyone, forever. A public salary history is a safety and bargaining-power risk.

## The solution
ArisanRahasia encrypts the amount **client-side** (WebCrypto AES-GCM-256) before anything leaves the browser:

1. **Encrypt & commit** — amount + memo are encrypted; a salted SHA-256 commitment hash is the only thing meant for the public chain.
2. **Reveal selectively** — only the recipient, or an auditor the sender chooses, holds the reveal key and can open the amount. The commitment is re-verified on reveal, so a tampered payload is detected.
3. **Prove a threshold** — prove "salary ≥ X" to a bank or landlord without revealing the exact pay.

No server ever sees the amount or the key. This repository is a working static demo of that flow.

## Run it
Open `index.html` in any modern browser, or use the live demo above. No build step, no dependencies.

## Roadmap to production
- Wire the commitment + encrypted payload into the Privacy Pools / Hinkal SDK on BNB Chain testnet so commitments and threshold proofs verify on-chain.
- Recipient public-key wrapping of the reveal key (no manual key sharing).
- Payroll batch mode: one commitment per employee, one auditor key per company.

## Honest status
Working client-side prototype (encrypt → commit → reveal → threshold claim), built 17 Dec 2026. On-chain SDK integration is the next step before final submission; nothing here custodies funds.
