import { useState, useMemo } from 'react';
import {
  ShoppingBag,
  Check,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronRight,
  Plus,
  Package,
  Heart,
  Ticket,
} from 'lucide-react';

const ASSET_PREFIX = 'https://www.figma.com/api/mcp/asset/474578e3-aaa1-4a7d-9aa5-44fe90f98de0';

const GALLERY = [
  "/images/qb-8f89178a45.webp",
  "/images/qb-db745a3cd9.webp",
  "/images/qb-77f01e0b14.webp",
  "/images/qb-ca1960d2f9.webp",
];

const VARIANTS = [
  { id: '16-512', label: '16GB DDR4 • 512GB NVMe', price: 58500, oldPrice: 62000 },
  { id: '32-1tb', label: '32GB DDR4 • 1TB NVMe', price: 66500, oldPrice: 71000 },
  { id: '32-2tb', label: '32GB DDR4 • 2TB NVMe', price: 74900, oldPrice: 79900 },
];

const FINISHES = [
  { id: 'black', label: 'Space Black', swatch: 'bg-zinc-900 border-zinc-600' },
  { id: 'silver', label: 'Arctic Silver', swatch: 'bg-zinc-300 border-zinc-400' },
];

const BUNDLE_ADDONS = [
  {
    id: 'monitor',
    name: 'Qbits 27" 4K IPS Pro Monitor',
    desc: '99% sRGB • USB-C Display • Ultra-thin bezel',
    price: 28500,
    discount: 3500,
    image: "/images/qb-556dd41c0e.webp",
  },
  {
    id: 'keyboard',
    name: 'Qbits Wireless Mechanical Combo',
    desc: 'Low-profile tactile switches + silent mouse',
    price: 4200,
    discount: 1200,
    image: "/images/qb-a923d55edc.webp",
  },
  {
    id: 'hub',
    name: 'Qbits 7-in-1 USB-C Hub',
    desc: '4K HDMI • 100W PD • SD/TF Reader',
    price: 2800,
    discount: 800,
    image: "/images/qb-db745a3cd9.webp",
  },
];

const SUGGESTIONS = [
  {
    id: 'lania-dx2',
    name: 'Qbits Lania DX2',
    category: 'Mini PC',
    image: "/images/qb-77f01e0b14.webp",
    specs: 'Intel® Core™ 12th Gen • 16GB RAM • 1TB NVMe',
    price: 64000,
  },
  {
    id: 'lania-x1',
    name: 'Qbits Lania X1',
    category: 'Mini PC',
    image: "/images/qb-db745a3cd9.webp",
    specs: 'Intel® Core™ 11th Gen • 16GB RAM • Wi-Fi 6',
    price: 52000,
  },
  {
    id: 'sigma-15',
    name: 'Qbits Sigma 15',
    category: 'Laptop',
    image: "/images/qb-a923d55edc.webp",
    specs: '15.6" FHD IPS • 16GB RAM • Aluminum Unibody',
    price: 69500,
  },
  {
    id: 'sigma-x2',
    name: 'Qbits Sigma X2',
    category: 'Laptop',
    image: "/images/qb-556dd41c0e.webp",
    specs: '16.0" QHD+ • Intel® 12th Gen • 1TB NVMe SSD',
    price: 84000,
  },
];

