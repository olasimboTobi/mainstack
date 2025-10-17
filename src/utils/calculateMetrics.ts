import { Transaction, Wallet } from '../types/api';

export const calculateWalletMetrics = (transactions: Transaction[]): Wallet => {
  let totalRevenue = 0;
  let totalPayout = 0;
  let pendingPayout = 0;
  let availableBalance = 0;
  let ledgerBalance = 0;

  transactions.forEach((transaction) => {
    const amount = transaction.amount;

    if (transaction.type === 'deposit') {
      totalRevenue += amount;

      if (transaction.status === 'successful') {
        availableBalance += amount;
        ledgerBalance += amount;
      } else if (transaction.status === 'pending') {
        pendingPayout += amount;
        ledgerBalance += amount;
      }
    } else if (transaction.type === 'withdrawal') {
      totalPayout += amount;

      if (transaction.status === 'successful') {
        availableBalance -= amount;
        ledgerBalance -= amount;
      } else if (transaction.status === 'pending') {
        ledgerBalance -= amount;
      }
    }
  });

  return {
    balance: availableBalance,
    total_payout: totalPayout,
    total_revenue: totalRevenue,
    pending_payout: pendingPayout,
    ledger_balance: ledgerBalance,
  };
};
