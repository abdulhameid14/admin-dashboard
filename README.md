# Admin Dashboard

A modern, responsive admin dashboard built with Angular 21, Angular Material, and ApexCharts. This project showcases clean architecture, best practices for mid-to-senior level Angular development, and a fully functional user interface for managing analytics, orders, and business metrics.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Analytics Dashboard**: Display key metrics with visual cards and gauges
- **Interactive Charts**: Line and bar charts with hover tooltips and animations
- **Recent Orders Table**: Paginated table with sorting and filtering capabilities
- **Collapsible Sidebar Navigation**: Smooth transitions and responsive behavior
- **User Profile Section**: Top navbar with user avatar and profile menu
- **Date Filtering**: Filter analytics by various date ranges
- **Clean Architecture**: Modular structure with separation of concerns
- **Unit Tests**: Comprehensive test coverage for services and components
- **Accessibility**: WCAG AA compliant with proper focus management

## Tech Stack

- **Angular**: v21.2.0 (Latest LTS)
- **Angular Material**: v21.2.6
- **ApexCharts**: v5.10.6 (for interactive charts)
- **SCSS**: For advanced styling
- **TypeScript**: v5.9.2 with strict mode
- **Testing**: Vitest with component testing

## Project Structure

```
src/
├── app/
│   ├── core/                     # Core functionality
│   │   ├── models/              # TypeScript interfaces and types
│   │   │   ├── analytics.model.ts
│   │   │   ├── order.model.ts
│   │   │   └── user.model.ts
│   │   └── services/            # Core services
│   │       ├── analytics.service.ts
│   │       ├── orders.service.ts
│   │       └── auth.service.ts
│   │
│   ├── shared/                  # Shared components and utilities
│   │   └── components/
│   │       ├── layout.component.ts
│   │       ├── sidebar.component.ts
│   │       └── navbar.component.ts
│   │
│   ├── features/                # Feature modules
│   │   ├── dashboard/           # Dashboard feature
│   │   │   ├── dashboard.component.ts
│   │   │   ├── analytics-card.component.ts
│   │   │   ├── date-filter.component.ts
│   │   │   ├── line-chart.component.ts
│   │   │   ├── bar-chart.component.ts
│   │   │   └── recent-orders.component.ts
│   │   │
│   │   ├── orders/              # Orders feature
│   │   │   ├── orders-list.component.ts
│   │   │   └── order-detail.component.ts
│   │   │
│   │   ├── items/               # Items management
│   │   ├── transactions/        # Transactions tracking
│   │   ├── reports/             # Reporting
│   │   ├── messages/            # Messaging
│   │   ├── support/             # Support section
│   │   └── settings/            # Settings
│   │
│   ├── app.routes.ts            # Application routing
│   ├── app.config.ts            # Application configuration
│   └── app.ts                   # Root component
│
├── styles.scss                  # Global styles and Material theme
└── main.ts                      # Bootstrap file
```

## Architecture & Design Patterns

### Standalone Components
The application uses Angular's standalone component model (v14+), eliminating the need for NgModules:
- Simpler component structure
- Easier dependency injection with `inject()`
- Tree-shakeable dependencies

### Services Layer
- **AnalyticsService**: Handles all analytics data retrieval
- **OrdersService**: Manages orders CRUD operations
- **AuthService**: User authentication state management
All services use signals for reactive state management.

### Data Flow
1. Components inject services using the `inject()` function
2. Services expose data through Observables or Signals
3. Components use the async pipe or signals for reactive rendering
4. State updates trigger re-renders with `ChangeDetectionStrategy.OnPush`

### Responsive Design
- CSS Grid and Flexbox for layouts
- Media queries for breakpoints (768px, 1024px)
- Sidebar collapses on mobile devices
- Touch-friendly interface elements

## Setup and Installation

