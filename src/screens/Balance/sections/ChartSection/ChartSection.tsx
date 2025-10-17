import React from "react";
import { Wallet, Transaction } from "../../../../types/api";

interface ChartSectionProps {
  wallet: Wallet | null;
  loading: boolean;
  transactions: Transaction[];
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export const ChartSection = ({ wallet, loading, transactions, dateRange }: ChartSectionProps): JSX.Element => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatDateLabel = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDateRangeLabel = () => {
    if (!dateRange.startDate || !dateRange.endDate) {
      const dates = transactions.map(t => new Date(t.date).getTime());
      if (dates.length === 0) return 'No data';

      const minDate = new Date(Math.min(...dates));
      const maxDate = new Date(Math.max(...dates));

      return `${formatDateLabel(minDate.toISOString())} - ${formatDateLabel(maxDate.toISOString())}`;
    }

    return `${formatDateLabel(dateRange.startDate)} - ${formatDateLabel(dateRange.endDate)}`;
  };

  const metricsData = [
    {
      label: "Ledger Balance",
      value: loading ? "Loading..." : wallet ? formatCurrency(wallet.ledger_balance) : "USD 0.00",
      icon: "/info-2.svg",
    },
    {
      label: "Total Payout",
      value: loading ? "Loading..." : wallet ? formatCurrency(wallet.total_payout) : "USD 0.00",
      icon: "/info-1.svg",
    },
    {
      label: "Total Revenue",
      value: loading ? "Loading..." : wallet ? formatCurrency(wallet.total_revenue) : "USD 0.00",
      icon: "/info.svg",
    },
    {
      label: "Pending Payout",
      value: loading ? "Loading..." : wallet ? formatCurrency(wallet.pending_payout) : "USD 0.00",
      icon: "/info-3.svg",
    },
  ];

  const chartHeight = 120;
  const chartWidth = 350;
  const maxValue = wallet ? Math.max(wallet.total_revenue, 1000) : 1000;

  const generateChartPath = () => {
    if (transactions.length === 0) {
      return `M 0 ${chartHeight} L ${chartWidth} ${chartHeight}`;
    }

    const sortedTransactions = [...transactions].sort((a, b) =>
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    let cumulativeValue = 0;
    const points = sortedTransactions.map((transaction, index) => {
      if (transaction.type === 'deposit' && transaction.status === 'successful') {
        cumulativeValue += transaction.amount;
      }

      const x = (index / Math.max(sortedTransactions.length - 1, 1)) * chartWidth;
      const y = chartHeight - (cumulativeValue / maxValue) * chartHeight;

      return `${x} ${y}`;
    });

    return `M 0 ${chartHeight} L ${points.join(' L ')}`;
  };

  return (
    <section className="flex gap-6 w-full h-full">
      <div className="flex flex-col w-4/5 items-start justify-between h-full pt-20">
        <div className="relative w-full h-[120px] bg-white border-b border-b-[#eff1f6] p-4">
          <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
            <path
              d={generateChartPath()}
              fill="none"
              stroke="#F4B223"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <div className="flex items-center justify-between w-full">
          <div className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)]">
            {getDateRangeLabel().split(' - ')[0]}
          </div>
          <div className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)]">
            {getDateRangeLabel().split(' - ')[1]}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-1 w-1/5 h-full">
        {metricsData.map((metric, index) => (
          <div
            key={index}
            className="flex flex-col items-start gap-2"
          >
            <div className="flex items-center gap-2 w-full">
              <div className="flex items-center flex-1 font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)]">
                {metric.label}
              </div>
              <img className="w-5 h-5" alt="Info" src={metric.icon} />
            </div>
            <div className="text-[length:var(--degular-headers-XX-small-font-size)] tracking-[var(--degular-headers-XX-small-letter-spacing)] leading-[var(--degular-headers-XX-small-line-height)] font-degular-headers-XX-small font-[number:var(--degular-headers-XX-small-font-weight)] text-[#131316] [font-style:var(--degular-headers-XX-small-font-style)]">
              {metric.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
