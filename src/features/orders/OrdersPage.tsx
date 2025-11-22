import { useState, useMemo } from 'react';
import type { Order, OrderFormData } from '../../types/order';
import { OrderStatus } from '../../types/order';
import { useOrders } from '../../state/ordersStore';
import { FiltersBar } from './components/FiltersBar';
import { OrdersTable } from './components/OrdersTable';
import { OrderForm } from './components/OrderForm';
import { OrderDetailsModal } from './components/OrderDetailsModal';
import styles from './OrdersPage.module.css';

export function OrdersPage() {
  const { orders, createOrder, updateOrder, deleteOrder } = useOrders();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'All'>('All');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(
    null
  );

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        searchQuery === '' ||
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  const handleCreate = (data: OrderFormData) => {
    createOrder(data);
    setShowCreateForm(false);
  };

  const handleUpdate = (data: OrderFormData) => {
    if (editingOrder) {
      updateOrder(editingOrder.id, data);
      setEditingOrder(null);
    }
  };

  const handleDelete = (id: string) => {
    deleteOrder(id);
    setShowDeleteConfirm(null);
  };

  const handleEditClick = (order: Order) => {
    setEditingOrder(order);
    setSelectedOrder(null);
  };

  const handleViewClick = (order: Order) => {
    setSelectedOrder(order);
    setEditingOrder(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Orders Management</h1>
          <button
            onClick={() => setShowCreateForm(true)}
            className={styles.createButton}
          >
            + Create New Order
          </button>
        </div>

        <FiltersBar
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          onSearchChange={setSearchQuery}
          onStatusFilterChange={setStatusFilter}
        />

        <OrdersTable
          orders={filteredOrders}
          onView={handleViewClick}
          onEdit={handleEditClick}
          onDelete={(id) => setShowDeleteConfirm(id)}
        />

        {showCreateForm && (
          <div className={styles.modalOverlay}>
            <div className={styles.formModal}>
              <div className={styles.formHeader}>
                <h2>Create New Order</h2>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className={styles.closeButton}
                >
                  ×
                </button>
              </div>
              <div className={styles.formContent}>
                <OrderForm
                  onSubmit={handleCreate}
                  onCancel={() => setShowCreateForm(false)}
                />
              </div>
            </div>
          </div>
        )}

        {editingOrder && (
          <div className={styles.modalOverlay}>
            <div className={styles.formModal}>
              <div className={styles.formHeader}>
                <h2>Edit Order</h2>
                <button
                  onClick={() => setEditingOrder(null)}
                  className={styles.closeButton}
                >
                  ×
                </button>
              </div>
              <div className={styles.formContent}>
                <OrderForm
                  order={editingOrder}
                  onSubmit={handleUpdate}
                  onCancel={() => setEditingOrder(null)}
                />
              </div>
            </div>
          </div>
        )}

        {selectedOrder && (
          <OrderDetailsModal
            order={selectedOrder}
            onClose={() => setSelectedOrder(null)}
            onEdit={() => handleEditClick(selectedOrder)}
          />
        )}

        {showDeleteConfirm && (
          <div className={styles.modalOverlay}>
            <div className={styles.confirmModal}>
              <h3>Confirm Delete</h3>
              <p>Are you sure you want to delete order ID {showDeleteConfirm}?</p>
              <p className={styles.warningText}>
                This action cannot be undone.
              </p>
              <div className={styles.confirmActions}>
                <button
                  onClick={() => handleDelete(showDeleteConfirm)}
                  className={styles.deleteConfirmButton}
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className={styles.cancelButton}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

