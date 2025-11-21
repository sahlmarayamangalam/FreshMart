import { ShoppingCart, Plus, Minus } from 'lucide-react';

export interface ProductData {
  id: string;
  name: string;
  description: string;
  price: number;
  mrp: number;
  unit: string;
  image_url: string;
  in_stock: boolean;
  category: string;
}

interface ProductCardProps {
  product: ProductData;
  quantity: number;
  onAddToCart: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
}

export default function ProductCard({
  product,
  quantity,
  onAddToCart,
  onIncrement,
  onDecrement,
}: ProductCardProps) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
            {discount}% OFF
          </span>
        )}
        {!product.in_stock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white text-lg font-semibold">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

        <div className="flex items-center space-x-2 mb-3">
          <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
          {discount > 0 && (
            <span className="text-sm text-gray-500 line-through">₹{product.mrp}</span>
          )}
          <span className="text-sm text-gray-500">/ {product.unit}</span>
        </div>

        {product.in_stock && (
          <>
            {quantity === 0 ? (
              <button
                onClick={onAddToCart}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
            ) : (
              <div className="flex items-center justify-between bg-green-600 rounded-lg">
                <button
                  onClick={onDecrement}
                  className="text-white px-4 py-2 hover:bg-green-700 rounded-l-lg transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-white font-semibold">{quantity}</span>
                <button
                  onClick={onIncrement}
                  className="text-white px-4 py-2 hover:bg-green-700 rounded-r-lg transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
