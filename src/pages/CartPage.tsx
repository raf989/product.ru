import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalAmount } = useCart();

  const deliveryCost = totalAmount >= 5000 ? 0 : 500;
  const finalAmount = totalAmount + deliveryCost;

  if (items.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-gray-300" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Корзина пуста</h1>
          <p className="text-gray-500 mb-8">Добавьте товары из каталога, чтобы оформить заказ</p>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
          >
            Перейти в каталог <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link to="/catalog" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-4">
            <ArrowLeft className="w-4 h-4" /> Продолжить покупки
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Корзина</h1>
          <p className="text-gray-500 text-sm">{items.length} позиций</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map(({ product, quantity }) => {
              const lineTotal = product.price * quantity;
              return (
                <div key={product.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link to={`/product/${product.id}`} className="font-semibold text-gray-900 hover:text-green-600 transition-colors text-sm">
                          {product.name}
                        </Link>
                        <p className="text-xs text-gray-500 mt-0.5">{product.variety}</p>
                      </div>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="text-gray-300 hover:text-red-400 transition-colors shrink-0 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity */}
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-medium text-gray-900 min-w-10 text-center">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-xs text-gray-400">{product.unit}</span>

                      {/* Price */}
                      <div className="text-right">
                        <p className="font-bold text-gray-900 text-sm">{lineTotal.toLocaleString('ru-RU')} ₽</p>
                        <p className="text-xs text-gray-400">{product.price.toLocaleString('ru-RU')} ₽ / {product.unit}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sticky top-20">
              <h2 className="font-bold text-gray-900 text-lg mb-5">Итого</h2>

              {/* Items */}
              <div className="space-y-2 mb-4">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate mr-2">{product.name} × {quantity}</span>
                    <span className="text-gray-900 shrink-0">{(product.price * quantity).toLocaleString('ru-RU')} ₽</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Товары</span>
                  <span className="font-medium text-gray-900">{totalAmount.toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Доставка</span>
                  <span className={`font-medium ${deliveryCost === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                    {deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost.toLocaleString('ru-RU')} ₽`}
                  </span>
                </div>
                {deliveryCost > 0 && (
                  <p className="text-xs text-gray-400">
                    Бесплатная доставка от 5 000 ₽ (ещё {(5000 - totalAmount).toLocaleString('ru-RU')} ₽)
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center mb-6 border-t border-gray-100 pt-4">
                <span className="font-bold text-gray-900">Итого</span>
                <span className="font-bold text-xl text-gray-900">{finalAmount.toLocaleString('ru-RU')} ₽</span>
              </div>

              <Link
                to="/checkout"
                className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Оформить заказ <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
