> ## Documentation Index
> Fetch the complete documentation index at: https://www.fundid.fun/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# What “on-chain” means

On-chain means recorded on a public blockchain. The record is readable by anyone and cannot be edited after the fact, by FUNDID or by anybody else.

![Legacy prop firms beside FUNDID: on the left a padlocked maze box, captioned "The prop firm holds the keys and can rewrite the rules privately"; on the right FUNDID's on-chain record, captioned "FUNDID lets anyone verify the rules, trades, payouts and any changes."](https://mintcdn.com/ownit/aO3qGHRwPWoqlsvf/images/on-chain.webp?fit=max\&auto=format\&n=aO3qGHRwPWoqlsvf\&q=85\&s=bb507d39ab36191e8e74b623355fc616)

### The legacy prop firm setup

Most prop firms run on a server and a database only they can read. Your balance, your trades, your payout history: all of it is rows in a table the firm controls. That is normal, and it is not necessarily done in bad faith, but it does mean you cannot check any of it yourself. If a fill looks off, or a spread looks wide, or a payout is late, all you have is the firm's word for it.

### FUNDID's on-chain design

FUNDID writes the same records to Solana instead: the rules your account was created under, the trades, and every payout with its transaction hash. You do not have to take our word for any of it. The trust is written on-chain, and anyone can check it.

| | Legacy prop firm | FUNDID |
| - | - | - |
| Where the record lives | The firm's own database | Solana, in public |
| Who can read it | The firm | Anyone, without asking |
| Your account's rules | Held in the firm's system | Written on-chain when the account is created |
| Proof of a trade | A row in their dashboard | An on-chain record with an explorer link |
| Proof of a payout | A screenshot or an email, editable by whoever issues it | A transaction hash that cannot be edited or backdated |

### Why this matters

A dashboard shows orders, positions, P\&L, and history. The on-chain record lets those be checked: trading and account events, the account's history over time, evaluation events and breaches.

### Viewing activity on-chain

**View on Explorer** opens the record. An explorer is a public viewer for a blockchain; you do not need to know how it works to read the entry.

> [card] [Verification](https://www.fundid.fun/docs/platform/verification.md)
>
> Open the on-chain record for a trade, order, account event, or payout with View on Explorer.

### On-chain does not mean crypto trading

On-chain means the records FUNDID publishes on Solana, such as your account rules, your account's daily status, and your payouts. Anyone can look them up, and once a record is published, it can't be edited. It doesn't mean your trades are executed on a blockchain: trading on FUNDID runs in a simulated environment that mirrors Hyperliquid's live order book.

The interface shows what happened. The record proves it.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.