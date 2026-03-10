import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import { Download, TrendingUp, ShoppingBag, Receipt, Package } from 'lucide-react';

type Period = 'day' | 'week' | 'month' | 'year' | 'custom';

const monthData = [
  { date: '01.02', amount: 18400 },
  { date: '03.02', amount: 12000 },
  { date: '05.02', amount: 22800 },
  { date: '07.02', amount: 9500 },
  { date: '09.02', amount: 31200 },
  { date: '11.02', amount: 16700 },
  { date: '13.02', amount: 24300 },
  { date: '15.02', amount: 19800 },
  { date: '17.02', amount: 28100 },
  { date: '19.02', amount: 14500 },
  { date: '21.02', amount: 33600 },
  { date: '23.02', amount: 21400 },
  { date: '25.02', amount: 17900 },
  { date: '27.02', amount: 26800 },
];

const yearData = [
  { date: 'Янв', amount: 246000 },
  { date: 'Фев', amount: 284500 },
  { date: 'Мар', amount: 312800 },
  { date: 'Апр', amount: 298100 },
  { date: 'Май', amount: 335600 },
  { date: 'Июн', amount: 289400 },
  { date: 'Июл', amount: 276300 },
  { date: 'Авг', amount: 318900 },
  { date: 'Сен', amount: 301400 },
  { date: 'Окт', amount: 345200 },
  { date: 'Ноя', amount: 298700 },
  { date: 'Дек', amount: 367100 },
];

const weekData = [
  { date: 'Пн', amount: 42300 },
  { date: 'Вт', amount: 31200 },
  { date: 'Ср', amount: 58700 },
  { date: 'Чт', amount: 44100 },
  { date: 'Пт', amount: 71200 },
  { date: 'Сб', amount: 28400 },
  { date: 'Вс', amount: 9100 },
];

const categoryData = [
  { name: 'Овощи', value: 68, color: '#16a34a' },
  { name: 'Фрукты', value: 18, color: '#4ade80' },
  { name: 'Зелень', value: 7, color: '#86efac' },
  { name: 'Ягоды', value: 4, color: '#bbf7d0' },
  { name: 'Грибы', value: 3, color: '#dcfce7' },
];

const topProducts = [
  { name: 'Картофель молодой', unit: 'кг', volume: 480, amount: 20160 },
  { name: 'Лук репчатый', unit: 'кг', volume: 320, amount: 8960 },
  { name: 'Морковь нантская', unit: 'кг', volume: 285, amount: 9975 },
  { name: 'Огурцы тепличные', unit: 'кг', volume: 210, amount: 19950 },
  { name: 'Томаты черри', unit: 'кг', volume: 145, amount: 26100 },
  { name: 'Яблоки Гала', unit: 'кг', volume: 130, amount: 11440 },
  { name: 'Апельсины Навелина', unit: 'кг', volume: 120, amount: 11400 },
  { name: 'Шампиньоны', unit: 'кг', volume: 95, amount: 19950 },
];

const kpiConfig: Record<Period, { total: string; orders: number; avg: string; positions: number; label: string }> = {
  day: { total: '38 400 ₽', orders: 3, avg: '12 800 ₽', positions: 14, label: 'Сегодня' },
  week: { total: '285 000 ₽', orders: 18, avg: '15 833 ₽', positions: 42, label: 'Эта неделя' },
  month: { total: '284 500 ₽', orders: 47, avg: '6 053 ₽', positions: 128, label: 'Февраль 2025' },
  year: { total: '3 474 000 ₽', orders: 512, avg: '6 785 ₽', positions: 1440, label: '2025 год' },
  custom: { total: '284 500 ₽', orders: 47, avg: '6 053 ₽', positions: 128, label: 'Период' },
};

const chartDataMap: Record<Period, typeof monthData> = {
  day: weekData.slice(0, 1),
  week: weekData,
  month: monthData,
  year: yearData,
  custom: monthData,
};

const formatAmount = (v: number) => `${v.toLocaleString('ru-RU')} ₽`;

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white border border-gray-200 shadow-lg rounded-lg px-4 py-2.5 text-sm">
        <p className="font-semibold text-gray-900">{label}</p>
        <p className="text-green-600 font-medium">{formatAmount(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>('month');

  const kpi = kpiConfig[period];
  const chartData = chartDataMap[period];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Сводка расходов</h1>
            <p className="text-gray-500 text-sm">Аналитика закупок · {kpi.label}</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 border border-gray-200 bg-white hover:border-green-400 text-gray-600 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              PDF
            </button>
            <button className="flex items-center gap-2 border border-gray-200 bg-white hover:border-green-400 text-gray-600 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              Excel
            </button>
          </div>
        </div>

        {/* Period selector */}
        <div className="flex gap-2 mb-8 bg-white border border-gray-100 rounded-xl p-1.5 w-fit shadow-sm">
          {([
            { key: 'day', label: 'День' },
            { key: 'week', label: 'Неделя' },
            { key: 'month', label: 'Месяц' },
            { key: 'year', label: 'Год' },
            { key: 'custom', label: 'Произвольный' },
          ] as { key: Period; label: string }[]).map(p => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                period === p.key
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { icon: <TrendingUp className="w-5 h-5 text-green-600" />, label: 'Общая сумма расходов', value: kpi.total, trend: '+12%' },
            { icon: <ShoppingBag className="w-5 h-5 text-blue-500" />, label: 'Количество заказов', value: String(kpi.orders), trend: '+8%' },
            { icon: <Receipt className="w-5 h-5 text-orange-500" />, label: 'Средний чек', value: kpi.avg, trend: '+3%' },
            { icon: <Package className="w-5 h-5 text-purple-500" />, label: 'Закупленных позиций', value: String(kpi.positions), trend: '+15%' },
          ].map((kpiItem, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                  {kpiItem.icon}
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  {kpiItem.trend}
                </span>
              </div>
              <p className="text-xl font-bold text-gray-900 mb-1">{kpiItem.value}</p>
              <p className="text-xs text-gray-500">{kpiItem.label}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Area chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-1">Динамика расходов</h2>
            <p className="text-sm text-gray-400 mb-5">{kpi.label}</p>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={v => `${(v / 1000).toFixed(0)}к`} tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="amount" stroke="#16a34a" strokeWidth={2.5} fill="url(#colorAmt)" dot={false} activeDot={{ r: 5, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-1">По категориям</h2>
            <p className="text-sm text-gray-400 mb-2">Структура расходов</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={2}>
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, '']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {categoryData.map(cat => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="text-gray-600">{cat.name}</span>
                  </div>
                  <span className="font-medium text-gray-900">{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top products table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Топ закупаемых товаров</h2>
            <p className="text-sm text-gray-400">{kpi.label} · по сумме закупки</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-6 py-3">#</th>
                  <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-6 py-3">Товар</th>
                  <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wide px-6 py-3">Объём</th>
                  <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wide px-6 py-3">Сумма</th>
                  <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wide px-6 py-3">Доля</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => {
                  const totalAmt = topProducts.reduce((s, p) => s + p.amount, 0);
                  const share = Math.round((product.amount / totalAmt) * 100);
                  return (
                    <tr key={product.name} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-400 font-medium">{index + 1}</td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-gray-900 text-sm">{product.name}</span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm text-gray-600">
                        {product.volume} {product.unit}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                        {product.amount.toLocaleString('ru-RU')} ₽
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 rounded-full" style={{ width: `${share}%` }}></div>
                          </div>
                          <span className="text-sm text-gray-500 w-8 text-right">{share}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
