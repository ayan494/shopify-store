'use client';

import { PRODUCTS } from '@/data';
import { ProductGrid } from '../ProductGrid';

export function BestsellersSection() {
  return (
    <section id="bestsellers" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">
            <span className="dot"></span> Trending Now
          </span>
          <h2>Best sellers, ranked by athletes</h2>
          <p>Filter by category to find your next favorite.</p>
        </div>
        <ProductGrid products={PRODUCTS} showFilter={true} gridClass="bestsellers" />
      </div>
    </section>
  );
}
