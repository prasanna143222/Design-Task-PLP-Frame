E-Commerce Product Listing Application

Overview

This is a front-end e-commerce product listing application built with React,. The application fetches product data from the FakeStore API and displays it in a responsive grid with filtering, sorting, shopping cart, favorites, search, and user profile functionality. It uses a modern tech stack with TypeScript, Vite for frontend tooling, and shadcn/ui components for the user interface.

User Preferences

Preferred communication style: Simple, everyday language.

Recent Changes

November 1, 2024

Added search functionality with real-time filtering across product attributes
Implemented favorites system with FavoritesContext and localStorage persistence
Created user profile page with account info, cart summary, favorites, and order history tabs
Added recommended products section based on top ratings (4.0+)
Enhanced footer with newsletter signup, contact information, currency selector, and payment methods
Integrated heart icon for favorites on product cards with toggle functionality
Added profile navigation button in header for easy access to user account
Implemented comprehensive data-testid attributes across all interactive elements for testing
System Architecture

Frontend Architecture

-> Framework & Build Tools

React with TypeScript for type-safe component development
Vite as the build tool and development server, chosen for fast hot module replacement and optimized production builds
Wouter for lightweight client-side routing instead of React Router, reducing bundle size

-> UI Component System

shadcn/ui component library based on Radix UI primitives, providing accessible, customizable components
Tailwind CSS for utility-first styling with a custom design system using CSS variables
Components follow the "New York" style variant as configured in components.json

-> State Management

TanStack Query (React Query) for server state management with infinite stale time and disabled refetching by default
React Context API for cart and favorites state management with localStorage persistence
Custom hooks pattern for reusable logic (cart operations, favorites management, toast notifications, mobile detection)

-> Key Design Patterns

Presentational/Container component pattern - ProductCard is presentational while ProductListingPage handles data fetching
Context Provider pattern for cross-cutting concerns (Cart, Favorites, Toast, Tooltip)
Custom hook composition for shared logic

-> Key Features

Product search with real-time filtering across titles, descriptions, and categories
Shopping cart with add/remove items, quantity updates, and persistent storage
Favorites system allowing users to save and manage favorite products
User profile page displaying account info, cart summary, and favorites collection
Recommended products section showing top-rated items (4.0+ rating)
Comprehensive footer with newsletter signup, contact info, and payment methods
SEO optimization with meta tags, structured data (schema.org), and proper heading hierarchy
Responsive design for mobile, tablet, and desktop with Tailwind CSS breakpoints
