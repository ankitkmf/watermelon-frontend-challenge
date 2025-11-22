# Design Decisions

This document outlines key architectural and implementation decisions made during development.

## Toolchain: Vite

**Decision**: Use Vite instead of Create React App.

**Rationale**:
- Faster development server and HMR
- Modern build tooling with better performance
- Simpler configuration
- Better TypeScript support out of the box

## State Management: React Context + useReducer

**Decision**: Use React Context API with useReducer instead of Zustand, Redux, or other state libraries.

**Rationale**:
- No external dependencies needed
- Built-in React solution that's well-understood
- Sufficient for the scope of this application
- Type-safe with TypeScript
- Easy to test and reason about

**Trade-off**: If the app grew significantly, we might need to migrate to a more scalable solution, but for this scope, Context + reducer is appropriate.

## Project Structure: Feature-Based Organization

**Decision**: Organize code by feature (`src/features/orders/`) rather than by type (`src/components/`, `src/pages/`).

**Rationale**:
- Keeps related code together
- Easier to find and maintain features
- Scales better as features grow
- Clear separation of concerns

**Structure**:
```
src/
  features/
    orders/
      components/     # Feature-specific components
      OrdersPage.tsx  # Main feature page
  state/              # Global state management
  types/              # Shared types
  data/               # Seed data
```

## Styling: CSS Modules

**Decision**: Use CSS Modules instead of styled-components, Tailwind, or plain CSS.

**Rationale**:
- Automatic scoping prevents style conflicts
- No runtime overhead
- Works seamlessly with Vite
- TypeScript support available
- Simple and maintainable

**Trade-off**: Slightly more verbose than CSS-in-JS, but provides better separation and no runtime cost.

## CRUD UI Pattern: Modals

**Decision**: Use modals for create/edit forms and details view instead of separate routes or inline editing.

**Rationale**:
- Keeps the table visible in context
- Simpler navigation (no routing needed)
- Better UX for quick operations
- Reduces complexity

**Trade-off**: Modals can be less ideal for very long forms, but for this use case they work well.

## Form Validation: Basic Client-Side

**Decision**: Implement minimal but functional form validation (required fields, number validation).

**Rationale**:
- Covers the essential cases
- Keeps code simple and readable
- Sufficient for demo purposes
- Easy to extend if needed

**Trade-off**: More complex validation rules could be added, but basic validation is appropriate for this scope.

## No Backend Integration

**Decision**: All data is in-memory, no API calls or persistence.

**Rationale**:
- Focuses on frontend patterns and UI
- Easier to review and run
- No setup required
- Clear separation of concerns

**Trade-off**: Data resets on refresh, but this is acceptable for a frontend demo.

## TypeScript: Strict Typing

**Decision**: Use TypeScript with proper types throughout, avoiding `any` and using interfaces for all data structures.

**Rationale**:
- Catches errors at compile time
- Better IDE support
- Self-documenting code
- Industry standard for React apps

## Component Size: Moderate Granularity

**Decision**: Split components at a reasonable level - not too granular, not too monolithic.

**Rationale**:
- `OrdersPage`: Orchestrates the page, handles filtering logic
- `OrdersTable`: Displays the data
- `OrderForm`: Handles form logic
- `OrderDetailsModal`: Displays order details
- `FiltersBar`: Handles search and filter UI

**Trade-off**: Could split further, but current granularity balances reusability with simplicity.

