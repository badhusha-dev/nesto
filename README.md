# 🌟 Nesto - Multi-Stakeholder E-commerce Platform

**Everything at your nest** - A modern e-commerce and delivery platform connecting restaurants, shops, and local businesses with customers in both rural and urban areas.

## 🚀 Overview

Nesto is a comprehensive multi-category shopping experience built with TypeScript, React, and Express.js, featuring subscription-based delivery services, vendor management, and advanced role-based access control.

## 🎯 Core Functionalities

### 🔐 Authentication & Authorization
- **JWT-based authentication** for all user roles
- **Dynamic role-based access** control (Admin, Vendor, Delivery Agent, Customer)
- **User management** system with admin oversight
- **Secure password hashing** with bcrypt
- **Session management** with PostgreSQL store

### 👨‍💼 Admin Features
- **Complete user management** - Manage Users, Vendors, and Delivery partners
- **Vendor approval system** - Approve/reject vendor registrations
- **Marketing management** - Control promotions, ads, and premium listings
- **Revenue tracking** - Monitor subscription revenues and commissions (5–10%)
- **Advanced analytics** - Sales insights, customer growth, vendor performance
- **Corporate orders** - Handle event and bulk order approvals

### 🛍️ Customer Features
- **User registration** and secure login
- **Multi-category browsing** - Restaurants, shops, groceries, essentials
- **Smart cart management** with real-time updates
- **Order tracking** with live status updates
- **Subscription plans** - Free, Standard (25 free deliveries), Premium (unlimited)
- **Payment integration** ready for Stripe implementation
- **Multi-address support** for flexible delivery
- **Order history** and reorder functionality

### 🏪 Vendor Features
- **Comprehensive vendor dashboard** for business management
- **Product catalog management** - Add, edit, delete products/menu items
- **Order workflow** - Accept/reject orders, mark as ready
- **Sales analytics** - Revenue trends, top-selling items, performance metrics
- **Marketing tools** - Promotions and premium listing options
- **Inventory tracking** and supply chain integration
- **Payout management** and financial reporting

### 🚚 Delivery Features
- **Mobile-optimized dashboard** for delivery agents
- **Order assignment system** - Accept/reject delivery requests
- **Route optimization** and live tracking
- **Earnings dashboard** with performance metrics
- **Delivery history** and completion reports
- **Availability toggle** for online/offline status

## 💰 Revenue Streams

1. **Subscription Services** - Tiered plans (Free, Standard, Premium)
2. **Delivery Fees** - Pay-per-delivery for non-subscribers
3. **Vendor Commissions** - 5–10% commission on sales
4. **Premium Listings** - Paid promotions and advertisements
5. **Cross-selling** - Essentials and snack categories
6. **Supply Chain Partnerships** - B2B discount programs

## 📊 Analytics & Insights

### For Administrators
- **Platform-wide metrics** - Total revenue, user growth, vendor activity
- **Revenue analysis** - Subscription trends, commission tracking
- **Performance monitoring** - Delivery efficiency, customer satisfaction

### For Vendors
- **Sales reports** - Daily, weekly, monthly breakdowns
- **Product insights** - Best-selling items, inventory optimization
- **Customer analytics** - Order patterns, repeat customers
- **Marketing ROI** - Promotion effectiveness tracking

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **shadcn/ui** components with Radix UI primitives
- **Tailwind CSS** with custom coral color scheme
- **TanStack Query** for server state management
- **React Hook Form** with Zod validation

### Backend
- **Node.js** with Express.js framework
- **TypeScript** with ES modules
- **PostgreSQL** with Drizzle ORM
- **Neon Database** for serverless PostgreSQL hosting
- **Replit OIDC** for authentication
- **Express sessions** with database storage

### Database Schema
```sql
-- Core Tables
users (id, email, name, role, subscription_tier, deliveries_used)
vendors (id, user_id, name, category, delivery_fee, rating)
products (id, vendor_id, name, price, category, availability)
orders (id, customer_id, vendor_id, total, status, delivery_address)
order_items (id, order_id, product_id, quantity, price)
cart_items (id, user_id, product_id, quantity)

-- Authorization System
roles (id, name, description)
permissions (id, action, resource, description)
role_permissions (role_id, permission_id)
staff (id, user_id, vendor_id, role_id, status)
revoked_tokens (id, jti, user_id, expires_at)
```

## 🌍 Future Roadmap

- **AI Recommendations** - Personalized product suggestions
- **Multi-language Support** - English + Local language options
- **Event Catering** - Corporate and event booking module
- **Service Integration** - Connect with ride-hailing and parcel services
- **Advanced Analytics** - Machine learning insights
- **Mobile Applications** - Native iOS and Android apps

## 🎨 Design Guidelines

- **Clean, modern interface** with intuitive navigation
- **Light theme** with coral accent colors (#FF6B6B, #4ECDC4)
- **Card-based layouts** for products, vendors, and orders
- **Modal dialogs** for forms and quick actions
- **Responsive design** for all screen sizes
- **Data tables** with search, filter, and pagination
- **Interactive charts** using Recharts for analytics

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ 
- PostgreSQL database (Neon recommended)
- Replit account for OIDC authentication

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   DATABASE_URL=your_neon_database_url
   SESSION_SECRET=your_session_secret
   REPL_ID=your_repl_id
   REPLIT_DOMAINS=your_replit_domains
   ```

3. Push database schema:
   ```bash
   npm run db:push
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

## 📁 Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Application pages
│   │   ├── contexts/      # React contexts
│   │   └── hooks/         # Custom hooks
├── server/                # Express backend
│   ├── routes.ts          # API routes
│   ├── db.ts             # Database connection
│   ├── storage.ts        # Database operations
│   └── replitAuth.ts     # Authentication setup
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schema definitions
└── mobile-app/          # React Native (future)
```

## 📄 API Endpoints

### Authentication
- `GET /api/login` - Initiate OIDC login
- `GET /api/callback` - OIDC callback
- `GET /api/logout` - User logout
- `GET /api/auth/user` - Get current user

### Vendors
- `POST /api/vendors` - Create vendor profile
- `GET /api/vendors` - List all vendors
- `GET /api/vendors/me` - Get vendor profile

### Products
- `POST /api/products` - Create product
- `GET /api/products` - List products
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Cart & Orders
- `POST /api/cart` - Add to cart
- `GET /api/cart` - Get cart items
- `POST /api/orders` - Create order
- `GET /api/orders` - Get orders
- `PUT /api/orders/:id/status` - Update order status

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push database schema changes

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions and support, please contact the development team or create an issue in the repository.

---

**Built with ❤️ for connecting communities through commerce**