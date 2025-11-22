# Orders Management Frontend

A lightweight React application for managing orders with full CRUD functionality, built with TypeScript and Vite.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in the terminal).

### Build

Build for production:

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## State Management

### State Shape

The orders state lives in `src/state/ordersStore.tsx` using React Context and useReducer. The state structure is:

```typescript
interface OrdersState {
  orders: Order[];
}
```

Each order has the following structure:

```typescript
interface Order {
  id: string;
  customer: string;
  location: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
}
```

### How Updates Flow

1. **State Source**: The `OrdersProvider` component wraps the app and manages the orders state using `useReducer`.

2. **Actions**: Three action types are dispatched:
   - `CREATE`: Adds a new order to the state
   - `UPDATE`: Updates an existing order by ID
   - `DELETE`: Removes an order by ID

3. **Access**: Components access and modify orders through the `useOrders()` hook, which provides:
   - `orders`: The current list of orders
   - `createOrder(data)`: Creates a new order
   - `updateOrder(id, data)`: Updates an existing order
   - `deleteOrder(id)`: Deletes an order

4. **Updates**: When any CRUD operation is called, the reducer updates the state, and all components using `useOrders()` automatically re-render with the new data.

## Design Choices

### State Management: React Context + useReducer

I chose React Context with useReducer over alternatives like Zustand or Redux because:

- **Simplicity**: For a small app with straightforward state, Context + reducer provides a clean, built-in solution without external dependencies.
- **Predictability**: The reducer pattern makes state updates explicit and easy to trace.
- **Type Safety**: TypeScript ensures type safety throughout the state management layer.
- **No Overhead**: Avoids adding a library when React's built-in tools are sufficient.

### Project Structure

The code is organized by feature and concern:

- `src/types/`: TypeScript type definitions
- `src/data/`: Static seed data
- `src/state/`: State management (Context, reducer, hooks)
- `src/features/orders/`: Feature-specific components and styles
  - `components/`: Reusable UI components
  - `OrdersPage.tsx`: Main page component

This structure keeps related code together and makes it easy to find and maintain components.

### Styling: CSS Modules

CSS Modules were chosen for:

- **Scoped Styles**: Automatic class name scoping prevents style conflicts
- **No Build Complexity**: Works out of the box with Vite
- **Type Safety**: TypeScript can check class names when using typed CSS modules
- **Simplicity**: No need for a CSS-in-JS runtime or additional configuration

### Trade-offs and Simplifications

1. **No Routing**: Since this is a single-page CRUD interface, routing wasn't necessary. Modals handle create/edit/view flows.

2. **In-Memory State**: All data is stored in component state. On page refresh, data resets to the seed data. This is intentional for a demo app.

3. **Simple Validation**: Form validation covers required fields and basic number validation. More complex validation could be added if needed.

4. **No Persistence**: No localStorage or backend integration. This keeps the app simple and focused on the UI/state management patterns.

5. **Single Page**: All functionality lives on one page with modals for forms and details. This keeps the UX straightforward for reviewers.
