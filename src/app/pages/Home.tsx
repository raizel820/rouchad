import { Link } from 'react-router';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <Hero />

      {/* Promotional Banners */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sale Banner */}
          <div className="bg-[#fef5f1] rounded-lg p-8 relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-sm text-[#8b6f63]/70 mb-2">COLLECTION</p>
              <h3 className="text-2xl font-serif text-[#8b6f63] mb-4">
                SALE<br />25% OFF
              </h3>
              <p className="text-sm text-[#8b6f63]/70 mb-4">On Everything</p>
              <Link 
                to="/products" 
                className="inline-block px-6 py-2 bg-[#d4a5a5] text-white text-sm rounded-full hover:bg-[#c89a9a] transition-colors"
              >
                Shop Now
              </Link>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20">
              <ImageWithFallback
                src="makeup products gold"
                alt="Makeup"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Skincare Banner */}
          <div className="bg-[#e8f5e9] rounded-lg p-8 relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-sm text-[#8b6f63]/70 mb-2">SKINCARE</p>
              <h3 className="text-2xl font-serif text-[#8b6f63] mb-4">
                Get Upto 30% Off<br />Best Skincare Picks
              </h3>
              <Link 
                to="/products?category=Skincare" 
                className="inline-block px-6 py-2 bg-[#d4a5a5] text-white text-sm rounded-full hover:bg-[#c89a9a] transition-colors"
              >
                Discover
              </Link>
            </div>
          </div>

          {/* Health & Beauty Banner */}
          <div className="bg-[#fef5f1] rounded-lg p-8 relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-sm text-[#8b6f63]/70 mb-2">WELLNESS</p>
              <h3 className="text-2xl font-serif text-[#8b6f63] mb-4">
                Health &<br />Beauty Treatments
              </h3>
              <Link 
                to="/products" 
                className="inline-block px-6 py-2 bg-[#d4a5a5] text-white text-sm rounded-full hover:bg-[#c89a9a] transition-colors"
              >
                Explore
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-[#8b6f63] mb-2">
            Glow Naturally with Rare Beauty
          </h2>
          <div className="flex justify-center gap-6 mt-6 text-sm">
            <Link to="/products?category=Makeup" className="text-[#8b6f63] hover:text-[#d4a5a5] transition-colors">
              Makeup
            </Link>
            <Link to="/products?category=Skincare" className="text-[#8b6f63] hover:text-[#d4a5a5] transition-colors">
              Skincare
            </Link>
            <Link to="/products?category=Haircare" className="text-[#8b6f63] hover:text-[#d4a5a5] transition-colors">
              Haircare
            </Link>
            <Link to="/products?category=Perfume" className="text-[#8b6f63] hover:text-[#d4a5a5] transition-colors">
              Perfume
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link 
            to="/products" 
            className="inline-block px-8 py-3 border-2 border-[#d4a5a5] text-[#d4a5a5] rounded-full hover:bg-[#d4a5a5] hover:text-white transition-colors"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Bottom Banners */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#fef5f1] rounded-lg p-8 flex items-center gap-6">
            <div className="flex-1">
              <p className="text-sm text-[#8b6f63]/70 mb-2">COLLECTION</p>
              <h3 className="text-2xl font-serif text-[#8b6f63] mb-4">
                Super Natural Beauty
              </h3>
              <Link 
                to="/products?category=Skincare" 
                className="inline-block px-6 py-2 bg-[#d4a5a5] text-white text-sm rounded-full hover:bg-[#c89a9a] transition-colors"
              >
                Shop Now
              </Link>
            </div>
            <div className="w-40 h-40">
              <ImageWithFallback
                src="natural skincare cream jar"
                alt="Natural Beauty"
                className="w-full h-full object-cover rounded"
              />
            </div>
          </div>

          <div className="bg-[#fef5f1] rounded-lg p-8 flex items-center gap-6">
            <div className="flex-1">
              <p className="text-sm text-[#8b6f63]/70 mb-2">TOP PRODUCT</p>
              <h3 className="text-2xl font-serif text-[#8b6f63] mb-4">
                10% Off<br />Body Butter
              </h3>
              <Link 
                to="/product/7" 
                className="inline-block px-6 py-2 bg-[#d4a5a5] text-white text-sm rounded-full hover:bg-[#c89a9a] transition-colors"
              >
                Shop Now
              </Link>
            </div>
            <div className="w-40 h-40">
              <ImageWithFallback
                src="pink cosmetic bottles"
                alt="Body Butter"
                className="w-full h-full object-cover rounded"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
