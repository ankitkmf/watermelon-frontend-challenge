import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { Order, OrderFormData } from '../types/order';
import { initialOrders } from '../data/orders';

interface OrdersState {
  orders: Order[];
}

type OrdersAction =
  | { type: 'CREATE'; payload: Order }
  | { type: 'UPDATE'; payload: { id: string; data: OrderFormData } }
  | { type: 'DELETE'; payload: string };

const initialState: OrdersState = {
  orders: initialOrders,
};

function ordersReducer(state: OrdersState, action: OrdersAction): OrdersState {
  switch (action.type) {
    case 'CREATE':
      return {
        ...state,
        orders: [...state.orders, action.payload],
      };
    case 'UPDATE':
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload.id
            ? { ...order, ...action.payload.data }
            : order
        ),
      };
    case 'DELETE':
      return {
        ...state,
        orders: state.orders.filter((order) => order.id !== action.payload),
      };
    default:
      return state;
  }
}

interface OrdersContextValue {
  orders: Order[];
  createOrder: (data: OrderFormData) => void;
  updateOrder: (id: string, data: OrderFormData) => void;
  deleteOrder: (id: string) => void;
}

const OrdersContext = createContext<OrdersContextValue | undefined>(undefined);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(ordersReducer, initialState);

  const createOrder = (data: OrderFormData) => {
    const newOrder: Order = {
      ...data,
      id: `${String(state.orders.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'CREATE', payload: newOrder });
  };

  const updateOrder = (id: string, data: OrderFormData) => {
    dispatch({ type: 'UPDATE', payload: { id, data } });
  };

  const deleteOrder = (id: string) => {
    dispatch({ type: 'DELETE', payload: id });
  };

  return (
    <OrdersContext.Provider
      value={{
        orders: state.orders,
        createOrder,
        updateOrder,
        deleteOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
}

