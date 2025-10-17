import React from "react";
import { Button } from "../../../../components/ui/button";
import { Wallet } from "../../../../types/api";

interface BalanceSectionProps {
  wallet: Wallet | null;
  loading: boolean;
}

export const BalanceSection = ({ wallet, loading }: BalanceSectionProps): JSX.Element => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <section className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 lg:gap-16 py-4">
      <div className="flex flex-col items-start gap-2">
        <div className="font-degular-paragraph-XX-small font-[number:var(--degular-paragraph-XX-small-font-weight)] text-[#56616b] text-[length:var(--degular-paragraph-XX-small-font-size)] tracking-[var(--degular-paragraph-XX-small-letter-spacing)] leading-[var(--degular-paragraph-XX-small-line-height)] [font-style:var(--degular-paragraph-XX-small-font-style)]">
          Available Balance
        </div>

        <div className="text-2xl sm:text-[length:var(--degular-headers-small-font-size)] tracking-[var(--degular-headers-small-letter-spacing)] leading-[var(--degular-headers-small-line-height)] font-degular-headers-small font-[number:var(--degular-headers-small-font-weight)] text-[#131316] [font-style:var(--degular-headers-small-font-style)]">
          {loading ? 'Loading...' : wallet ? formatCurrency(wallet.balance) : 'USD 0.00'}
        </div>
      </div>

      <div className="flex flex-col w-full sm:w-[167px] items-center justify-center">
        <Button className="w-full bg-[#131316] hover:bg-[#131316]/90 rounded-[100px] px-7 py-3.5 h-auto">
          <span className="font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-trashed-colorswhite100 text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)]">
            Withdraw
          </span>
        </Button>
      </div>
    </section>
  );
};
