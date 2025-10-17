import React, { useEffect, useState } from "react";
// import { ActionItemsSection } from "./sections/ActionItemsSection";
import { BalanceSection } from "./sections/BalanceSection";
import { ChartSection } from "./sections/ChartSection";
import { NavigationBarSection } from "./sections/NavigationBarSection";
import { SummarySection } from "./sections/SummarySection";
import { TransactionListSection } from "./sections/TransactionListSection";
import { FilterModal, FilterState } from "../../components/FilterModal";
import { apiService } from "../../services/api";
import { User, Wallet, Transaction } from "../../types/api";
import { filterTransactions } from "../../utils/filterTransactions";
import { calculateWalletMetrics } from "../../utils/calculateMetrics";

const navigationItems = [
  {
    src: "/product-icons-2.svg",
    alt: "Product icons",
  },
  {
    src: "/product-icons.svg",
    alt: "Product icons",
  },
  {
    src: "/product-icons-1.svg",
    alt: "Product icons",
  },
  {
    src: "/product-icons-3.svg",
    alt: "Product icons",
  },
];

export const Balance = (): JSX.Element => {
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [calculatedMetrics, setCalculatedMetrics] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    dateFilter: null,
    startDate: '',
    endDate: '',
    transactionType: [],
    transactionStatus: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [userData, walletData, transactionsData] = await Promise.all([
          apiService.getUser(),
          apiService.getWallet(),
          apiService.getTransactions(),
        ]);

        setUser(userData);
        setWallet(walletData);
        setAllTransactions(transactionsData);
        setFilteredTransactions(transactionsData);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleApplyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
    const filtered = filterTransactions(allTransactions, newFilters);
    setFilteredTransactions(filtered);
    const metrics = calculateWalletMetrics(filtered);
    setCalculatedMetrics(metrics);
  };

  const handleClearFilter = () => {
    const clearedFilters: FilterState = {
      dateFilter: null,
      startDate: '',
      endDate: '',
      transactionType: [],
      transactionStatus: [],
    };
    setFilters(clearedFilters);
    setFilteredTransactions(allTransactions);
    const metrics = calculateWalletMetrics(allTransactions);
    setCalculatedMetrics(metrics);
  };

  useEffect(() => {
    if (filteredTransactions.length > 0) {
      const metrics = calculateWalletMetrics(filteredTransactions);
      setCalculatedMetrics(metrics);
    }
  }, [filteredTransactions]);
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-trashed-colorswhite80">
        <div className="text-center">
          <h2 className="text-xl font-bold text-red-600 mb-2">Error Loading Data</h2>
          <p className="text-[#56616b]">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen bg-trashed-colorswhite80 overflow-hidden">
      <NavigationBarSection user={user} />

      <div className="flex flex-col w-full px-2 md:px-4 lg:px-6">
        <div className="flex flex-col lg:flex-row w-full gap-6 lg:gap-0">
          <div className="flex-1 flex flex-col">
            <BalanceSection wallet={calculatedMetrics || wallet} loading={loading} />

            <div className="w-full">
              <ChartSection
                wallet={calculatedMetrics || wallet}
                loading={loading}
                transactions={filteredTransactions}
                dateRange={{
                  startDate: filters.startDate,
                  endDate: filters.endDate,
                }}
              />
            </div>

            {/* <ActionItemsSection /> */}
          </div>

        </div>

        <TransactionListSection
          transactions={filteredTransactions}
          loading={loading}
          onFilterClick={() => setIsFilterOpen(true)}
        />

        <SummarySection
          transactions={filteredTransactions}
          loading={loading}
          onClearFilter={handleClearFilter}
        />
      </div>

      <nav className="hidden lg:block fixed top-[310px] left-4 bg-white rounded-[100px] shadow-app-bar p-1">
        <div className="flex flex-col gap-2">
          {navigationItems.map((item, index) => (
            <button
              key={index}
              className="inline-flex items-center justify-center p-2 rounded-[100px] hover:bg-trashed-colorsgray0 transition-colors"
            >
              <img className="w-6 h-6" alt={item.alt} src={item.src} />
            </button>
          ))}
        </div>
      </nav>

      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
        currentFilters={filters}
      />
    </div>
  );
};
