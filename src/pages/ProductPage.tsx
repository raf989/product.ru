import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Plus, Minus, Clock, Truck, MapPin } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const badgeConfig = {
  hit: { label: 'Хит продаж', className: 'bg-orange-100 text-orange-700' },
  new: { label: 'Новинка', className: 'bg-blue-100 text-blue-700' },
  low: { label: 'Мало осталось', className: 'bg-red-100 text-red-700' },
};

const statusConfig = {
  in_stock: { label: 'В наличии', className: 'text-green-600 bg-green-50' },
  low_stock: { label: 'Мало на складе', className: 'text-orange-600 bg-orange-50' },
  out_of_stock: { label: 'Нет в наличии', className: 'text-red-600 bg-red-50' },
};

export default function ProductPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const product = products.find(p => p.id === Number(id));
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg mb-4">Товар не найден</p>
        <Link to="/catalog" className="text-green-600 hover:underline">Вернуться в каталог</Link>
      </div>
    );
  }

  const similar = products.filter(p => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);
  const status = statusConfig[product.status];

  const handleAddToCart = () => {
    addItem(product, Math.max(qty, product.minOrder));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-gray-700">Главная</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-gray-700">Каталог</Link>
          <span>/</span>
          <Link to={`/catalog?category=${product.categorySlug}`} className="hover:text-gray-700">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <Link to="/catalog" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-6">
          <ArrowLeft className="w-4 h-4" /> Назад в каталог
        </Link>

        {/* Main product */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-8">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative aspect-square lg:aspect-auto lg:min-h-96 bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className={`absolute top-4 left-4 text-sm font-semibold px-3 py-1 rounded-full ${badgeConfig[product.badge].className}`}>
                  {badgeConfig[product.badge].label}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="p-6 lg:p-10 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Link
                  to={`/catalog?category=${product.categorySlug}`}
                  className="text-sm text-green-600 hover:underline font-medium"
                >
                  {product.category}
                </Link>
                <span className="text-gray-300">·</span>
                <span className="text-sm text-gray-500">{product.origin}</span>
              </div>

              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">{product.name}</h1>
              <p className="text-gray-500 mb-4">{product.variety}</p>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

              {/* Status */}
              <div className="flex items-center gap-3 mb-6">
                <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium ${status.className}`}>
                  {status.label}
                </span>
                {product.status === 'in_stock' && (
                  <span className="text-sm text-gray-400">На складе: {product.stock} {product.unit}</span>
                )}
                {product.status === 'low_stock' && (
                  <span className="text-sm text-orange-500">Осталось: {product.stock} {product.unit}</span>
                )}
              </div>

              {/* Price */}
              <div className="border-t border-b border-gray-100 py-5 mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-gray-900">{product.price.toLocaleString('ru-RU')} ₽</span>
                  <span className="text-gray-400">/ {product.unit}</span>
                </div>
                <p className="text-sm text-gray-400 mt-1">Мин. заказ: {product.minOrder} {product.unit}</p>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <label className="text-sm font-medium text-gray-700">Количество:</label>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQty(q => Math.max(q - 1, product.minOrder))}
                    className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 text-center min-w-12 font-medium text-gray-900">{qty}</span>
                  <button
                    onClick={() => setQty(q => q + 1)}
                    className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-gray-400 text-sm">{product.unit}</span>
              </div>

              <div className="text-sm text-gray-500 mb-6">
                Итого: <span className="font-semibold text-gray-900">{(product.price * qty).toLocaleString('ru-RU')} ₽</span>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-auto">
                <button
                  onClick={handleAddToCart}
                  disabled={product.status === 'out_of_stock'}
                  className={`flex-1 flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl transition-all ${
                    added
                      ? 'bg-green-100 text-green-700'
                      : product.status === 'out_of_stock'
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {added ? 'Добавлено!' : 'Добавить в корзину'}
                </button>
                <Link
                  to="/checkout"
                  className="flex items-center justify-center px-6 py-3.5 border border-gray-200 hover:border-green-400 text-gray-700 font-semibold rounded-xl transition-colors"
                >
                  Заказать
                </Link>
              </div>

              {/* Delivery info */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: <Truck className="w-4 h-4 text-green-600" />, text: 'Доставка сегодня / завтра' },
                  { icon: <Clock className="w-4 h-4 text-green-600" />, text: 'Временные интервалы доступны' },
                  { icon: <MapPin className="w-4 h-4 text-green-600" />, text: 'Москва и МО' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
                    {item.icon}
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Similar products */}
        {similar.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-5">Похожие товары</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {similar.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
