import type { Order } from '../../../types/order';
import styles from './OrderDetailsModal.module.css';

interface OrderDetailsModalProps {
  order: Order;
  onClose: () => void;
  onEdit: () => void;
}

export function OrderDetailsModal({
  order,
  onClose,
  onEdit,
}: OrderDetailsModalProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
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

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Order Details</h2>
          <button onClick={onClose} className={styles.closeButton}>
            ×
          </button>
        </div>
        <div className={styles.content}>
          <div className={styles.detailRow}>
            <span className={styles.label}>Order ID:</span>
            <span className={styles.value}>{order.id}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Customer:</span>
            <span className={styles.value}>{order.customer}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Location:</span>
            <span className={styles.value}>{order.location}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Status:</span>
            <span
              className={`${styles.value} ${styles[`status-${order.status.replace(/\s+/g, '')}`]}`}
            >
              {order.status}
            </span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Total:</span>
            <span className={`${styles.value} ${styles.total}`}>
              {formatCurrency(order.total)}
            </span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Created At:</span>
            <span className={styles.value}>{formatDate(order.createdAt)}</span>
          </div>
        </div>
        <div className={styles.footer}>
          <button onClick={onEdit} className={styles.editButton}>
            Edit Order
          </button>
          <button onClick={onClose} className={styles.closeModalButton}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

