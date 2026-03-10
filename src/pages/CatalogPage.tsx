import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useSearchParams } from 'react-router-dom';

const PAGE_SIZE = 12;

export default function CatalogPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState(500);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return products.filter(p => {
      if (search && !`${p.name} ${p.variety}`.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedCategory && p.categorySlug !== selectedCategory) return false;
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (unitFilter !== 'all' && p.unit !== unitFilter) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
  }, [search, selectedCategory, statusFilter, unitFilter, maxPrice]);

  const paginated = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = paginated.length < filtered.length;

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setStatusFilter('all');
    setUnitFilter('all');
    setMaxPrice(500);
    setPage(1);
  };

  const activeFilterCount = [
    selectedCategory !== '',
    statusFilter !== 'all',
    unitFilter !== 'all',
    maxPrice < 500,
  ].filter(Boolean).length;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Каталог товаров</h1>
          <p className="text-gray-500 text-sm">{filtered.length} позиций</p>
        </div>

        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-60 shrink-0">
            <FilterPanel
              search={search} setSearch={setSearch}
              selectedCategory={selectedCategory} setSelectedCategory={v => { setSelectedCategory(v); setPage(1); }}
              statusFilter={statusFilter} setStatusFilter={v => { setStatusFilter(v); setPage(1); }}
              unitFilter={unitFilter} setUnitFilter={v => { setUnitFilter(v); setPage(1); }}
              maxPrice={maxPrice} setMaxPrice={v => { setMaxPrice(v); setPage(1); }}
              onReset={resetFilters}
              activeCount={activeFilterCount}
            />
          </aside>

          {/* Main */}
          <div className="flex-1">
            {/* Mobile filter toggle + search */}
            <div className="lg:hidden flex gap-2 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:border-green-400 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Фильтры
                {activeFilterCount > 0 && (
                  <span className="bg-green-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{activeFilterCount}</span>
                )}
              </button>
            </div>

            {/* Mobile filter panel */}
            {showFilters && (
              <div className="lg:hidden mb-4 bg-white rounded-xl border border-gray-200 p-4">
                <FilterPanel
                  search={search} setSearch={setSearch}
                  selectedCategory={selectedCategory} setSelectedCategory={v => { setSelectedCategory(v); setPage(1); }}
                  statusFilter={statusFilter} setStatusFilter={v => { setStatusFilter(v); setPage(1); }}
                  unitFilter={unitFilter} setUnitFilter={v => { setUnitFilter(v); setPage(1); }}
                  maxPrice={maxPrice} setMaxPrice={v => { setMaxPrice(v); setPage(1); }}
                  onReset={resetFilters}
                  activeCount={activeFilterCount}
                />
              </div>
            )}

            {/* Results */}
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-4">Ничего не найдено</p>
                <button onClick={resetFilters} className="text-green-600 hover:underline text-sm">Сбросить фильтры</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {paginated.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                {hasMore && (
                  <div className="mt-8 text-center">
                    <button
                      onClick={() => setPage(prev => prev + 1)}
                      className="inline-flex items-center gap-2 border border-gray-200 hover:border-green-400 hover:text-green-600 text-gray-600 font-medium px-8 py-3 rounded-xl transition-colors bg-white"
                    >
                      Показать ещё <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {!hasMore && filtered.length > 0 && (
                  <p className="text-center text-gray-400 text-sm mt-8">Все товары загружены</p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface FilterPanelProps {
  search: string; setSearch: (v: string) => void;
  selectedCategory: string; setSelectedCategory: (v: string) => void;
  statusFilter: string; setStatusFilter: (v: string) => void;
  unitFilter: string; setUnitFilter: (v: string) => void;
  maxPrice: number; setMaxPrice: (v: number) => void;
  onReset: () => void;
  activeCount: number;
}

function FilterPanel({ search, setSearch, selectedCategory, setSelectedCategory, statusFilter, setStatusFilter, unitFilter, setUnitFilter, maxPrice, setMaxPrice, onReset, activeCount }: FilterPanelProps) {
  return (
    <div className="space-y-5">
      {/* Search */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Поиск</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Название товара..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-8 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Категория</label>
        <div className="space-y-1">
          <button
            onClick={() => setSelectedCategory('')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === '' ? 'bg-green-50 text-green-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Все категории
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${selectedCategory === cat.id ? 'bg-green-50 text-green-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <span className="flex items-center gap-2">
                <span>{cat.icon}</span> {cat.name}
              </span>
              <span className="text-xs text-gray-400">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Наличие</label>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
        >
          <option value="all">Все</option>
          <option value="in_stock">В наличии</option>
          <option value="low_stock">Мало осталось</option>
          <option value="out_of_stock">Нет в наличии</option>
        </select>
      </div>

      {/* Unit */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Единица измерения</label>
        <select
          value={unitFilter}
          onChange={e => setUnitFilter(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
        >
          <option value="all">Все</option>
          <option value="кг">Килограмм (кг)</option>
          <option value="ящик">Ящик</option>
          <option value="коробка">Коробка</option>
          <option value="пучок">Пучок</option>
        </select>
      </div>

      {/* Price */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Макс. цена: до {maxPrice} ₽
        </label>
        <input
          type="range"
          min={20}
          max={500}
          step={10}
          value={maxPrice}
          onChange={e => setMaxPrice(Number(e.target.value))}
          className="w-full accent-green-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>20 ₽</span>
          <span>500 ₽</span>
        </div>
      </div>

      {/* Reset */}
      {activeCount > 0 && (
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-500 hover:bg-red-50 text-sm font-medium py-2.5 rounded-lg transition-colors"
        >
          <X className="w-4 h-4" />
          Сбросить фильтры ({activeCount})
        </button>
      )}
    </div>
  );
}
