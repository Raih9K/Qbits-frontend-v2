import { useState, useMemo } from 'react';
import { SlidersHorizontal, ShoppingBag, Check, RotateCcw, Search, Star, ArrowUpRight, Heart, X } from 'lucide-react';

const ASSET_PREFIX = 'https://www.figma.com/api/mcp/asset/474578e3-aaa1-4a7d-9aa5-44fe90f98de0';

const PRODUCTS = [
  {
    id: 'lania-mx2',
    name: 'Qbits Lania MX2',
    model: 'lania-mx2',
    category: 'Mini PC',
    badge: 'Flagship',
    rating: '4.9',
    image: "/images/qb-8f89178a45.webp",
    tags: ['Ryzen™ 7 4800H', '16GB DDR4', '512GB NVMe'],
    price: 58500,
    oldPrice: 62000,
  },
  {
    id: 'lania-x1',
    name: 'Qbits Lania X1',
    model: 'lania-x1',
    category: 'Mini PC',
    badge: '11th Gen',
    rating: '4.8',
    image: "/images/qb-db745a3cd9.webp",
    tags: ['Core™ 11th Gen', '16GB RAM', 'Wi-Fi 6'],
    price: 52000,
  },
  {
    id: 'lania-dx2',
    name: 'Qbits Lania DX2',
    model: 'lania-dx2',
    category: 'Mini PC',
    badge: '12th Gen',
    rating: '4.9',
    image: "/images/qb-77f01e0b14.webp",
    tags: ['Core™ 12th Gen', '1TB NVMe', 'Dual 4K'],
    price: 64000,
  },
  {
    id: 'lania-r4',
    name: 'Qbits Lania R4',
    model: 'lania-r4',
    category: 'Mini PC',
    badge: 'Ryzen 7',
    rating: '4.8',
    image: "/images/qb-ca1960d2f9.webp",
    tags: ['Ryzen™ 7', 'Radeon™ GPU', 'Metal Body'],
    price: 55000,
  },
  {
    id: 'sigma-15',
    name: 'Qbits Sigma 15',
    model: 'sigma-15',
    category: 'Laptop',
    badge: '15.6" FHD',
    rating: '4.9',
    image: "/images/qb-a923d55edc.webp",
    tags: ['15.6" IPS', '16GB RAM', 'Unibody'],
    price: 69500,
  },
  {
    id: 'sigma-x2',
    name: 'Qbits Sigma X2',
    model: 'sigma-x2',
    category: 'Laptop',
    badge: '12th Gen',
    rating: '5.0',
    image: "/images/qb-556dd41c0e.webp",
    tags: ['16.0" QHD+', '12th Gen', '1TB SSD'],
    price: 84000,
    oldPrice: 89000,
  },
];

