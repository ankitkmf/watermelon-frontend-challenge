import { OrderStatus } from '../../../types/order';
import styles from './FiltersBar.module.css';

interface FiltersBarProps {
  searchQuery: string;
  statusFilter: OrderStatus | 'All';
  onSearchChange: (query: string) => void;
  onStatusFilterChange: (status: OrderStatus | 'All') => void;
}

export function FiltersBar({
  searchQuery,
  statusFilter,
  onSearchChange,
  onStatusFilterChange,
}: FiltersBarProps) {
  return (
    <div className={styles.filtersBar}>
      <div className={styles.searchContainer}>
        <label htmlFor="search" className={styles.label}>
          Search
        </label>
        <input
          id="search"
          type="text"
          placeholder="Search by order ID or customer name..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <div className={styles.filterContainer}>
        <label htmlFor="status" className={styles.label}>
          Status
        </label>
        <select
          id="status"
          value={statusFilter}
          onChange={(e) =>
            onStatusFilterChange(e.target.value as OrderStatus | 'All')
          }
          className={styles.select}
        >
          <option value="All">All</option>
          <option value={OrderStatus.Pending}>Pending</option>
          <option value={OrderStatus.Active}>Active</option>
          <option value={OrderStatus.OutForDelivery}>Out For Delivery</option>
          <option value={OrderStatus.Delivered}>Delivered</option>
          <option value={OrderStatus.Canceled}>Canceled</option>
        </select>
      </div>
    </div>
  );
}

