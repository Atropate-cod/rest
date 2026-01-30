'use client';

import { useState } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import ProductsSection from './components/ProductsSection'; // کامپوننت جدید
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">

      <main className="flex-grow">
        <HeroBanner />
        <ProductsSection /> {/* فقط یک کامپوننت */}
      </main>

    </div>
  );
}