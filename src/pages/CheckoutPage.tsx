import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';

const timeSlots = [
  { label: '06:00 – 08:00', available: false },
  { label: '08:00 – 10:00', available: true },
  { label: '10:00 – 12:00', available: true },
  { label: '12:00 – 14:00', available: false },
  { label: '14:00 – 16:00', available: true },
  { label: '16:00 – 18:00', available: true },
  { label: '18:00 – 20:00', available: false },
];

const getTodayDate = () => {
  const d = new Date();
  return d.toISOString().split('T')[0];
};

const getMinDate = () => getTodayDate();

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    restaurantName: '',
    contactName: '',
    phone: '',
    email: '',
    address: '',
    comment: '',
  });
  const [deliveryDate, setDeliveryDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const deliveryCost = totalAmount >= 5000 ? 0 : 500;
  const finalAmount = totalAmount + deliveryCost;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.restaurantName.trim()) e.restaurantName = 'Укажите название заведения';
    if (!form.contactName.trim()) e.contactName = 'Укажите контактное лицо';
    if (!form.phone.trim()) e.phone = 'Укажите телефон';
    if (!form.address.trim()) e.address = 'Укажите адрес доставки';
    if (!deliveryDate) e.deliveryDate = 'Выберите дату доставки';
    if (!selectedSlot) e.selectedSlot = 'Выберите время доставки';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 4000);
  };

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  if (submitted) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Заказ принят!</h2>
          <p className="text-gray-500 mb-2">
            Ваша заявка успешно отправлена. Менеджер свяжется с вами в ближайшее время.
          </p>
          <p className="text-sm text-gray-400 mb-6">
            Доставка: {deliveryDate} · {selectedSlot}
          </p>
          <p className="text-sm text-gray-400">Перенаправляем на главную...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/cart" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm mb-6">
          <ArrowLeft className="w-4 h-4" /> Вернуться в корзину
        </Link>

        <h1 className="text-2xl font-bold text-gray-900 mb-8">Оформление заказа</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact info */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h2 className="font-bold text-gray-900 mb-5">Данные заведения</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Название заведения <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.restaurantName}
                      onChange={e => handleChange('restaurantName', e.target.value)}
                      placeholder="ООО «Ресторан Берёзка»"
                      className={`w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.restaurantName ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                    />
                    {errors.restaurantName && <p className="text-red-500 text-xs mt-1">{errors.restaurantName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Контактное лицо <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.contactName}
                      onChange={e => handleChange('contactName', e.target.value)}
                      placeholder="Иван Петров"
                      className={`w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.contactName ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                    />
                    {errors.contactName && <p className="text-red-500 text-xs mt-1">{errors.contactName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Телефон <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => handleChange('phone', e.target.value)}
                      placeholder="+7 (999) 000-00-00"
                      className={`w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email <span className="text-gray-400 font-normal">(необязательно)</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => handleChange('email', e.target.value)}
                      placeholder="manager@restaurant.ru"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Адрес доставки <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={e => handleChange('address', e.target.value)}
                      placeholder="г. Москва, ул. Тверская, д. 1"
                      className={`w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.address ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Комментарий к заказу</label>
                    <textarea
                      value={form.comment}
                      onChange={e => handleChange('comment', e.target.value)}
                      rows={3}
                      placeholder="Особые пожелания к доставке, упаковке..."
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery time */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h2 className="font-bold text-gray-900 mb-1">Доставка ко времени</h2>
                <p className="text-sm text-gray-500 mb-5">Выберите удобную дату и временной интервал</p>

                <div className="grid sm:grid-cols-2 gap-4 mb-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Дата доставки <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={deliveryDate}
                      min={getMinDate()}
                      onChange={e => { setDeliveryDate(e.target.value); if (errors.deliveryDate) setErrors(prev => ({ ...prev, deliveryDate: '' })); }}
                      className={`w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.deliveryDate ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                    />
                    {errors.deliveryDate && <p className="text-red-500 text-xs mt-1">{errors.deliveryDate}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Временной интервал <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {timeSlots.map(slot => (
                      <button
                        key={slot.label}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => {
                          setSelectedSlot(slot.label);
                          if (errors.selectedSlot) setErrors(prev => ({ ...prev, selectedSlot: '' }));
                        }}
                        className={`flex items-center justify-center gap-2 py-3 px-3 rounded-lg border text-sm font-medium transition-all ${
                          !slot.available
                            ? 'border-gray-100 text-gray-300 bg-gray-50 cursor-not-allowed'
                            : selectedSlot === slot.label
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-gray-200 text-gray-700 hover:border-green-300 hover:bg-green-50'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {slot.label}
                        {!slot.available && <span className="text-xs">(занято)</span>}
                      </button>
                    ))}
                  </div>
                  {errors.selectedSlot && <p className="text-red-500 text-xs mt-2">{errors.selectedSlot}</p>}
                  <p className="text-xs text-gray-400 mt-3">
                    * Доступные интервалы зависят от загрузки склада. Серые слоты недоступны.
                  </p>
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sticky top-20">
                <h2 className="font-bold text-gray-900 mb-4">Ваш заказ</h2>

                <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                  {items.length === 0 ? (
                    <p className="text-sm text-gray-400">Корзина пуста</p>
                  ) : (
                    items.map(({ product, quantity }) => (
                      <div key={product.id} className="flex justify-between text-sm">
                        <span className="text-gray-600 truncate mr-2">{product.name} × {quantity} {product.unit}</span>
                        <span className="text-gray-900 shrink-0">{(product.price * quantity).toLocaleString('ru-RU')} ₽</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-2 mb-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Товары</span>
                    <span>{totalAmount.toLocaleString('ru-RU')} ₽</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Доставка</span>
                    <span className={deliveryCost === 0 ? 'text-green-600' : ''}>
                      {deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost} ₽`}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-100 pt-4 mb-6">
                  <span className="font-bold text-gray-900">Итого</span>
                  <span className="font-bold text-xl text-green-600">{finalAmount.toLocaleString('ru-RU')} ₽</span>
                </div>

                {deliveryDate && selectedSlot && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 text-sm text-green-700">
                    <p className="font-medium mb-0.5">Доставка запланирована:</p>
                    <p>{deliveryDate} · {selectedSlot}</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 rounded-xl transition-colors"
                >
                  <CheckCircle className="w-5 h-5" />
                  Подтвердить заказ
                </button>

                <p className="text-xs text-gray-400 text-center mt-3">
                  Без регистрации и предоплаты. Оплата при получении.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
