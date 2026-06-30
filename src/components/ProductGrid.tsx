'use client';

import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { useState, useMemo } from 'react';

interface ProductGridProps {
  products: Product[];
  showFilter?: boolean;
  gridClass?: string;
}

export function ProductGrid({ products, showFilter = false, gridClass = '' }: ProductGridProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(products.map((p) => p.cat)))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All') {
      return products;
    }
    return products.filter((p) => p.cat === activeFilter);
  }, [products, activeFilter]);

  return (
    <>
      {showFilter && (
        <div className="filter-tabs reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-tab ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
      <div className={`product-grid ${gridClass} reveal-stagger`}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
