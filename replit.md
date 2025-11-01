# E-Commerce Product Listing Application

## Overview

This is a full-stack e-commerce product listing application built with React, Express, and PostgreSQL. The application fetches product data from the FakeStore API and displays it in a responsive grid with filtering, sorting, shopping cart, favorites, search, and user profile functionality. It uses a modern tech stack with TypeScript, Vite for frontend tooling, and shadcn/ui components for the user interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**November 1, 2024**
- Added search functionality with real-time filtering across product attributes
- Implemented favorites system with FavoritesContext and localStorage persistence
- Created user profile page with account info, cart summary, favorites, and order history tabs
- Added recommended products section based on top ratings (4.0+)
- Enhanced footer with newsletter signup, contact information, currency selector, and payment methods
- Integrated heart icon for favorites on product cards with toggle functionality
- Added profile navigation button in header for easy access to user account
- Implemented comprehensive data-testid attributes across all interactive elements for testing

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server, chosen for fast hot module replacement and optimized production builds
- Wouter for lightweight client-side routing instead of React Router, reducing bundle size

**UI Component System**
- shadcn/ui component library based on Radix UI primitives, providing accessible, customizable components
- Tailwind CSS for utility-first styling with a custom design system using CSS variables
- Components follow the "New York" style variant as configured in components.json

**State Management**
- TanStack Query (React Query) for server state management with infinite stale time and disabled refetching by default
- React Context API for cart and favorites state management with localStorage persistence
- Custom hooks pattern for reusable logic (cart operations, favorites management, toast notifications, mobile detection)

**Key Design Patterns**
- Presentational/Container component pattern - ProductCard is presentational while ProductListingPage handles data fetching
- Context Provider pattern for cross-cutting concerns (Cart, Favorites, Toast, Tooltip)
- Custom hook composition for shared logic

**Key Features**
- Product search with real-time filtering across titles, descriptions, and categories
- Shopping cart with add/remove items, quantity updates, and persistent storage
- Favorites system allowing users to save and manage favorite products
- User profile page displaying account info, cart summary, and favorites collection
- Recommended products section showing top-rated items (4.0+ rating)
- Comprehensive footer with newsletter signup, contact info, and payment methods
- SEO optimization with meta tags, structured data (schema.org), and proper heading hierarchy
- Responsive design for mobile, tablet, and desktop with Tailwind CSS breakpoints

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API
- ESM module system for modern JavaScript features
- Custom logging middleware that tracks request duration and truncates long responses

**API Design**
- RESTful endpoints at `/api/*` for product operations
- Proxy pattern: Backend fetches from FakeStore API and caches results for 5 minutes to reduce external API calls
- Error handling middleware catches all errors and returns consistent JSON responses

**Data Layer**
- In-memory storage implementation (MemStorage class) with interface-based design for easy swapping to database implementation
- User schema defined with Drizzle ORM ready for PostgreSQL integration
- Storage interface allows for future migration from in-memory to persistent database without changing business logic

**Build & Deployment**
- Separate build processes: Vite for frontend (outputs to dist/public), esbuild for backend (bundles server code)
- Development mode uses tsx for TypeScript execution without compilation
- Production mode runs bundled JavaScript with NODE_ENV=production

### Database Schema

**Drizzle ORM Configuration**
- PostgreSQL dialect with Neon serverless driver for edge-compatible database access
- Schema located in shared/schema.ts for use across frontend and backend
- Users table with UUID primary keys, unique username constraint, and password field

**Current State**
- Database configuration exists but application currently uses in-memory storage
- Ready for migration: IStorage interface abstraction allows swapping MemStorage for DatabaseStorage without API changes

### External Dependencies

**Third-Party APIs**
- FakeStore API (fakestoreapi.com) - Primary data source for product catalog
- 5-minute response caching implemented to minimize API requests and improve performance

**Database**
- PostgreSQL via Neon serverless (@neondatabase/serverless)
- Connection string expected in DATABASE_URL environment variable
- Drizzle ORM for schema definition and migrations (migrations output to ./migrations directory)

**UI Libraries**
- Radix UI primitives for 25+ accessible component patterns (dialogs, dropdowns, tooltips, etc.)
- Embla Carousel for product image carousels
- Lucide React for consistent icon set
- date-fns for date formatting utilities

**Form Management**
- React Hook Form for performant form handling
- Zod for schema validation with Drizzle integration
- @hookform/resolvers for connecting validation to forms

**Development Tools**
- Replit-specific plugins for development banner, cartographer navigation, and runtime error overlay
- TypeScript with strict mode enabled for type safety
- Path aliases configured (@/, @shared/, @assets/) for clean imports

**Session Management**
- connect-pg-simple for PostgreSQL-backed session storage (configured but not actively used)
- Ready for authentication implementation when needed