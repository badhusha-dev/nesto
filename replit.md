# Nesto E-commerce Platform

## Overview

Nesto is a modern e-commerce and delivery platform that connects restaurants, shops, and local businesses with customers in both rural and urban areas. The platform follows the mission "Everything at your nest" and provides a comprehensive multi-category shopping experience including food, groceries, snacks, and essentials.

The application is built as a full-stack TypeScript application with a React frontend and Express.js backend, featuring subscription-based delivery services, vendor management, and role-based access control.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom coral color scheme and CSS variables
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with Express routes
- **Authentication**: OpenID Connect (OIDC) with Replit Auth integration
- **Session Management**: Express sessions with PostgreSQL store
- **Authorization**: Role-based access control (customer, vendor, admin)

### Database Architecture
- **Primary Database**: PostgreSQL with Drizzle ORM
- **Connection**: Neon serverless PostgreSQL with connection pooling
- **Schema Management**: Drizzle Kit for migrations and schema generation
- **Data Models**: Users, vendors, products, orders, cart items with relational design
- **Session Storage**: PostgreSQL-backed session store for authentication

### Authentication & Authorization
- **Authentication Provider**: Replit OIDC for secure login
- **Session Persistence**: Server-side sessions with PostgreSQL storage
- **Role System**: Three-tier role system (customer, vendor, admin)
- **Route Protection**: Middleware-based authentication checks
- **Token Management**: JWT-style tokens with refresh capability

### Business Logic Architecture
- **Subscription Tiers**: Free (pay per delivery), Standard (25 free deliveries/month), Premium (unlimited)
- **Multi-tenant Support**: Vendor-specific product catalogs and order management
- **Category System**: Food, groceries, snacks, and essentials with filtering
- **Cart Management**: Persistent cart state with real-time updates
- **Order Processing**: Complete order lifecycle from cart to delivery

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and schema management

### Authentication Services
- **Replit Auth**: OpenID Connect provider for user authentication
- **Passport.js**: Authentication middleware with OIDC strategy

### UI and Styling
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component library with consistent design system
- **Lucide Icons**: Icon library for UI elements

### Development Tools
- **Vite**: Build tool with HMR and optimized bundling
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind integration

### Third-party Integrations
- **Stripe**: Payment processing for subscriptions and orders (prepared but not fully implemented)
- **TanStack Query**: Data fetching, caching, and synchronization
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation and schema parsing