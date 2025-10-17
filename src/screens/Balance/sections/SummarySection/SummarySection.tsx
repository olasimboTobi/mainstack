import React from "react";
import { Transaction } from "../../../../types/api";
import { Button } from "../../../../components/ui/button";

interface SummarySectionProps {
  transactions: Transaction[];
  loading: boolean;
  onClearFilter?: () => void;
}

const iconMap: Record<string, string> = {
  'deposit-0': '/call-received-4.svg',
  'deposit-1': '/call-received.svg',
  'deposit-2': '/call-received-1.svg',
  'deposit-3': '/call-received-2.svg',
  'deposit-4': '/call-received-3.svg',
  'withdrawal-successful': '/call-made.svg',
  'withdrawal-pending': '/call-made-1.svg',
};

export const SummarySection = ({ transactions, loading, onClearFilter }: SummarySectionProps): JSX.Element => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  };

  const getTransactionIcon = (transaction: Transaction, index: number) => {
    if (transaction.type === 'withdrawal') {
      return iconMap[`withdrawal-${transaction.status}`] || iconMap['withdrawal-successful'];
    }
    return iconMap[`deposit-${index % 5}`] || iconMap['deposit-0'];
  };

  const getStatusColor = (status: string) => {
    if (status === 'successful') return 'text-trashed-colorsjade400';
    if (status === 'pending') return 'text-trashed-colorsyellow400';
    return 'text-[#56616b]';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full py-12">
        <p className="font-degular-paragraph-x-small text-[#56616b]">Loading transactions...</p>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center w-full py-12 sm:py-16 gap-4 px-4">
        <div className="w-12 h-12 bg-[#eff1f6] rounded-full flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12H15M12 9V15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#56616b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="flex flex-col items-center gap-2">
          <h3 className="font-degular-headers-3x-small font-[number:var(--degular-headers-3x-small-font-weight)] text-[#131316] text-[length:var(--degular-headers-3x-small-font-size)] tracking-[var(--degular-headers-3x-small-letter-spacing)] leading-[var(--degular-headers-3x-small-line-height)] [font-style:var(--degular-headers-3x-small-font-style)] text-center">
            No matching transaction found for the selected filter
          </h3>
          <p className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)] text-center max-w-md">
            Change your filters to see more results, or add a new product.
          </p>
        </div>

        {onClearFilter && (
          <Button
            onClick={onClearFilter}
            variant="secondary"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#eff1f6] rounded-[100px] hover:bg-[#e0e3e9] h-auto mt-2"
          >
            <span className="font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-[#131316] text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)]">
              Clear Filter
            </span>
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full pb-6">
      {transactions.map((transaction, index) => {
        const isWithdrawal = transaction.type === 'withdrawal';
        const bgColor = isWithdrawal ? 'bg-trashed-colorsred100' : 'bg-trashed-colorsjade100';
        const title = isWithdrawal
          ? 'Cash withdrawal'
          : transaction.metadata?.product_name || transaction.metadata?.type || 'Payment received';
        const subtitle = isWithdrawal
          ? transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)
          : transaction.metadata?.name || 'Unknown';
        const subtitleColor = isWithdrawal ? getStatusColor(transaction.status) : 'text-[#56616b]';

        return (
          <div
            key={transaction.payment_reference || `${transaction.type}-${index}`}
            className="flex items-center gap-3 sm:gap-4 w-full min-h-[49px]"
          >
            <div
              className={`relative flex items-center justify-center w-12 h-12 ${bgColor} rounded-3xl flex-shrink-0`}
            >
              <img
                className="w-5 h-5"
                alt={transaction.type}
                src={getTransactionIcon(transaction, index)}
              />
            </div>

            <div className="flex flex-col justify-between flex-1 h-full">
              <div className="font-degular-paragraph-x-small font-[number:var(--degular-paragraph-x-small-font-weight)] text-[#131316] text-[length:var(--degular-paragraph-x-small-font-size)] tracking-[var(--degular-paragraph-x-small-letter-spacing)] leading-[var(--degular-paragraph-x-small-line-height)] [font-style:var(--degular-paragraph-x-small-font-style)]">
                {title}
              </div>

              <div
                className={`font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)] ${subtitleColor}`}
              >
                {subtitle}
              </div>
            </div>

            <div className="flex flex-col items-end justify-between gap-1 h-full">
              <div className="[font-family:'Degular-Bold',Helvetica] font-bold text-[#131316] text-sm sm:text-base text-right tracking-[-0.40px] leading-6">
                {formatCurrency(transaction.amount)}
              </div>

              <div className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] text-right tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)]">
                {formatDate(transaction.date)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
