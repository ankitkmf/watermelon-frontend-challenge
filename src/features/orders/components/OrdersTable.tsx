import type { Order } from '../../../types/order';
import styles from './OrdersTable.module.css';

interface OrdersTableProps {
  orders: Order[];
  onView: (order: Order) => void;
  onEdit: (order: Order) => void;
  onDelete: (id: string) => void;
}

export function OrdersTable({
  orders,
  onView,
  onEdit,
  onDelete,
}: OrdersTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'AED',
    }).format(amount);
  };

  if (orders.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No orders found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Location</th>
            <th>Status</th>
            <th>Total</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td className={styles.location}>{order.location}</td>
              <td>
                <span className={styles[`status-${order.status.replace(/\s+/g, '')}`]}>
                  {order.status}
                </span>
              </td>
              <td className={styles.total}>{formatCurrency(order.total)}</td>
              <td>{formatDate(order.createdAt)}</td>
              <td>
                <div className={styles.actions}>
                  <button
                    onClick={() => onView(order)}
                    className={styles.button}
                    title="View details"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onEdit(order)}
                    className={styles.button}
                    title="Edit order"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(order.id)}
                    className={`${styles.button} ${styles.deleteButton}`}
                    title="Delete order"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

