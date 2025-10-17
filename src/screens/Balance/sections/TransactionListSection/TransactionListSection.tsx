import { ChevronDownIcon, DownloadIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Transaction } from "../../../../types/api";

interface DateRange {
  from: string | Date;
  to: string | Date;
}

interface TransactionListSectionProps {
  transactions: Transaction[];
  loading: boolean;
  onFilterClick: () => void;
  dateRange?: DateRange; // <-- new optional prop
}

export const TransactionListSection = ({ transactions, loading, onFilterClick, dateRange }: TransactionListSectionProps): JSX.Element => {
  const transactionCount = transactions.length;

  const formatDateRange = (range?: DateRange): string => {
    if (!range) return "last 7 days";

    const from = new Date(range.from);
    const to = new Date(range.to);
    if (isNaN(from.getTime()) || isNaN(to.getTime())) return "last 7 days";

    // normalize to midnight and compute inclusive days
    const oneDay = 1000 * 60 * 60 * 24;
    const fromMid = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
    const toMid = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
    const diffDays = Math.round((toMid - fromMid) / oneDay) + 1;

    return `last ${diffDays} day${diffDays !== 1 ? "s" : ""}`;
  };

  // memoize computed label so it updates when dateRange changes
  const formattedRange = React.useMemo(() => formatDateRange(dateRange), [dateRange]);

  return (
    <section className="flex flex-col sm:flex-row w-full items-start sm:items-center gap-4 sm:gap-6 pt-4 pb-6 px-0 border-b border-[#eff1f6]">
      <div className="flex flex-col items-start flex-1">
        <h2 className="font-degular-headers-3x-small font-[number:var(--degular-headers-3x-small-font-weight)] text-[#131316] text-[length:var(--degular-headers-3x-small-font-size)] tracking-[var(--degular-headers-3x-small-letter-spacing)] leading-[var(--degular-headers-3x-small-line-height)] [font-style:var(--degular-headers-3x-small-font-style)]">
          {loading ? 'Loading...' : `${transactionCount} Transaction${transactionCount !== 1 ? 's' : ''}`}
        </h2>

        <p className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)]">
          {`Your transactions for ${formattedRange}`}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-start sm:justify-end gap-3 w-full sm:w-auto">
        <Button
          variant="secondary"
          onClick={onFilterClick}
          className="inline-flex items-center justify-center gap-3 pl-[30px] pr-5 py-3 bg-[#eff1f6] rounded-[100px] hover:bg-[#e0e3e9] h-auto"
        >
          <span className="font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-[#131316] text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)]">
            Filter
          </span>
          <ChevronDownIcon className="w-5 h-5" />
        </Button>

        <Button
          variant="secondary"
          className="inline-flex items-center justify-center gap-3 pl-[30px] pr-5 py-3 bg-[#eff1f6] rounded-[100px] hover:bg-[#e0e3e9] h-auto"
        >
          <span className="font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-[#131316] text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)]">
            Export list
          </span>
          <DownloadIcon className="w-5 h-5" />
        </Button>
      </div>
    </section>
  );
};
