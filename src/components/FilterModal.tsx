import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';

export interface FilterState {
  dateFilter: 'today' | 'last7days' | 'thismonth' | 'last3months' | 'custom' | null;
  startDate: string;
  endDate: string;
  transactionType: string[];
  transactionStatus: string[];
}

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
  currentFilters: FilterState;
}

const transactionTypeOptions = [
  { value: 'store', label: 'Store Transactions' },
  { value: 'tipped', label: 'Get Tipped' },
  { value: 'withdrawal', label: 'Withdrawals' },
  { value: 'chargeback', label: 'Chargebacks' },
  { value: 'cashback', label: 'Cashbacks' },
  { value: 'referral', label: 'Refer & Earn' },
];

const transactionStatusOptions = [
  { value: 'successful', label: 'Successful' },
  { value: 'pending', label: 'Pending' },
  { value: 'failed', label: 'Failed' },
];

const allTransactionTypes = transactionTypeOptions.map(opt => opt.value);
const allTransactionStatuses = transactionStatusOptions.map(opt => opt.value);

export const FilterModal: React.FC<FilterModalProps> = ({
  isOpen,
  onClose,
  onApply,
  currentFilters,
}) => {
  const [filters, setFilters] = useState<FilterState>(currentFilters);
  const [isTransactionTypeOpen, setIsTransactionTypeOpen] = useState(false);
  const [isTransactionStatusOpen, setIsTransactionStatusOpen] = useState(false);

  useEffect(() => {
    const needsInitialization =
      filters.dateFilter === null &&
      !filters.startDate &&
      !filters.endDate &&
      filters.transactionType.length === 0 &&
      filters.transactionStatus.length === 0;

    if (needsInitialization) {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 7);

      setFilters({
        ...filters,
        dateFilter: 'last7days',
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
        transactionType: allTransactionTypes,
        transactionStatus: allTransactionStatuses,
      });
    }
  }, []);

  if (!isOpen) return null;

  const handleDateFilterClick = (
    filter: 'today' | 'last7days' | 'thismonth' | 'last3months'
  ) => {
    const endDate = new Date();
    let startDate = new Date();

    switch (filter) {
      case 'today':
        startDate = new Date();
        break;
      case 'last7days':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'thismonth':
        startDate = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
        break;
      case 'last3months':
        startDate.setMonth(startDate.getMonth() - 3);
        break;
    }

    setFilters({
      ...filters,
      dateFilter: filter,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    });
  };

  const handleClear = () => {
    const clearedFilters: FilterState = {
      dateFilter: null,
      startDate: '',
      endDate: '',
      transactionType: [],
      transactionStatus: [],
    };
    setFilters(clearedFilters);
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleTransactionTypeToggle = (value: string) => {
    const currentTypes = filters.transactionType;
    const newTypes = currentTypes.includes(value)
      ? currentTypes.filter(type => type !== value)
      : [...currentTypes, value];
    setFilters({ ...filters, transactionType: newTypes });
  };

  const getTransactionTypeLabel = () => {
    if (filters.transactionType.length === 0) return '';
    if (filters.transactionType.length === allTransactionTypes.length) {
      return transactionTypeOptions.map(opt => opt.label).join(', ');
    }
    return transactionTypeOptions
      .filter(opt => filters.transactionType.includes(opt.value))
      .map(opt => opt.label)
      .join(', ');
  };

  const getTransactionStatusLabel = () => {
    if (filters.transactionStatus.length === 0) return '';
    if (filters.transactionStatus.length === allTransactionStatuses.length) {
      return transactionStatusOptions.map(opt => opt.label).join(', ');
    }
    return transactionStatusOptions
      .filter(opt => filters.transactionStatus.includes(opt.value))
      .map(opt => opt.label)
      .join(', ');
  };

  const handleTransactionStatusToggle = (value: string) => {
    const currentStatuses = filters.transactionStatus;
    const newStatuses = currentStatuses.includes(value)
      ? currentStatuses.filter(status => status !== value)
      : [...currentStatuses, value];
    setFilters({ ...filters, transactionStatus: newStatuses });
  };

  const hasActiveFilters = () => {
    const allTypesSelected = filters.transactionType.length === allTransactionTypes.length;
    return !allTypesSelected;
  };

  const formatDateDisplay = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center sm:items-start justify-center sm:justify-end p-4 sm:p-0">
      <div
        className="fixed inset-0 bg-black/20"
        onClick={onClose}
      />
      <div className="relative sm:mt-32 sm:mr-8 w-full max-w-[350px] sm:w-[350px] bg-white rounded-[20px] shadow-lg max-h-[90vh] sm:max-h-none overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#131316]">Filter</h2>
            <button
              onClick={onClose}
              className="text-[#56616b] hover:text-[#131316]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Button
                variant="ghost"
                onClick={() => handleDateFilterClick('today')}
                className={`h-auto px-3 sm:px-4 py-2 rounded-[100px] text-xs sm:text-sm ${
                  filters.dateFilter === 'today'
                    ? 'bg-[#131316] text-white hover:bg-[#131316] hover:text-white'
                    : 'bg-[#eff1f6] text-[#131316] hover:bg-[#e0e3e9]'
                }`}
              >
                Today
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleDateFilterClick('last7days')}
                className={`h-auto px-3 sm:px-4 py-2 rounded-[100px] text-xs sm:text-sm ${
                  filters.dateFilter === 'last7days'
                    ? 'bg-[#131316] text-white hover:bg-[#131316] hover:text-white'
                    : 'bg-[#eff1f6] text-[#131316] hover:bg-[#e0e3e9]'
                }`}
              >
                Last 7 days
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleDateFilterClick('thismonth')}
                className={`h-auto px-3 sm:px-4 py-2 rounded-[100px] text-xs sm:text-sm ${
                  filters.dateFilter === 'thismonth'
                    ? 'bg-[#131316] text-white hover:bg-[#131316] hover:text-white'
                    : 'bg-[#eff1f6] text-[#131316] hover:bg-[#e0e3e9]'
                }`}
              >
                This month
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleDateFilterClick('last3months')}
                className={`h-auto px-3 sm:px-4 py-2 rounded-[100px] text-xs sm:text-sm ${
                  filters.dateFilter === 'last3months'
                    ? 'bg-[#131316] text-white hover:bg-[#131316] hover:text-white'
                    : 'bg-[#eff1f6] text-[#131316] hover:bg-[#e0e3e9]'
                }`}
              >
                Last 3 months
              </Button>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#131316] mb-2">
                Date Range
              </label>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <div className="w-full px-4 py-3 bg-[#eff1f6] rounded-lg text-sm text-[#131316] flex items-center justify-between">
                    <span>{formatDateDisplay(filters.startDate) || 'Start date'}</span>
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                      <path d="M1 1.5L6 6.5L11 1.5" stroke="#56616b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div className="flex-1 relative">
                  <div className="w-full px-4 py-3 bg-[#eff1f6] rounded-lg text-sm text-[#131316] flex items-center justify-between">
                    <span>{formatDateDisplay(filters.endDate) || 'End date'}</span>
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                      <path d="M1 1.5L6 6.5L11 1.5" stroke="#56616b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-[#131316] mb-2">
                Transaction Type
              </label>
              <button
                type="button"
                onClick={() => setIsTransactionTypeOpen(!isTransactionTypeOpen)}
                className="w-full px-4 py-3 bg-[#eff1f6] rounded-lg text-sm text-[#131316] focus:outline-none focus:ring-2 focus:ring-[#131316] text-left flex items-center justify-between"
              >
                <span className="truncate">{getTransactionTypeLabel() || 'Select transaction types'}</span>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 ml-2">
                  <path d="M1 1.5L6 6.5L11 1.5" stroke="#56616b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {isTransactionTypeOpen && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-[#eff1f6] rounded-lg shadow-lg">
                  {transactionTypeOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center px-4 py-3 hover:bg-[#f9fafb] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.transactionType.includes(option.value)}
                        onChange={() => handleTransactionTypeToggle(option.value)}
                        className="w-4 h-4 text-[#131316] bg-white border-[#131316] rounded focus:ring-[#131316] focus:ring-2 cursor-pointer"
                        style={{
                          accentColor: '#131316',
                        }}
                      />
                      <span className="ml-3 text-sm text-[#131316]">{option.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-[#131316] mb-2">
                Transaction Status
              </label>
              <button
                type="button"
                onClick={() => setIsTransactionStatusOpen(!isTransactionStatusOpen)}
                className={`w-full px-4 py-3 bg-[#eff1f6] rounded-lg text-sm text-[#131316] focus:outline-none focus:ring-2 focus:ring-[#131316] text-left flex items-center justify-between ${
                  isTransactionStatusOpen ? 'border border-[#131316]' : ''
                }`}
              >
                <span className="truncate">{getTransactionStatusLabel() || 'Select transaction statuses'}</span>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 ml-2">
                  <path d="M1 1.5L6 6.5L11 1.5" stroke="#56616b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {isTransactionStatusOpen && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-[#eff1f6] rounded-lg shadow-lg">
                  {transactionStatusOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center px-4 py-3 hover:bg-[#f9fafb] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={filters.transactionStatus.includes(option.value)}
                        onChange={() => handleTransactionStatusToggle(option.value)}
                        className="w-4 h-4 text-[#131316] bg-white border-[#131316] rounded focus:ring-[#131316] focus:ring-2 cursor-pointer"
                        style={{
                          accentColor: '#131316',
                        }}
                      />
                      <span className="ml-3 text-sm text-[#131316]">{option.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <Button
              variant="ghost"
              onClick={handleClear}
              className="flex-1 h-auto px-6 py-3 bg-transparent hover:bg-[#eff1f6] text-[#131316] rounded-[100px] text-sm font-medium"
            >
              Clear
            </Button>
            <Button
              onClick={handleApply}
              disabled={!hasActiveFilters()}
              className={`flex-1 h-auto px-6 py-3 rounded-[100px] text-sm font-medium ${
                hasActiveFilters()
                  ? 'bg-[#131316] hover:bg-[#131316]/90 text-white'
                  : 'bg-[#eff1f6] text-[#999] cursor-not-allowed'
              }`}
            >
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};