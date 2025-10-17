import { Transaction } from '../types/api';
import { FilterState } from '../components/FilterModal';

export const filterTransactions = (
  transactions: Transaction[],
  filters: FilterState
): Transaction[] => {
  let filtered = [...transactions];

  if (filters.dateFilter || filters.startDate || filters.endDate) {
    const now = new Date();
    let startDate: Date | null = null;
    let endDate: Date | null = null;

    switch (filters.dateFilter) {
      case 'today':
        startDate = new Date(now.setHours(0, 0, 0, 0));
        endDate = new Date(now.setHours(23, 59, 59, 999));
        break;
      case 'last7days':
        endDate = new Date();
        startDate = new Date();
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'thismonth':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        break;
      case 'last3months':
        endDate = new Date();
        startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 3);
        break;
      case 'custom':
        if (filters.startDate) {
          startDate = new Date(filters.startDate);
        }
        if (filters.endDate) {
          endDate = new Date(filters.endDate);
          endDate.setHours(23, 59, 59, 999);
        }
        break;
    }

    if (startDate || endDate) {
      filtered = filtered.filter((transaction) => {
        const transactionDate = new Date(transaction.date);
        if (startDate && transactionDate < startDate) return false;
        if (endDate && transactionDate > endDate) return false;
        return true;
      });
    }
  }

  if (filters.transactionType.length > 0) {
    filtered = filtered.filter((transaction) => {
      const typeMap: Record<string, string[]> = {
        'store': ['deposit'],
        'tipped': ['deposit'],
        'withdrawal': ['withdrawal'],
        'chargeback': ['withdrawal'],
        'cashback': ['deposit'],
        'referral': ['deposit'],
      };

      return filters.transactionType.some(filterType => {
        const mappedTypes = typeMap[filterType] || [];
        return mappedTypes.includes(transaction.type);
      });
    });
  }

  if (filters.transactionStatus.length > 0) {
    filtered = filtered.filter((transaction) =>
      filters.transactionStatus.includes(transaction.status.toLowerCase())
    );
  }

  return filtered;
};
