import { Link } from 'react-router';


export function Hero() {
  return (
    <div className="relative bg-[#fef5f1] overflow-hidden">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-sm text-[#8b6f63]/70 uppercase tracking-wider">
              Radiance More Than A Season
            </p>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-serif text-[#8b6f63] leading-tight">
              Let Beauty Be<br />What You Feel
            </h1>
            <p className="text-[#8b6f63]/70 max-w-md">
              Discover our collection of premium cosmetics designed to enhance your natural beauty and confidence.
            </p>
            <Link 
              to="/products"
              className="inline-block px-8 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
            >
              Shop Now
            </Link>
          </div>
          <div className="relative">
            <img 
              src="/images/hero.png"
              alt="Rare Beauty Cosmetics" 
              className="w-full rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}