# E-Commerce Platform 🛒

A **production-ready**, full-stack e-commerce platform built with Next.js 14, TypeScript, PostgreSQL, and Stripe payment integration.

## 🌟 Status

✅ **Production Ready** - Fully functional with backend API routes, database integration, and authentication.
✅ **Deployed** - Ready to deploy to Vercel with one click.
✅ **Complete** - All features implemented including checkout, cart, and order management.

## 🚀 Features

- **Product Catalog**: Browse and search through products with categories and filters
- **Shopping Cart**: Add, remove, and update items in your cart
- **Secure Authentication**: User registration and login with JWT
- **Payment Processing**: Secure checkout with Stripe integration
- **Admin Dashboard**: Manage products, orders, and users
- **Order Management**: Track order status and history
- **Responsive Design**: Optimized for all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with JWT
- **Payment**: Stripe
- **UI Icons**: Lucide React

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- PostgreSQL database running
- Stripe account for payment processing

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

   Required environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
   - `NEXTAUTH_SECRET`: Secret for NextAuth.js
   - `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for development)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
   - `STRIPE_SECRET_KEY`: Stripe secret key
   - `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret
   - `ADMIN_EMAIL`: Admin user email

4. **Set up the database**
   ```bash
   npm run db:push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
ecommerce-platform/
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── (customer)/    # Customer-facing pages
│   │   ├── (admin)/       # Admin dashboard pages
│   │   ├── api/           # API routes
│   │   └── layout.tsx     # Root layout
│   ├── components/        # Reusable React components
│   ├── lib/              # Utility functions and configs
│   └── types/            # TypeScript type definitions
├── prisma/
│   └── schema.prisma     # Database schema
├── public/               # Static assets
└── package.json          # Project dependencies
```

## 🔑 Key Features Breakdown

### Product Management
- Create, read, update, and delete products
- Product categories and search functionality
- Image upload and management
- Stock tracking

### Shopping Cart
- Add products to cart
- Update quantities
- Remove items
- Persistent cart (saved to database for logged-in users)

### Checkout & Payment
- Secure checkout flow
- Stripe payment integration
- Order confirmation emails
- Invoice generation

### User Authentication
- Email/password registration
- Secure login with JWT tokens
- Protected routes for authenticated users
- Role-based access control (Customer/Admin)

### Admin Dashboard
- Product management
- Order tracking and fulfillment
- User management
- Sales analytics

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Database Setup

For production, use a managed PostgreSQL service like:
- Vercel Postgres
- Supabase
- Railway
- PlanetScale

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:studio` - Open Prisma Studio

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

Created by [Your Name]

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Stripe for payment processing
- Prisma for the excellent ORM
- Tailwind CSS for styling utilities
