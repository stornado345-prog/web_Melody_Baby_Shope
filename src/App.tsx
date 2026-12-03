import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Categories } from './components/Categories';
import { Contact } from './components/Contact';
import { FeaturedPromo } from './components/FeaturedPromo';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InstagramGallery } from './components/InstagramGallery';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { Testimonials } from './components/Testimonials';
import { WhyChooseUs } from './components/WhyChooseUs';
import type { CategoryId, ProductItem } from './data/products';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FAF4EB] text-[#007CBE]">
        <Navbar />
        <main>
          <Hero />
          <Categories
            activeCategory={activeCategory}
            onSelectCategory={(categoryId) => setActiveCategory(categoryId)}
          />
          <ProductCatalog
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProduct={setSelectedProduct}
          />
          <FeaturedPromo onExploreCollection={() => setActiveCategory('all')} />
          <WhyChooseUs />
          <About />
          <InstagramGallery />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      </div>
    </MotionConfig>
  );
}
