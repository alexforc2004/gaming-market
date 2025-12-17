import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/product/ProductCard';
import Link from 'next/link';

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; search?: string }>;
}

async function getProducts(category?: string, search?: string) {
  const where: any = {};

  if (category) {
    where.category = { slug: category };
  }

  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ];
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      category: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return products.map((product) => ({
    ...product,
    images: JSON.parse(product.images || '[]'),
  }));
}

async function getCategories() {
  return prisma.category.findMany({
    orderBy: {
      name: 'asc',
    },
  });
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const { category, search } = params;
  
  const [products, categories] = await Promise.all([
    getProducts(category, search),
    getCategories(),
  ]);

  const activeCategory = categories.find((cat) => cat.slug === category);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {activeCategory ? activeCategory.name : search ? `Search: "${search}"` : 'All Products'}
          </h1>
          {activeCategory?.description && (
            <p className="text-gray-600">{activeCategory.description}</p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Categories Filter */}
          <aside className="lg:w-64">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Categories</h2>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/products"
                    className={`block py-2 px-3 rounded-md transition ${
                      !category
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    All Products
                  </Link>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className={`block py-2 px-3 rounded-md transition ${
                        category === cat.slug
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {products.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg">No products found.</p>
              </div>
            ) : (
              <>
                <div className="mb-4 text-gray-600">
                  {products.length} {products.length === 1 ? 'product' : 'products'} found
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