export function ProductDetailsPage({
  product,
  onNavigate,
  onAddToCart,
  onSelectProduct,
  favorites = [],
  onToggleFavorite,
  collectedCoupons = [],
}) {
  const currentProduct = product || {
    id: 'lania-mx2',
    name: 'Qbits Lania MX2 Mini PC',
    category: 'Mini PC',
    image: GALLERY[0],
  };
  const isFav = favorites.some((f) => f.id === currentProduct.id);
  const [selectedImg, setSelectedImg] = useState(product?.image || GALLERY[0]);
  const [variant, setVariant] = useState(VARIANTS[0]);
  const [finish, setFinish] = useState(FINISHES[0]);
  const [qty, setQty] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState(['monitor', 'keyboard']);
  const [activeTab, setActiveTab] = useState('overview');
  const [added, setAdded] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  const title = product?.name || 'Qbits Lania MX2 Mini PC';
  const category = product?.category || 'Mini PC';

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const DEFAULT_COUPONS = [
    { code: 'QBITS10', type: 'percent', value: 10, label: '10% OFF' },
    { code: 'SAVE2000', type: 'flat', value: 2000, label: '৳2,000 OFF' },
    { code: 'NEWUSER500', type: 'flat', value: 500, label: '৳500 OFF' },
  ];

  const suggestions = collectedCoupons.length > 0 ? collectedCoupons : DEFAULT_COUPONS;

  const applyCode = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    const match = [...collectedCoupons, ...DEFAULT_COUPONS].find((c) => c.code === code);
    if (match) {
      setCouponCode(match.code);
      setAppliedCoupon(match);
      setCouponError('');
    } else {
      setAppliedCoupon(null);
      setCouponError('Invalid code. Try QBITS10, SAVE2000 or NEWUSER500');
    }
  };

  const applyCoupon = (e) => {
    e.preventDefault();
    applyCode(couponCode);
  };

  const bundleSummary = useMemo(() => {
    const addons = BUNDLE_ADDONS.filter((a) => selectedAddons.includes(a.id));
    const addonsPrice = addons.reduce((sum, a) => sum + a.price, 0);
    const savings = addons.reduce((sum, a) => sum + a.discount, 0);
    const subtotal = variant.price + addonsPrice - savings;
    const couponDiscount = appliedCoupon
      ? appliedCoupon.type === 'percent'
        ? Math.round((subtotal * appliedCoupon.value) / 100)
        : appliedCoupon.value
      : 0;
    return {
      total: Math.max(0, subtotal - couponDiscount),
      savings: savings + couponDiscount,
      couponDiscount,
      count: 1 + addons.length,
    };
  }, [variant, selectedAddons, appliedCoupon]);

  const handleAdd = () => {
    onAddToCart?.({
      id: currentProduct.id,
      name: title,
      variant: variant.label,
      color: finish.label,
      swatch: finish.swatch,
      price: variant.price,
      image: selectedImg || currentProduct.image,
      qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleAddBundle = () => {
    onAddToCart?.({
      id: currentProduct.id,
      name: title,
      variant: variant.label,
      color: finish.label,
      swatch: finish.swatch,
      price: variant.price,
      image: selectedImg || currentProduct.image,
      qty: 1,
    });
    BUNDLE_ADDONS.filter((a) => selectedAddons.includes(a.id)).forEach((addon) => {
      onAddToCart?.({
        id: addon.id,
        name: addon.name,
        variant: 'Bundle Add-on',
        color: 'Default',
        price: addon.price - addon.discount,
        image: addon.image,
        qty: 1,
      });
    });
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 1800);
  };

  return (
    <div className="w-full bg-black text-white">
      <section className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:py-12 sm:px-8 overflow-x-hidden">
        {/* Breadcrumb */}
        <nav className="mb-5 sm:mb-8 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <button type="button" onClick={() => onNavigate?.('home')} className="hover:text-white cursor-pointer">
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button type="button" onClick={() => onNavigate?.('shop')} className="hover:text-white cursor-pointer">
            Shop
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>{category}</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-zinc-200">{title}</span>
        </nav>

        {/* Main Product Grid */}
        <div className="grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-12">
          {/* Left: Gallery */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-6">
            <div className="relative flex h-[280px] sm:h-[380px] lg:h-[430px] items-center justify-center overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(38,153,251,0.18),rgba(9,9,11,0.95)_70%)] p-4 sm:p-8">
              <img loading="lazy" decoding="async"
                src={selectedImg}
                alt={title}
                className="relative z-10 max-h-56 sm:max-h-72 lg:max-h-80 w-auto object-contain drop-shadow-[0_24px_48px_rgba(38,153,251,0.22)] transition-all duration-300"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {GALLERY.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImg(img)}
                  className={`flex h-14 sm:h-20 items-center justify-center rounded-xl sm:rounded-2xl border bg-zinc-950 p-1.5 sm:p-2 transition-all cursor-pointer ${
                    selectedImg === img
                      ? 'border-[#2699fb] shadow-md shadow-[#2699fb]/20'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img loading="lazy" decoding="async" src={img} alt="" className="max-h-14 w-auto object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info & Actions */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#2699fb]/15 px-3 py-1 text-xs font-medium text-[#2699fb]">
                  In Stock • Ready to Ship
                </span>
                <div className="flex items-center gap-1 text-xs text-amber-400">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  <span className="font-semibold text-white">4.9</span>
                  <span className="text-zinc-500">(128 reviews)</span>
                </div>
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {product?.specs ||
                  'AMD Ryzen™ 7 4800H Octa-Core Processor • AMD Radeon™ Graphics • Dual-Band Wi-Fi 6 • Dual HDMI + DisplayPort'}
              </p>
            </div>

            <div className="flex items-baseline gap-4 border-y border-white/10 py-5">
              <p className="text-3xl font-bold text-white">৳{variant.price.toLocaleString()}</p>
              <p className="text-base text-zinc-500 line-through">৳{variant.oldPrice.toLocaleString()}</p>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                Save ৳{(variant.oldPrice - variant.price).toLocaleString()}
              </span>
            </div>

            {/* Finish */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Finish: <span className="text-white">{finish.label}</span>
              </p>
              <div className="flex items-center gap-3">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinish(f)}
                    aria-label={f.label}
                    className={`h-8 w-8 rounded-full border-2 transition-all cursor-pointer ${f.swatch} ${
                      finish.id === f.id ? 'ring-2 ring-[#2699fb] ring-offset-2 ring-offset-black' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Configuration */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Memory &amp; Storage
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {VARIANTS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                      variant.id === v.id
                        ? 'border-[#2699fb] bg-[#2699fb]/10 shadow-md shadow-[#2699fb]/10'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <p className="text-xs font-medium text-white">{v.label}</p>
                    <p className="mt-1 text-xs font-semibold text-[#2699fb]">৳{v.price.toLocaleString()}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & CTA */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <div className="flex items-center rounded-full border border-white/15 bg-white/5 px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-sm text-zinc-300 hover:text-white cursor-pointer"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-1.5 text-sm text-zinc-300 hover:text-white cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-full px-5 sm:px-8 py-3.5 text-sm font-semibold transition-all cursor-pointer ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#2699fb] text-white shadow-lg shadow-[#2699fb]/25 hover:bg-[#1a85e0] active:scale-95'
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </>
                )}
              </button>

              <button
                type="button"
                aria-label="Add to favorites"
                onClick={() => onToggleFavorite?.(currentProduct)}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all cursor-pointer ${
                  isFav
                    ? 'border-rose-500/50 bg-rose-500/10 text-rose-500'
                    : 'border-white/15 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <Heart className={`h-5 w-5 ${isFav ? 'fill-rose-500' : ''}`} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5 sm:gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 sm:p-4 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-[#2699fb]" />
                <span>Express Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#2699fb]" />
                <span>2-Year Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4 shrink-0 text-[#2699fb]" />
                <span>7-Day Easy Return</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bundle Section */}
        <div className="mt-12 sm:mt-20 rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/60 to-zinc-950 p-4 sm:p-10">
          <div className="mb-6 sm:mb-8 flex flex-col justify-between gap-3 sm:gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
                <Package className="h-4 w-4" />
                <span>Complete Your Workstation</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Frequently Bought Together
              </h2>
            </div>
            {bundleSummary.savings > 0 && (
              <span className="w-fit rounded-full bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-400">
                Bundle Savings: ৳{bundleSummary.savings.toLocaleString()}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:gap-8 lg:grid-cols-12">
            {/* Bundle Items */}
            <div className="space-y-3 lg:col-span-8">
              {/* Base Product */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#2699fb]/40 bg-[#2699fb]/5 p-3 sm:p-4">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <img loading="lazy" decoding="async" src={selectedImg} alt={title} className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-xl bg-black object-contain p-1.5" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-white truncate">{title} ({variant.label})</p>
                    <p className="text-xs text-zinc-400">Main Device • {finish.label}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-white">৳{variant.price.toLocaleString()}</span>
              </div>

              {/* Selectable Add-ons */}
              {BUNDLE_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all ${
                      checked
                        ? 'border-white/25 bg-white/[0.04]'
                        : 'border-white/10 bg-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="h-4 w-4 rounded accent-[#2699fb]"
                      />
                      <img loading="lazy" decoding="async" src={addon.image} alt={addon.name} className="h-12 w-12 rounded-xl bg-black object-contain p-1" />
                      <div>
                        <p className="text-sm font-medium text-white">{addon.name}</p>
                        <p className="text-xs text-zinc-400">{addon.desc}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">
                        +৳{(addon.price - addon.discount).toLocaleString()}
                      </p>
                      <p className="text-[11px] text-zinc-500 line-through">
                        ৳{addon.price.toLocaleString()}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Bundle Summary Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/70 p-6 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Bundle Summary ({bundleSummary.count} items)
                </p>
                <p className="mt-3 text-3xl font-bold text-white">
                  ৳{bundleSummary.total.toLocaleString()}
                </p>
                {bundleSummary.savings > 0 && (
                  <p className="mt-1 text-xs text-emerald-400">
                    You save ৳{bundleSummary.savings.toLocaleString()} with this bundle
                  </p>
                )}

                {/* Coupon Code */}
                <form onSubmit={applyCoupon} className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    Have a Coupon?
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter coupon code"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#2699fb]"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-2 pt-1.5">
                    {suggestions.map((s) => {
                      const active = appliedCoupon?.code === s.code;
                      return (
                        <button
                          key={s.code}
                          type="button"
                          onClick={() => applyCode(s.code)}
                          className={`relative flex items-center justify-between overflow-hidden rounded-xl border border-dashed px-4 py-2.5 text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#2699fb] bg-[#2699fb]/15 text-[#2699fb]'
                              : 'border-white/20 bg-white/[0.03] text-zinc-300 hover:border-[#2699fb]/60'
                          }`}
                        >
                          <span className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider">
                            <Ticket className="h-3.5 w-3.5 text-[#2699fb]" />
                            {s.code}
                          </span>
                          <span className="rounded-md bg-[#2699fb]/15 px-2 py-0.5 text-[10px] font-semibold text-[#2699fb]">
                            {s.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {appliedCoupon && (
                    <div className="flex items-center justify-between text-xs text-emerald-400">
                      <span>Applied: {appliedCoupon.code} ({appliedCoupon.label})</span>
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedCoupon(null);
                          setCouponCode('');
                        }}
                        className="text-zinc-400 hover:text-white cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                  {couponError && <p className="text-xs text-rose-400">{couponError}</p>}
                </form>
              </div>

              <button
                type="button"
                onClick={handleAddBundle}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-all cursor-pointer ${
                  bundleAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#2699fb] text-white shadow-lg shadow-[#2699fb]/25 hover:bg-[#1a85e0] active:scale-95'
                }`}
              >
                {bundleAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Bundle Added to Bag
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add Bundle to Bag
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Tabs */}
        <div className="mt-12 sm:mt-16 border-t border-white/10 pt-8 sm:pt-10">
          <div className="mb-5 sm:mb-6 flex gap-4 sm:gap-6 border-b border-white/10 overflow-x-auto no-scrollbar">
            {['overview', 'specifications', 'reviews'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium capitalize transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'border-b-2 border-[#2699fb] text-white'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-400">
              Designed in a precision-milled 53mm metal chassis, {title} delivers desktop-class multi-core
              performance, ultra-quiet thermal cooling, and triple-display support for creators,
              developers, and modern workspaces.
            </p>
          )}
          {activeTab === 'specifications' && (
            <div className="grid max-w-2xl grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 p-4">
                <p className="text-xs text-zinc-500">Processor</p>
                <p className="mt-1 font-medium">AMD Ryzen™ 7 4800H (up to 4.2 GHz)</p>
              </div>
              <div className="rounded-xl border border-white/10 p-4">
                <p className="text-xs text-zinc-500">Graphics</p>
                <p className="mt-1 font-medium">AMD Radeon™ Graphics</p>
              </div>
              <div className="rounded-xl border border-white/10 p-4">
                <p className="text-xs text-zinc-500">Ports</p>
                <p className="mt-1 font-medium">3× USB 3.0, Type-C, 2× HDMI, DP, LAN</p>
              </div>
              <div className="rounded-xl border border-white/10 p-4">
                <p className="text-xs text-zinc-500">Wireless</p>
                <p className="mt-1 font-medium">Dual-Band Wi-Fi 6 &amp; Bluetooth 5.2</p>
              </div>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="max-w-2xl space-y-4">
              <div className="rounded-xl border border-white/10 p-4">
                <p className="text-xs font-semibold text-white">Tanvir A. • Verified Buyer</p>
                <p className="mt-1 text-xs text-zinc-400">
                  Super compact and handles 4K editing and Docker containers effortlessly. Silent even under load.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Product Suggestions */}
        <div className="mt-12 sm:mt-20 border-t border-white/10 pt-8 sm:pt-12">
          <div className="mb-5 sm:mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
                Recommended For You
              </p>
              <h2 className="mt-1.5 text-xl sm:text-3xl font-bold tracking-tight">
                You May Also Like
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.('shop')}
              className="text-xs font-medium text-[#2699fb] hover:underline cursor-pointer"
            >
              View All Products →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {SUGGESTIONS.filter((s) => s.name !== title).slice(0, 4).map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedImg(item.image);
                  onSelectProduct?.(item);
                }}
                className="group cursor-pointer rounded-2xl border border-white/10 bg-zinc-950 p-3.5 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#2699fb]/50"
              >
                <div className="mb-3 sm:mb-4 flex h-28 sm:h-36 items-center justify-center rounded-xl bg-[radial-gradient(circle_at_center,rgba(38,153,251,0.12),transparent_70%)] p-2 sm:p-3">
                  <img loading="lazy" decoding="async"
                    src={item.image}
                    alt={item.name}
                    className="max-h-24 sm:max-h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#2699fb]">
                  {item.category}
                </p>
                <h3 className="mt-1 text-base font-semibold text-white group-hover:text-[#2699fb] transition-colors">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-400 line-clamp-2">{item.specs}</p>
                <p className="mt-3 text-sm font-bold text-white">৳{item.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
