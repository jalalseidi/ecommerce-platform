import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@shophub.com' },
    update: {},
    create: {
      email: 'admin@shophub.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log('Admin user created:', admin.email);

  // Create sample customer
  const customerPassword = await bcrypt.hash('customer123', 10);
  const customer = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      email: 'john@example.com',
      name: 'John Doe',
      password: customerPassword,
      role: 'CUSTOMER',
    },
  });
  console.log('Customer user created:', customer.email);

  // Create products
  const products = [
    {
      name: 'Wireless Headphones',
      description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.',
      price: 99.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
      category: 'Electronics',
      stock: 50,
      featured: true,
    },
    {
      name: 'Smart Watch',
      description: 'Advanced smartwatch with fitness tracking, heart rate monitoring, GPS, and 7-day battery life. Compatible with iOS and Android.',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
      category: 'Electronics',
      stock: 30,
      featured: true,
    },
    {
      name: 'Designer Backpack',
      description: 'Stylish and functional backpack made from premium materials. Multiple compartments, laptop sleeve, and water-resistant design.',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
      category: 'Fashion',
      stock: 75,
      featured: true,
    },
    {
      name: 'Running Shoes',
      description: 'High-performance running shoes with responsive cushioning and breathable mesh upper. Designed for comfort and speed.',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
      category: 'Fashion',
      stock: 100,
      featured: true,
    },
    {
      name: 'Laptop Stand',
      description: 'Ergonomic aluminum laptop stand with adjustable height. Improves posture and airflow for better cooling.',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop',
      category: 'Electronics',
      stock: 60,
      featured: false,
    },
    {
      name: 'Wireless Mouse',
      description: 'Precision wireless mouse with ergonomic design. Long battery life and silent clicks for quiet operation.',
      price: 29.99,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=800&fit=crop',
      category: 'Electronics',
      stock: 120,
      featured: false,
    },
    {
      name: 'Sunglasses',
      description: 'UV400 protection sunglasses with polarized lenses. Stylish design suitable for any occasion.',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop',
      category: 'Fashion',
      stock: 80,
      featured: false,
    },
    {
      name: 'Water Bottle',
      description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof.',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&h=800&fit=crop',
      category: 'Accessories',
      stock: 150,
      featured: false,
    },
    {
      name: 'Bluetooth Speaker',
      description: 'Portable Bluetooth speaker with 360° sound, waterproof design, and 12-hour battery life. Perfect for outdoor adventures.',
      price: 69.99,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop',
      category: 'Electronics',
      stock: 45,
      featured: false,
    },
    {
      name: 'Yoga Mat',
      description: 'Premium non-slip yoga mat with extra cushioning. Eco-friendly material and includes carrying strap.',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop',
      category: 'Accessories',
      stock: 90,
      featured: false,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { name: product.name },
      update: {},
      create: product,
    });
  }

  console.log(`${products.length} products created`);
  console.log('Database seeded successfully! ');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
