import { useParams, Link } from 'react-router';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Star, ShoppingBag, Heart, Share2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';
import { ProductCard } from '../components/ProductCard';

export function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find(p => p.id === Number(id));
  
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl text-[#8b6f63] mb-4">Product not found</h1>
        <Link to="/products" className="text-[#d4a5a5] hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} x ${product.name} added to cart!`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link 
        to="/products" 
        className="inline-flex items-center gap-2 text-[#8b6f63] hover:text-[#d4a5a5] mb-8"
      >
        <ArrowLeft size={20} />
        Back to Products
      </Link>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div className="bg-[#fef5f1] rounded-lg aspect-square overflow-hidden relative">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <div className="absolute top-6 left-6 bg-[#d4a5a5] text-white text-sm px-4 py-2 rounded-full">
              {product.badge}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-4">
            <span className="text-sm text-[#8b6f63]/70 uppercase tracking-wider">
              {product.category}
            </span>
          </div>
          
          <h1 className="text-3xl font-serif text-[#8b6f63] mb-4">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={i < Math.floor(product.rating) ? 'fill-[#d4a5a5] text-[#d4a5a5]' : 'text-[#8b6f63]/20'}
                />
              ))}
            </div>
            <span className="text-[#8b6f63]">{product.rating}</span>
            <span className="text-[#8b6f63]/50">({product.reviews} reviews)</span>
          </div>

          <div className="text-3xl text-[#8b6f63] mb-6">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-[#8b6f63]/70 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[#8b6f63]">Quantity:</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-full bg-[#fef5f1] text-[#8b6f63] hover:bg-[#f5e6e0] transition-colors"
              >
                -
              </button>
              <span className="w-12 text-center text-[#8b6f63]">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-full bg-[#fef5f1] text-[#8b6f63] hover:bg-[#f5e6e0] transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 px-8 py-4 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag size={20} />
              Add to Cart
            </button>
            <button className="px-6 py-4 border-2 border-[#d4a5a5] text-[#d4a5a5] rounded-full hover:bg-[#d4a5a5] hover:text-white transition-colors">
              <Heart size={20} />
            </button>
            <button className="px-6 py-4 border-2 border-[#d4a5a5] text-[#d4a5a5] rounded-full hover:bg-[#d4a5a5] hover:text-white transition-colors">
              <Share2 size={20} />
            </button>
          </div>

          {/* Additional Info */}
          <div className="border-t border-[#8b6f63]/20 pt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#8b6f63]/70">SKU:</span>
              <span className="text-[#8b6f63]">RB-{product.id.toString().padStart(4, '0')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b6f63]/70">Category:</span>
              <span className="text-[#8b6f63]">{product.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8b6f63]/70">Availability:</span>
              <span className="text-green-600">In Stock</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-serif text-[#8b6f63] mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
