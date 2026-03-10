import { Link } from 'react-router-dom';
import { Truck, Clock, MapPin, CheckCircle, ArrowRight } from 'lucide-react';

const zones = [
  { zone: 'Зона 1', area: 'В пределах МКАД', cost: 'Бесплатно от 5 000 ₽', time: '06:00 – 20:00' },
  { zone: 'Зона 2', area: 'До 10 км за МКАД', cost: '500 ₽ / Бесплатно от 10 000 ₽', time: '08:00 – 18:00' },
  { zone: 'Зона 3', area: '10–30 км за МКАД', cost: '1 000 ₽ / Бесплатно от 20 000 ₽', time: '08:00 – 16:00' },
];

const timeSlots = ['06:00–08:00', '08:00–10:00', '10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–18:00', '18:00–20:00'];

export default function DeliveryPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Доставка</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Доставляем строго в выбранный временной интервал. Удобно для ресторанов и кафе — товар приедет ровно к нужному времени.
          </p>
        </div>

        {/* Key facts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { icon: <Truck className="w-6 h-6 text-green-600" />, title: 'Доставка ко времени', desc: 'Выберите точный интервал при оформлении заказа' },
            { icon: <Clock className="w-6 h-6 text-green-600" />, title: 'Ежедневно', desc: 'Работаем 7 дней в неделю, включая праздники' },
            { icon: <MapPin className="w-6 h-6 text-green-600" />, title: 'Москва и МО', desc: 'Доставка по всей Москве и Московской области' },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-xl p-6 flex gap-4 shadow-sm">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center shrink-0">{item.icon}</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Zones table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm mb-8">
          <div className="p-6 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Зоны доставки</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50">
                  {['Зона', 'Территория', 'Стоимость', 'Время работы'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase px-6 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {zones.map(z => (
                  <tr key={z.zone} className="border-b border-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900 text-sm">{z.zone}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{z.area}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{z.cost}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{z.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Time slots */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8">
          <h2 className="font-bold text-gray-900 mb-4">Доступные временные интервалы</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {timeSlots.map(slot => (
              <div key={slot} className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700">
                <Clock className="w-4 h-4 text-green-500 shrink-0" />
                {slot}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-3">* Некоторые интервалы могут быть недоступны при высокой загрузке склада.</p>
        </div>

        {/* Conditions */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-10">
          <h2 className="font-bold text-gray-900 mb-4">Условия доставки</h2>
          <ul className="space-y-3">
            {[
              'Заказ принимается до 18:00 для доставки на следующий день',
              'Минимальная сумма заказа — 2 000 ₽',
              'Бесплатная доставка в пределах МКАД от 5 000 ₽',
              'Товар упакован в термоизолирующие контейнеры',
              'Оплата при получении (наличные или безнал)',
              'При получении возможна проверка товара и составление акта',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center">
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
          >
            Перейти к заказу <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
