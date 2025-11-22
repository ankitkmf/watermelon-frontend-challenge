import { OrdersProvider } from './state/ordersStore';
import { OrdersPage } from './features/orders/OrdersPage';
import './App.css';

function App() {
  return (
    <OrdersProvider>
      <OrdersPage />
    </OrdersProvider>
  );
}

export default App;
