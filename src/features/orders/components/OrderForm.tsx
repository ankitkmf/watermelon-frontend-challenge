import { useState, useEffect } from 'react';
import type { Order, OrderFormData } from '../../../types/order';
import { OrderStatus } from '../../../types/order';
import styles from './OrderForm.module.css';

interface OrderFormProps {
  order?: Order | null;
  onSubmit: (data: OrderFormData) => void;
  onCancel: () => void;
}

export function OrderForm({ order, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    customer: '',
    location: '',
    status: OrderStatus.Pending,
    total: 0,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormData, string>>>({});

  useEffect(() => {
    if (order) {
      setFormData({
        customer: order.customer,
        location: order.location,
        status: order.status,
        total: order.total,
      });
    }
  }, [order]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof OrderFormData, string>> = {};

    if (!formData.customer.trim()) {
      newErrors.customer = 'Customer name is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (formData.total <= 0 || isNaN(formData.total)) {
      newErrors.total = 'Total must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.formGroup}>
        <label htmlFor="customer" className={styles.label}>
          Customer Name <span className={styles.required}>*</span>
        </label>
        <input
          id="customer"
          type="text"
          value={formData.customer}
          onChange={(e) =>
            setFormData({ ...formData, customer: e.target.value })
          }
          className={styles.input}
        />
        {errors.customer && (
          <span className={styles.error}>{errors.customer}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="location" className={styles.label}>
          Location <span className={styles.required}>*</span>
        </label>
        <input
          id="location"
          type="text"
          value={formData.location}
          onChange={(e) =>
            setFormData({ ...formData, location: e.target.value })
          }
          className={styles.input}
        />
        {errors.location && (
          <span className={styles.error}>{errors.location}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="status" className={styles.label}>
          Status <span className={styles.required}>*</span>
        </label>
        <select
          id="status"
          value={formData.status}
          onChange={(e) =>
            setFormData({ ...formData, status: e.target.value as OrderStatus })
          }
          className={styles.select}
        >
          <option value={OrderStatus.Pending}>Pending</option>
          <option value={OrderStatus.Active}>Active</option>
          <option value={OrderStatus.OutForDelivery}>Out For Delivery</option>
          <option value={OrderStatus.Delivered}>Delivered</option>
          <option value={OrderStatus.Canceled}>Canceled</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="total" className={styles.label}>
          Total <span className={styles.required}>*</span>
        </label>
        <input
          id="total"
          type="number"
          step="1"
          min="0"
          value={formData.total}
          onChange={(e) =>
            setFormData({ ...formData, total: parseFloat(e.target.value) || 0 })
          }
          className={styles.input}
        />
        {errors.total && <span className={styles.error}>{errors.total}</span>}
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.submitButton}>
          {order ? 'Update Order' : 'Create Order'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className={styles.cancelButton}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

