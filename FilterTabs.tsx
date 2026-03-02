import React from 'react';
import PrimaryButton from './PrimaryButton';

type FilterType = 'all' | 'active' | 'completed';

interface FilterTabsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const FilterTabs: React.FC<FilterTabsProps> = ({ currentFilter, onFilterChange }) => {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-xl)' }}>
      {filters.map((filter) => (
        <PrimaryButton
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          style={{
            background: currentFilter === filter.value ? 'var(--color-accent-cyan)' : 'rgba(255, 255, 255, 0.1)',
            color: currentFilter === filter.value ? 'white' : 'var(--color-text-light)',
            border: currentFilter === filter.value ? 'none' : '1px solid var(--color-border-light)',
            boxShadow: currentFilter === filter.value ? 'var(--shadow-md)' : 'none',
            fontWeight: currentFilter === filter.value ? 'var(--font-weight-bold)' : 'var(--font-weight-normal)',
          }}
        >
          {filter.label}
        </PrimaryButton>
      ))}
    </div>
  );
};

export default FilterTabs;