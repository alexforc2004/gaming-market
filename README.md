# 🛒 ShopHub - Modern E-Commerce Platform

A full-featured e-commerce platform built with Next.js 16, TypeScript, Prisma, and Tailwind CSS. ShopHub provides a seamless shopping experience with product browsing, cart management, and a beautiful responsive design.

![Next.js](https://img.shields.io/badge/Next.js-16.0.8-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-5.22.0-2D3748?style=flat&logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=flat&logo=tailwind-css)

## ✨ Features

### 🎯 Core Functionality
- **Product Catalog**: Browse products with advanced filtering and search
- **Category Navigation**: Organized product categories with dynamic routing
- **Product Details**: Comprehensive product pages with image galleries
- **Shopping Cart**: Full-featured cart with quantity management
- **Responsive Design**: Mobile-first design that works on all devices

### 🎨 User Experience
- **Featured Products**: Highlight special items on the homepage
- **Sale Pricing**: Display discounts and sale prices
- **Stock Management**: Real-time stock availability
- **Image Gallery**: Multiple product images with thumbnail navigation
- **Persistent Cart**: Cart state persists across sessions using Zustand

### 🛠️ Technical Features
- **Server-Side Rendering**: Fast page loads with Next.js App Router
- **Type Safety**: Full TypeScript implementation
- **Database**: SQLite with Prisma ORM
- **State Management**: Zustand for cart state
- **API Routes**: RESTful API endpoints for products and categories

## 🚀 Live Demo

**[View Live Demo](https://3000-inj7h5i0bwm543m6yev5z-b32ec7bb.sandbox.novita.ai)**

## 📸 Screenshots

### Homepage
- Hero section with call-to-action
- Featured products showcase
- Category browsing
- Service highlights (Free shipping, Secure payment, etc.)

### Product Pages
- Advanced filtering by category
- Search functionality
- Grid layout with product cards
- Price display with sale indicators

### Shopping Cart
- Item quantity management
- Price calculations (subtotal, tax, shipping)
- Order summary
- Empty cart state

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Database**: [SQLite](https://www.sqlite.org/) with [Prisma ORM](https://www.prisma.io/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Authentication** (planned): [NextAuth.js](https://next-auth.js.org/)

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd webapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   # Generate Prisma Client
   npx prisma generate
   
   # Create database and run migrations
   npx prisma db push
   
   # Seed the database with sample data
   npm run db:seed
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📂 Project Structure

```
webapp/
├── prisma/
│   ├── schema.prisma      # Database schema
│   ├── seed.ts            # Database seeding script
│   └── dev.db             # SQLite database (generated)
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   │   ├── products/  # Product endpoints
│   │   │   └── categories/# Category endpoints
│   │   ├── products/      # Product pages
│   │   ├── cart/          # Shopping cart page
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Homepage
│   ├── components/
│   │   ├── layout/        # Layout components (Navbar, Footer)
│   │   ├── product/       # Product components
│   │   └── ui/            # Reusable UI components
│   ├── lib/
│   │   ├── prisma.ts      # Prisma client
│   │   ├── store.ts       # Zustand store
│   │   └── auth.ts        # Auth utilities
│   └── types/
│       └── index.ts       # TypeScript types
├── package.json
└── tsconfig.json
```

## 🗄️ Database Schema

### Models
- **User**: User accounts with authentication
- **Product**: Product information and inventory
- **Category**: Product categories
- **CartItem**: Shopping cart items
- **Order**: Customer orders
- **OrderItem**: Order line items
- **Review**: Product reviews and ratings
- **Address**: User shipping addresses

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products (with filters)
  - Query params: `category`, `search`, `featured`, `limit`
- `GET /api/products/[slug]` - Get product by slug
- `POST /api/products` - Create new product
- `PUT /api/products/[slug]` - Update product
- `DELETE /api/products/[slug]` - Delete product

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category

## 🎨 Styling

The project uses Tailwind CSS with custom configurations:
- Responsive design (mobile-first)
- Custom color palette
- Utility-first approach
- Component-based styling

## 🔐 Sample Data

The seed script creates:
- 2 users (admin and regular user)
- 4 product categories
- 7 sample products
- Various images from Unsplash

**Test Credentials:**
- Admin: `admin@example.com` / `admin123`
- User: `user@example.com` / `user123`

## 🚧 Roadmap

### Phase 1 (Completed)
- ✅ Basic product catalog
- ✅ Shopping cart functionality
- ✅ Category filtering
- ✅ Responsive design
- ✅ Product detail pages

### Phase 2 (In Progress)
- ⏳ User authentication
- ⏳ User profiles
- ⏳ Order management
- ⏳ Payment integration (Stripe)

### Phase 3 (Planned)
- 📋 Admin dashboard
- 📋 Product reviews
- 📋 Order tracking
- 📋 Email notifications
- 📋 Advanced search
- 📋 Wishlist functionality

## 📝 Scripts

```bash
# Development
npm run dev          # Start development server

# Build
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:seed      # Seed database with sample data
npx prisma studio    # Open Prisma Studio GUI

# Linting
npm run lint         # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

Built with ❤️ by the ShopHub team

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Prisma for the excellent database toolkit
- Lucide for the beautiful icons
- Unsplash for the sample product images

---

**Note**: This is a demonstration project. For production use, consider adding:
- Environment variables for configuration
- Proper authentication and authorization
- Payment gateway integration
- Database migration strategy
- Error tracking and monitoring
- Performance optimization
- Security hardening
