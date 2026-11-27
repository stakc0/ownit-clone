> ## Documentation Index
> Fetch the complete documentation index at: https://www.fundid.fun/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Orders, positions, and history

> Working orders, open positions, and the two history tables.

Four widgets, one lifecycle. An order that has not filled sits in **Orders**. When it fills it becomes a row in **Positions**. Close the position and it lands in **Trade History**. **Order History** keeps every order either filled or canceled.

### Orders

![FUNDID trading terminal with the Orders tab highlighted: a resting SOL limit order with its TP and SL legs and ETH TP and SL orders, with size, value, trigger, price, filled, reduce-only, time, and Cancel all.](https://mintcdn.com/ownit/aO3qGHRwPWoqlsvf/images/orders.webp?fit=max\&auto=format\&n=aO3qGHRwPWoqlsvf\&q=85\&s=35206a6ccdf806ab2ae1fa6d73be23a6)

The Orders widget shows: symbol, type, size and value, trigger, price, how much has been filled, reduce-only, attached TP/SL, and the time it was placed. You can cancel one order from its row, or all with **Cancel All**.

### Positions

![FUNDID trading terminal with the Positions tab highlighted: open BTC and ETH longs at 5x with size, value, entry, mark, unrealized and realized P\&L, margin, TP/SL, and Close.](https://mintcdn.com/ownit/aO3qGHRwPWoqlsvf/images/positions.webp?fit=max\&auto=format\&n=aO3qGHRwPWoqlsvf\&q=85\&s=16906b87e7867cc811cfb5e4facf3dbd)

The Positions widget shows: symbol, size and value, entry and mark price, unrealized P\&L before closing fees, margin held, funding since the position opened, and attached TP/SL. Note that unrealized P\&L counts toward your equity, and so toward both loss limits.

Close one from its row, or several at once with **Close All**, **Close Longs**, or **Close Shorts**. Batch closes are market orders and pay the taker fee; use the row controls when one position needs its own price.

### Order history

![FUNDID trading terminal with Order History highlighted: previous orders with time, market, type, size, filled, value, price, reduce-only, and status.](https://mintcdn.com/ownit/aO3qGHRwPWoqlsvf/images/order-history.webp?fit=max\&auto=format\&n=aO3qGHRwPWoqlsvf\&q=85\&s=e15fa47a67f034b5bc9adeba9ce39dbe)

Your order history shows every order you submitted and its final status: filled, canceled, or rejected. Use it to check what happened to an order that never became a position.

### Trade history

![FUNDID trading terminal with Trade History highlighted: fills with time, market, direction, price, size, trade value, fee, and net P\&L.](https://mintcdn.com/ownit/aO3qGHRwPWoqlsvf/images/trade-history.webp?fit=max\&auto=format\&n=aO3qGHRwPWoqlsvf\&q=85\&s=a6162b2a7cbd6296bee585463100ffd0)

Your trade history shows every position you closed, as one trade rather than the orders behind it: entry, exit, fees, and net P\&L. Each closed trade has a **View on Explorer** link; see [Verification](https://www.fundid.fun/docs/platform/verification.md).

Both history tables filter by symbol.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.