export function ShopPage({ onAddToCart, onSelectProduct, favorites = [], onToggleFavorite }) {
  const [category, setCategory] = useState('All');
  const [selectedModels, setSelectedModels] = useState([]);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [addedId, setAddedId] = useState(null);

  const toggleModel = (model) => {
    setSelectedModels((prev) =>
      prev.includes(model) ? prev.filter((m) => m !== model) : [...prev, model]
    );
  };

  const resetFilters = () => {
    setCategory('All');
    setSelectedModels([]);
    setMaxPrice(100000);
    setSearch('');
    setSortBy('featured');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (selectedModels.length > 0 && !selectedModels.includes(p.model)) return false;
      if (p.price > maxPrice) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.tags.some((t) => t.toLowerCase().includes(q))) {
        return false;
      }
      return true;
    });
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, selectedModels, maxPrice, search, sortBy]);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const activeFilterCount =
    (category !== 'All' ? 1 : 0) + selectedModels.length + (maxPrice < 100000 ? 1 : 0);

  const filterPanelBody = (
    <>
      {/* Category */}
      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          Category
        </p>
        <div className="space-y-1.5">
          {['All', 'Mini PC', 'Laptop'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs transition-all cursor-pointer ${
                category === cat
                  ? 'bg-[#2699fb] font-semibold text-white shadow-md shadow-[#2699fb]/20'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <span>{cat}</span>
              <span className={`text-[11px] ${category === cat ? 'text-white/80' : 'text-zinc-500'}`}>
                {cat === 'All'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Models */}
      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
          Models
        </p>
        <div className="space-y-2.5">
          {PRODUCTS.map((p) => (
            <label
              key={p.model}
              className="flex cursor-pointer items-center gap-2.5 text-xs text-zinc-300 hover:text-white"
            >
              <input
                type="checkbox"
                checked={selectedModels.includes(p.model)}
                onChange={() => toggleModel(p.model)}
                className="h-3.5 w-3.5 rounded border-white/20 bg-transparent accent-[#2699fb]"
              />
              <span>{p.name.replace('Qbits ', '')}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Max Price
          </p>
          <span className="text-xs font-semibold text-[#2699fb]">
            ৳{maxPrice.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min={45000}
          max={100000}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#2699fb] cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-[11px] text-zinc-500">
          <span>৳45,000</span>
          <span>৳100,000</span>
        </div>
      </div>
    </>
  );

  const handleAdd = (e, product) => {
    e.stopPropagation();
    onAddToCart?.({
      id: product.id,
      name: product.name,
      variant: product.specs || product.category,
      color: 'Space Black',
      swatch: 'bg-zinc-900 border-zinc-600',
      price: product.price,
      image: product.image,
      qty: 1,
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="w-full bg-black text-white">
      {/* Subtle Ambient Shop Banner */}
      <div className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(38,153,251,0.16),transparent_65%)]">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-4 py-12 sm:px-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
              Qbits Official Store
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
              Shop Qbits
            </h1>
            <p className="mt-2 max-w-xl text-sm text-zinc-400">
              Precision-engineered Mini PCs and Laptops built for creators, developers, and modern teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search models or specs..."
                className="w-56 rounded-full border border-white/15 bg-white/5 py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#2699fb]"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-white/15 bg-zinc-950 px-4 py-2 text-xs text-white outline-none focus:border-[#2699fb]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="mx-auto max-w-[1280px] px-4 py-8 sm:py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:block liquid-glass space-y-6 rounded-3xl p-6 lg:col-span-3 lg:h-fit lg:sticky lg:top-20">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <SlidersHorizontal className="h-4 w-4 text-[#2699fb]" />
                <span>Filters</span>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
            {filterPanelBody}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="mb-5 flex items-center justify-between gap-3 text-xs text-zinc-500">
              <span>
                Showing <strong className="text-white">{filtered.length}</strong> of {PRODUCTS.length} products
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#2699fb]" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-[#2699fb] px-1.5 py-0.5 text-[10px] font-bold text-white leading-none">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-zinc-950/50 py-24 text-center">
                <p className="text-sm text-zinc-400">No products match your current filters.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-full bg-[#2699fb] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
                {filtered.map((product) => {
                  const isAdded = addedId === product.id;
                  return (
                    <div
                      key={product.id}
                      onClick={() => onSelectProduct?.(product)}
                      className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/60 to-zinc-950 p-3 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2699fb]/50 hover:shadow-[0_20px_50px_rgba(38,153,251,0.12)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="rounded-full border border-white/10 bg-white/5 px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-medium text-zinc-300 truncate max-w-[82px] sm:max-w-none">
                            {product.badge}
                          </span>
                          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
                            <span className="flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-xs text-amber-400">
                              <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-amber-400" />
                              <span className="text-zinc-300">{product.rating}</span>
                            </span>
                            <button
                              type="button"
                              aria-label="Toggle favorite"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavorite?.(product);
                              }}
                              className="rounded-full p-0.5 sm:p-1 text-zinc-400 hover:text-rose-500 cursor-pointer"
                            >
                              <Heart
                                className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                                  favorites.some((f) => f.id === product.id)
                                    ? 'fill-rose-500 text-rose-500'
                                    : ''
                                }`}
                              />
                            </button>
                          </div>
                        </div>

                        <div className="my-3 sm:my-5 flex h-28 sm:h-44 items-center justify-center rounded-xl sm:rounded-2xl bg-[radial-gradient(circle_at_center,rgba(38,153,251,0.14),transparent_70%)] p-2 sm:p-4">
                          <img loading="lazy" decoding="async"
                            src={product.image}
                            alt={product.name}
                            className="max-h-24 sm:max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                          <div className="min-w-0">
                            <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#2699fb] truncate">
                              {product.category}
                            </p>
                            <h2 className="mt-0.5 text-sm sm:text-lg font-bold text-white group-hover:text-[#2699fb] transition-colors line-clamp-2">
                              {product.name}
                            </h2>
                          </div>
                          <ArrowUpRight className="hidden sm:block h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                        </div>

                        <div className="mt-2 sm:mt-3 hidden sm:flex flex-wrap gap-1.5">
                          {product.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-white/[0.04] px-2 py-1 text-[10px] text-zinc-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 border-t border-white/10 pt-3 sm:pt-4">
                        <div className="min-w-0">
                          <span className="text-sm sm:text-lg font-bold text-white">
                            ৳{product.price.toLocaleString()}
                          </span>
                          {product.oldPrice && (
                            <span className="ml-1.5 sm:ml-2 text-[10px] sm:text-xs text-zinc-500 line-through">
                              ৳{product.oldPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => handleAdd(e, product)}
                          className={`flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                            isAdded
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#2699fb] text-white hover:bg-[#1a85e0] active:scale-95'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Added
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="h-3.5 w-3.5" />
                              Add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Left-to-Right Slide-Over Filter Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileFiltersOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setMobileFiltersOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />
        <aside
          className={`relative z-10 flex h-full w-[82%] max-w-[340px] flex-col bg-zinc-950 border-r border-white/10 shadow-2xl transition-transform duration-300 ease-out ${
            mobileFiltersOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <SlidersHorizontal className="h-4 w-4 text-[#2699fb]" />
              <span>Filters</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-full p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6">{filterPanelBody}</div>

          <div className="border-t border-white/10 p-4">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              style={{ color: '#ffffff' }}
              className="w-full rounded-full bg-[#2699fb] py-2.5 text-xs font-semibold text-white hover:bg-[#1a85e0] cursor-pointer"
            >
              Show {filtered.length} Products
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
