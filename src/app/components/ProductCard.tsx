import { ShoppingBag, Star } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';
import { Link } from 'react-router';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="relative aspect-square bg-[#fef5f1] overflow-hidden">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.badge && (
            <div className="absolute top-3 left-3 bg-[#d4a5a5] text-white text-xs px-3 py-1 rounded-full">
              {product.badge}
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="text-[#8b6f63] mb-1 line-clamp-1">{product.name}</h3>
          <div className="flex items-center gap-1 mb-2">
            <Star size={14} className="fill-[#d4a5a5] text-[#d4a5a5]" />
            <span className="text-sm text-[#8b6f63]">{product.rating}</span>
            <span className="text-xs text-[#8b6f63]/50">({product.reviews})</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg text-[#8b6f63]">${product.price.toFixed(2)}</span>
            <button
              onClick={handleAddToCart}
              className="px-4 py-2 bg-[#d4a5a5] text-white text-sm rounded-full hover:bg-[#c89a9a] transition-colors flex items-center gap-2"
            >
              <ShoppingBag size={16} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
