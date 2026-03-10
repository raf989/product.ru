# Product.ru — AI Agent Instructions

## Project Overview

This is a **B2B e-commerce platform** for wholesale produce distribution to restaurants, cafes, and commercial kitchens. Built with **React 19 + TypeScript + Vite**, styled with **Tailwind CSS 4**, using **React Router 7** for navigation.

## Key Architecture

### Component Organization
- **Pages** ([src/pages/](../src/pages/)): Route components (HomePage, CatalogPage, ProductPage, CartPage, CheckoutPage, AnalyticsPage, DeliveryPage)
- **Components** ([src/components/](../src/components/)): Shared UI (Header, Footer, ProductCard)
- **Context** ([src/context/](../src/context/)): Global state management via React Context API
- **Data** ([src/data/](../src/data/)): Static product catalog with TypeScript types

### State Management Pattern
- **CartContext** is the single source of truth for cart state
- Use the `useCart()` hook to access `addItem`, `removeItem`, `updateQuantity`, `clearCart`, `totalItems`, `totalAmount`
- Cart operations are memoized with `useCallback` — follow this pattern when adding new cart methods
- Cart items store the entire `Product` object + quantity (not just product IDs)

```tsx
// Example: Always use the hook, never access CartContext directly
import { useCart } from '../context/CartContext';
const { addItem, totalItems } = useCart();
```

### Data Model (src/data/products.ts)
- **Product types**: `ProductUnit` ('кг' | 'ящик' | 'коробка' | 'пучок'), `StockStatus`, `ProductBadge`
- Products have `minOrder` constraints (B2B requirement) — respect this in quantity selectors
- Products are categorized with `categorySlug` for filtering
- All product data is static/hardcoded — no API calls yet

## Development Workflow

### Commands
```bash
npm run dev        # Start dev server (port 5173)
npm run build      # TypeScript check + production build
npm run lint       # ESLint validation
npm run preview    # Preview production build
```

### Build Configuration
- **Vite** with React plugin + Tailwind CSS Vite plugin (not PostCSS)
- **TypeScript**: Strict mode enabled, two config files (app + node)
- **ESLint**: Flat config format (`eslint.config.js`), includes React Hooks + React Refresh plugins

## Code Conventions

### Component Patterns
1. **Functional components only** — no class components
2. **Props interfaces** named `Props` or inline (prefer inline for simple cases)
3. **Config objects** for badge/status mappings (see [ProductCard.tsx](../src/components/ProductCard.tsx#L6-L16)):
   ```tsx
   const badgeConfig = {
     hit: { label: 'Хит', className: 'bg-orange-100 text-orange-700' },
     new: { label: 'Новинка', className: 'bg-blue-100 text-blue-700' },
   };
   ```

4. **Filter state management** pattern (see [CatalogPage.tsx](../src/pages/CatalogPage.tsx)):
   - Multiple useState hooks for independent filters
   - `useMemo` for derived filtered lists
   - Reset page to 1 when filters change

### Styling
- **Tailwind utility classes only** — no custom CSS except [App.css](../src/App.css) and [index.css](../src/index.css) globals
- Responsive design: mobile-first with `sm:`, `md:`, `lg:` breakpoints
- Color palette: Green primary (`green-600`), gray neutrals
- Common patterns:
  - Cards: `rounded-xl border shadow-sm hover:shadow-md`
  - Buttons: `rounded-lg py-2 px-4 font-medium`
  - Transitions: `transition-colors duration-200`

### Icons
- Use **lucide-react** exclusively: `import { IconName } from 'lucide-react'`
- Standard size: `w-4 h-4` or `w-5 h-5`

### Charts (AnalyticsPage)
- **Recharts** for data visualization
- Use `ResponsiveContainer` wrapper for all charts
- Custom tooltips following the pattern in [AnalyticsPage.tsx](../src/pages/AnalyticsPage.tsx#L94-L104)
- Format currency: `toLocaleString('ru-RU')` + ` ₽`

## Localization
- **Russian language** for all UI text
- Currency symbol: `₽` (rubles)
- Date format: `dd.MM.yyyy` pattern
- Number formatting: `toLocaleString('ru-RU')`

## Routing
- **React Router 7** with BrowserRouter
- Routes defined in [App.tsx](../src/App.tsx#L26-L34)
- Dynamic route: `/product/:id`
- Use `<Link>` for navigation, `useSearchParams()` for query strings

## Adding New Features

### New Product Category
1. Add to `categories` array in [src/data/products.ts](../src/data/products.ts#L21-L28)
2. Add products with matching `categorySlug`
3. Category filtering auto-updates via `useMemo` in CatalogPage

### New Cart Operation
1. Add method to CartProvider in [CartContext.tsx](../src/context/CartContext.tsx)
2. Wrap with `useCallback`
3. Export via context value
4. Update `CartContextType` interface

### New Page
1. Create component in [src/pages/](../src/pages/)
2. Add route in [App.tsx](../src/App.tsx)
3. Add nav link in [Header.tsx](../src/components/Header.tsx#L12-L15) if needed

## Testing Considerations
- No test setup currently — when adding tests, integrate with Vite's test runner
- Focus on cart logic, filtering logic, and quantity validation edge cases
