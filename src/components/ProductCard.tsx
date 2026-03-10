import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';

const badgeConfig = {
  hit: { label: 'Хит', className: 'bg-orange-100 text-orange-700' },
  new: { label: 'Новинка', className: 'bg-blue-100 text-blue-700' },
  low: { label: 'Мало осталось', className: 'bg-red-100 text-red-700' },
};

const statusConfig = {
  in_stock: { label: 'В наличии', className: 'text-green-600' },
  low_stock: { label: 'Мало', className: 'text-orange-500' },
  out_of_stock: { label: 'Нет в наличии', className: 'text-red-500' },
};

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart();
  const status = statusConfig[product.status];

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <span className={`absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full ${badgeConfig[product.badge].className}`}>
            {badgeConfig[product.badge].label}
          </span>
        )}
        {product.status === 'out_of_stock' && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="bg-white text-red-500 text-sm font-medium px-3 py-1 rounded-full border border-red-200">
              Нет в наличии
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-gray-400 mb-0.5">{product.category}</p>
        <h3 className="font-semibold text-gray-900 text-sm leading-tight">{product.name}</h3>
        <p className="text-xs text-gray-500 mt-0.5 mb-3">{product.variety}</p>

        <div className="flex items-end justify-between mb-3">
          <div>
            <span className="text-xl font-bold text-gray-900">{product.price.toLocaleString('ru-RU')} ₽</span>
            <span className="text-sm text-gray-400 ml-1">/ {product.unit}</span>
          </div>
          <span className={`text-xs font-medium ${status.className}`}>
            {status.label}
          </span>
        </div>

        <p className="text-xs text-gray-400 mb-3">Мин. заказ: {product.minOrder} {product.unit}</p>

        <div className="flex gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex items-center justify-center gap-1.5 flex-1 border border-gray-200 hover:border-green-400 hover:text-green-600 text-gray-600 text-sm font-medium py-2 rounded-lg transition-colors"
          >
            <Eye className="w-4 h-4" />
            Подробнее
          </Link>
          <button
            onClick={() => product.status !== 'out_of_stock' && addItem(product)}
            disabled={product.status === 'out_of_stock'}
            className="flex items-center justify-center gap-1.5 flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-200 disabled:cursor-not-allowed text-white text-sm font-medium py-2 rounded-lg transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