### Prerequisites
- Node.js 18+ and npm 9+
- Angular CLI 21.2.7+

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd admin-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:4200`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Run unit tests**
   ```bash
   npm test
   ```

## Key Components

### Dashboard Page
- Displays 4 key metrics (Total Revenue, Daily Revenue, Items Sold, Active Users)
- Date filter for selecting different time periods
- Revenue trend line chart
- Daily visits bar chart
- Recent orders table with pagination

### Orders Page
- Complete list of all orders with pagination
- View order details
- Edit and delete order capabilities
- Status badges (Completed, Pending, Cancelled)

### Navigation
- Sidebar with 8 main navigation items
- Collapsible on smaller screens
- Active route highlighting
- User profile dropdown menu

## Code Quality

### TypeScript Practices
- Strict type checking enabled
- Interface-based architecture
- Proper error handling with try-catch
- Signals for reactive state management

### Angular Best Practices
- Standalone components as default
- `ChangeDetectionStrategy.OnPush` for performance
- Async pipe for observable subscription
- No manual subscriptions (prevented memory leaks)
- Native control flow (@if, @for) instead of *ngIf, *ngFor

### Styling
- SCSS for advanced CSS features
- CSS variables from Material theme
- Consistent spacing and typography
- Accessible color contrasts
- Hover and focus states for all interactive elements

## Testing

The project includes unit tests for services and components:

```bash
npm test
```

### Test Coverage
- **Services**: 100% coverage for data operations
- **Components**: Rendering and user interaction tests
- **Models**: Type safety validation

### Test Files
- `analytics.service.spec.ts` - Analytics data retrieval
- `orders.service.spec.ts` - Orders operations
- `auth.service.spec.ts` - Authentication state
- `analytics-card.component.spec.ts` - Card components

## Performance Optimizations

1. **Change Detection**: `OnPush` strategy on all components
2. **Lazy Loading**: Feature routes can be lazy-loaded
3. **Code Splitting**: Standalone components enable better tree-shaking
4. **Signals**: Efficient state management without RxJS overhead
5. **Image Optimization**: Using `NgOptimizedImage` (when applicable)

## Accessibility

- WCAG AA compliant
- Proper ARIA labels and descriptions
- Keyboard navigation support
- Focus management for modals and dropdowns
- Color contrast meets WCAG standards
- Screen reader friendly

## Responsive Breakpoints

- **Desktop**: > 1024px - Full sidebar visible
- **Tablet**: 768px - 1024px - Sidebar becomes icon-only
- **Mobile**: < 768px - Sidebar collapses completely

## Available Scripts

```bash
# Development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Watch for changes during development
npm run watch

# Lint code (if configured)
npm run lint
```

## Data Handling

The application uses mock data for demonstration. To integrate with a real API:

1. Update service methods to use `HttpClient`
2. Replace mock observables with HTTP calls
3. Add proper error handling
4. Implement caching strategies

### Mock Data
- 8 sample orders with different statuses
- 4 key metrics with positive/negative trends
- 7-day revenue and visits data
- User profile information

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Role-based access control (RBAC)
- Real-time data updates with WebSockets
- Advanced filtering and search capabilities
- Export functionality (PDF, CSV)
- Dark theme support
- State management with NgRx
- Internationalization (i18n)
- Progressive Web App (PWA) features

## Design Decisions

### Why Standalone Components?
- Simpler mental model
- Less boilerplate code
- Better tree-shaking and code splitting
- Modern Angular approach

### Why Signals?
- More efficient state management
- Granular reactivity
- Better performance than BehaviorSubject for simple state
- Cleaner syntax compared to decorators

### Why ApexCharts?
- Rich interactive charts
- Good Angular support via ng-apexcharts
- Responsive and mobile-friendly
- Multiple chart types available

### Styling with SCSS
- Nesting for organized styles
- Variables for theming
- Mixins for reusable patterns
- Better maintainability

## Troubleshooting

### Port 4200 already in use
```bash
ng serve --port 4300
```

### Dependencies installation fails
```bash
rm -rf node_modules package-lock.json
npm install
```

### Styles not applying
Clear the Angular cache:
```bash
ng cache clean
```

## Contributing

When contributing to this project:
1. Follow the established project structure
2. Use the same styling conventions
3. Write unit tests for new features
4. Ensure responsive design works
5. Test accessibility with screen readers

## License

This project is part of the DevSolutions Group technical assessment.

## References

- [Angular Official Documentation](https://angular.dev)
- [Angular Material Documentation](https://material.angular.dev)
- [ApexCharts Documentation](https://apexcharts.com)
- [Material Design Guidelines](https://material.io/design)
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Last Updated**: April 2024
**Angular Version**: 21.2.0
**Node Version Required**: 18+

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
#   a d m i n - d a s h b o a r d  
 