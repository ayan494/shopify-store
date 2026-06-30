'use client';

import { PRODUCTS } from '@/data';
import { ProductGrid } from '../ProductGrid';

export function FeaturedSection() {
  const featured = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2], PRODUCTS[4]];

  return (
    <section id="featured" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">
            <span className="dot"></span> Featured
          </span>
          <h2>This week's lineup</h2>
          <p>The four pieces our athletes reach for most. Limited stock on most sizes.</p>
        </div>
        <ProductGrid products={featured} />
      </div>
    </section>
  );
}
