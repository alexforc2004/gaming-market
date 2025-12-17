import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create admin user
  const adminPassword = await hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create regular user
  const userPassword = await hash('user123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'Test User',
      password: userPassword,
      role: 'USER',
    },
  });

  // Create categories
  const categories = [
    {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Latest electronic gadgets and devices',
      imageUrl: 'https://images.unsplash.com/photo-1498049794561-7780e7231661',
    },
    {
      name: 'Clothing',
      slug: 'clothing',
      description: 'Fashionable clothes for all occasions',
      imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f',
    },
    {
      name: 'Books',
      slug: 'books',
      description: 'Wide selection of books and e-books',
      imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66',
    },
    {
      name: 'Home & Garden',
      slug: 'home-garden',
      description: 'Everything for your home and garden',
      imageUrl: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a',
    },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }

  // Create products
  const electronicsCategory = await prisma.category.findUnique({
    where: { slug: 'electronics' },
  });

  const clothingCategory = await prisma.category.findUnique({
    where: { slug: 'clothing' },
  });

  const booksCategory = await prisma.category.findUnique({
    where: { slug: 'books' },
  });

  if (electronicsCategory) {
    const products = [
      {
        name: 'Wireless Headphones',
        slug: 'wireless-headphones',
        description:
          'Premium wireless headphones with noise cancellation and 30-hour battery life.',
        price: 199.99,
        salePrice: 149.99,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944',
        ]),
        stock: 50,
        featured: true,
        categoryId: electronicsCategory.id,
      },
      {
        name: 'Smart Watch',
        slug: 'smart-watch',
        description:
          'Feature-rich smartwatch with fitness tracking, heart rate monitor, and GPS.',
        price: 299.99,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
        ]),
        stock: 30,
        featured: true,
        categoryId: electronicsCategory.id,
      },
      {
        name: 'Laptop Stand',
        slug: 'laptop-stand',
        description: 'Ergonomic aluminum laptop stand with adjustable height.',
        price: 49.99,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46',
        ]),
        stock: 100,
        featured: false,
        categoryId: electronicsCategory.id,
      },
    ];

    for (const product of products) {
      await prisma.product.upsert({
        where: { slug: product.slug },
        update: {},
        create: product,
      });
    }
  }

  if (clothingCategory) {
    const products = [
      {
        name: 'Classic T-Shirt',
        slug: 'classic-t-shirt',
        description: 'Comfortable 100% cotton t-shirt in various colors.',
        price: 24.99,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
        ]),
        stock: 200,
        featured: false,
        categoryId: clothingCategory.id,
      },
      {
        name: 'Denim Jeans',
        slug: 'denim-jeans',
        description: 'Premium quality denim jeans with perfect fit.',
        price: 79.99,
        salePrice: 59.99,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1542272604-787c3835535d',
        ]),
        stock: 75,
        featured: true,
        categoryId: clothingCategory.id,
      },
    ];

    for (const product of products) {
      await prisma.product.upsert({
        where: { slug: product.slug },
        update: {},
        create: product,
      });
    }
  }

  if (booksCategory) {
    const products = [
      {
        name: 'The Great Gatsby',
        slug: 'the-great-gatsby',
        description: 'Classic American novel by F. Scott Fitzgerald.',
        price: 14.99,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1544947950-fa07a98d237f',
        ]),
        stock: 150,
        featured: false,
        categoryId: booksCategory.id,
      },
      {
        name: '1984',
        slug: '1984',
        description: 'Dystopian social science fiction novel by George Orwell.',
        price: 16.99,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1495446815901-a7297e633e8d',
        ]),
        stock: 120,
        featured: true,
        categoryId: booksCategory.id,
      },
    ];

    for (const product of products) {
      await prisma.product.upsert({
        where: { slug: product.slug },
        update: {},
        create: product,
      });
    }
  }

  console.log('Seeding completed!');
  console.log('Admin user: admin@example.com / admin123');
  console.log('Test user: user@example.com / user123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
