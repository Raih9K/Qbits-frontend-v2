import { useState } from 'react';
import {
  ShoppingBag,
  User,
  Menu,
  X,
  Heart,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import productsData from '../data/productsData.json';

const laptopItems = [
  { name: 'Cassiopeia R5', size: '15.6"', badge: 'Ryzen 5 PRO', route: 'cassiopeia-r5' },
  { name: 'Sigma 15', size: '15.6"', badge: null, route: 'sigma-15' },
  { name: 'Sigma X2', size: '16.0"', badge: '12th Gen', route: 'sigma-x2' },
];

const miniPcItems = [
  { name: 'Lania MX2', size: 'Mini', badge: 'Flagship', route: 'lania-mx2' },
  { name: 'Lania Mini F', size: 'Mini', badge: 'Intel N95', route: 'lania-mini-f' },
  { name: 'Lania X1', size: 'Mini', badge: '11th Gen', route: 'lania-x1' },
  { name: 'Lania DX2', size: 'Mini', badge: '12th Gen', route: 'lania-dx2' },
];

const monitorItems = [
  { name: 'Lumina 15F', size: '15.6"', badge: 'Portable FHD', route: 'lumina-15f' },
];

const aioItems = [
  { name: 'Atlas R3', size: '23.8"', badge: 'Ryzen 5 AIO', route: 'atlas-r3' },
  { name: 'Lania X1 AIO', size: '23.8"', badge: 'Pro AIO', route: 'lania-x1' },
];

export function Navbar({
  activePage = 'overview',
  productKey = 'lania-mx2',
  onNavigate,
  cartItems = [],
  cartCount = 0,
  onUpdateCartItemQty,
  onRemoveCartItem,
  onClearCart,
  favorites = [],
  onToggleFavorite,
  onSelectProduct,
  user = null,
  onLogout,
}) {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(null); // 'wishlist' | 'cart' | null

  return (
    <>
      {/* Main Top Navbar with Full-Width Mega Menu */}
      <header
        className="relative z-50 w-full bg-black text-white"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-8">
          {/* Qbits Logo */}
          <button
            type="button"
            onClick={() => {
              setActiveMenu(null);
              onNavigate?.('home');
            }}
            className="text-2xl font-extrabold italic tracking-tight text-white cursor-pointer"
          >
            qbits
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-14">
            <button
              type="button"
              onMouseEnter={() => setActiveMenu('laptop')}
              className={`py-5 text-sm font-normal transition-colors cursor-pointer ${
                activeMenu === 'laptop' ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Laptop
            </button>
            <button
              type="button"
              onMouseEnter={() => setActiveMenu('minipc')}
              className={`py-5 text-sm font-normal transition-colors cursor-pointer ${
                activeMenu === 'minipc' ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Mini PC
            </button>
            <button
              type="button"
              onMouseEnter={() => setActiveMenu('monitor')}
              className={`py-5 text-sm font-normal transition-colors cursor-pointer ${
                activeMenu === 'monitor' ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monitor
            </button>
            <button
              type="button"
              onMouseEnter={() => setActiveMenu('aio')}
              className={`py-5 text-sm font-normal transition-colors cursor-pointer ${
                activeMenu === 'aio' ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              AIO
            </button>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="Wishlist"
              onClick={() => setActivePanel(activePanel === 'wishlist' ? null : 'wishlist')}
              className="relative text-zinc-300 transition-colors hover:text-white cursor-pointer"
            >
              <Heart className={`h-4 w-4 ${favorites.length > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {favorites.length}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Cart"
              onClick={() => setActivePanel(activePanel === 'cart' ? null : 'cart')}
              className="relative text-zinc-300 transition-colors hover:text-white cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#2699fb] text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Account"
              onClick={() => {
                setActivePanel(null);
                onNavigate?.(user ? 'dashboard' : 'auth');
              }}
              className="text-zinc-300 transition-colors hover:text-white cursor-pointer"
            >
              <User className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="text-zinc-300 hover:text-white md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Full-width Mega Menu Dropdown */}
        {activeMenu && (
          <div className="liquid-glass hidden md:block absolute left-0 top-full w-full py-9">
            <div className="mx-auto grid max-w-[1280px] grid-cols-12 gap-8 px-8 items-start">
              {/* Left: Explore Laptops / Mini PCs / Monitors */}
              <div className="col-span-6">
                <p className="mb-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {activeMenu === 'laptop'
                    ? 'Explore Laptops'
                    : activeMenu === 'monitor'
                    ? 'Explore Monitors'
                    : activeMenu === 'aio'
                    ? 'Explore All-in-One'
                    : 'Explore Lania Mini PCs'}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(activeMenu === 'laptop'
                    ? laptopItems
                    : activeMenu === 'monitor'
                    ? monitorItems
                    : activeMenu === 'aio'
                    ? aioItems
                    : miniPcItems
                  ).map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setActiveMenu(null);
                        if (item.route) {
                          onNavigate?.(item.route);
                          return;
                        }
                        onSelectProduct?.({
                          id: item.name.toLowerCase().replace(/\s+/g, '-'),
                          name: `Qbits ${item.name}`,
                          category:
                            activeMenu === 'laptop'
                              ? 'Laptop'
                              : activeMenu === 'monitor'
                              ? 'Monitor'
                              : 'Mini PC',
                          specs: `Qbits ${item.name} • ${item.badge || item.size}`,
                        });
                      }}
                      className="group flex flex-col items-center gap-2.5 rounded-2xl p-3 text-center transition-colors hover:bg-slate-500/[0.08] cursor-pointer"
                    >
                      {activeMenu === 'laptop' ? (
                        <div className="flex flex-col items-center text-zinc-400 transition-colors group-hover:text-[#2699fb]">
                          <div className="flex h-9 w-14 items-center justify-center rounded-t-md border-2 border-current text-[10px] font-semibold">
                            <span>{item.size}</span>
                          </div>
                          <div className="h-1 w-18 rounded-b-sm bg-current" />
                        </div>
                      ) : activeMenu === 'monitor' || activeMenu === 'aio' ? (
                        <div className="flex flex-col items-center text-zinc-400 transition-colors group-hover:text-[#2699fb]">
                          <div className="flex h-9 w-16 items-center justify-center rounded-md border-2 border-current text-[10px] font-semibold">
                            <span>{item.size}</span>
                          </div>
                          <div className="h-1.5 w-1.5 bg-current" />
                          <div className="h-0.5 w-8 rounded-full bg-current" />
                        </div>
                      ) : (
                        <svg
                          viewBox="0 0 64 42"
                          fill="none"
                          className="h-10 w-14 text-zinc-400 transition-colors group-hover:text-[#2699fb]"
                        >
                          <rect x="4" y="6" width="56" height="30" rx="6" stroke="currentColor" strokeWidth="2.2" />
                          <line x1="6" y1="16" x2="58" y2="16" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
                          <circle cx="14" cy="26" r="2" fill="currentColor" />
                          <rect x="38" y="25" width="5" height="2.5" rx="0.8" fill="currentColor" />
                          <rect x="46" y="25" width="5" height="2.5" rx="0.8" fill="currentColor" />
                        </svg>
                      )}
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-sm font-semibold text-zinc-100 group-hover:text-[#2699fb] whitespace-nowrap">
                          {item.name}
                        </span>
                        {item.badge && (
                          <span className="rounded-full border border-[#2699fb]/50 bg-[#2699fb]/10 px-2 py-0.5 text-[10px] font-medium text-[#2699fb] whitespace-nowrap">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Middle: My Qbits */}
              <div className="col-span-2">
                <p className="mb-4 text-xs font-medium uppercase tracking-wider text-zinc-500">My Qbits</p>
                <ul className="space-y-2 text-xs text-zinc-300">
                  <li><button type="button" onClick={() => { onNavigate?.('auth'); setActiveMenu(null); }} className="hover:text-[#2699fb] cursor-pointer">Registration</button></li>
                  <li><button type="button" onClick={() => { onNavigate?.('auth'); setActiveMenu(null); }} className="hover:text-[#2699fb] cursor-pointer">Sign In</button></li>
                  <li><button type="button" onClick={() => { setActivePanel('wishlist'); setActiveMenu(null); }} className="hover:text-[#2699fb] cursor-pointer">My Wishlist</button></li>
                  <li><button type="button" onClick={() => { setActivePanel('cart'); setActiveMenu(null); }} className="hover:text-[#2699fb] cursor-pointer">My Cart</button></li>
                  <li><button type="button" onClick={() => { onNavigate?.('register-product'); setActiveMenu(null); }} className="hover:text-[#2699fb] cursor-pointer">Register My Device</button></li>
                  <li><button type="button" onClick={() => { onNavigate?.('dashboard'); setActiveMenu(null); }} className="hover:text-[#2699fb] cursor-pointer">My Qbits</button></li>
                </ul>
              </div>

              {/* Right: Quick links */}
              <div className="col-span-4">
                <p className="mb-4 text-xs font-medium uppercase tracking-wider text-zinc-500">Quick links</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-zinc-300">
                  <button type="button" onClick={() => { onNavigate?.('about-us'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">About Qbits</button>
                  <button type="button" onClick={() => { onNavigate?.('return-policy'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">Return Policy</button>
                  <button type="button" onClick={() => { onNavigate?.('drivers'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">Drivers &amp; Manuals</button>
                  <button type="button" onClick={() => { onNavigate?.('privacy-policy'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">Privacy Policy</button>
                  <button type="button" onClick={() => { onNavigate?.('warranty-policy'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">Warranty Policy</button>
                  <button type="button" onClick={() => { onNavigate?.('terms-conditions'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">Terms &amp; Conditions</button>
                  <button type="button" onClick={() => { onNavigate?.('ordering-payment'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">Ordering &amp; Payments</button>
                  <button type="button" onClick={() => { onNavigate?.('contact'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">Contact Us</button>
                  <button type="button" onClick={() => { onNavigate?.('shipping-policy'); setActiveMenu(null); }} className="text-left hover:text-[#2699fb] cursor-pointer">Shipping Policy</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-zinc-950 px-4 py-4 md:hidden">
            <div className="space-y-3">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">Laptop</p>
                {laptopItems.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectProduct?.({ id: item.name.toLowerCase().replace(/\s+/g, '-'), name: `Qbits ${item.name}`, category: 'Laptop' });
                    }}
                    className="block w-full py-1.5 text-left text-sm text-zinc-200 hover:text-[#2699fb] cursor-pointer"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="border-t border-white/10 pt-3">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">Mini PC</p>
                {miniPcItems.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectProduct?.({ id: item.name.toLowerCase().replace(/\s+/g, '-'), name: `Qbits ${item.name}`, category: 'Mini PC' });
                    }}
                    className="block w-full py-1.5 text-left text-sm text-zinc-200 hover:text-[#2699fb] cursor-pointer"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Sticky Product Sub-Navbar (1 dynamic component for all product landing pages) */}
      {['lania-mx2', 'lania-mini-f', 'atlas-r3', 'tech-specs', 'drivers', 'lumina-15f', 'cassiopeia-r5', 'sigma-15', 'sigma-x2', 'lania-x1', 'lania-dx2'].includes(activePage) && (
        <div className="liquid-glass sticky top-0 z-40 w-full border-x-0 border-t-0">
          <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-4 sm:px-8">
            <button
              type="button"
              onClick={() => onNavigate?.(productKey)}
              className="text-base sm:text-lg font-medium tracking-tight text-white cursor-pointer"
            >
              {productsData[productKey]?.name || 'Lania MX2'}
            </button>
            <div className="flex items-center gap-4 sm:gap-8">
              <button
                type="button"
                onClick={() => onNavigate?.(productKey)}
                className={`hidden sm:inline-block text-xs sm:text-sm transition-colors cursor-pointer ${
                  activePage !== 'tech-specs' && activePage !== 'drivers'
                    ? 'text-white font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.('tech-specs')}
                className={`text-xs sm:text-sm transition-colors cursor-pointer ${
                  activePage === 'tech-specs' ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Tech Specs
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.('drivers')}
                className={`hidden sm:inline-block text-xs sm:text-sm transition-colors cursor-pointer ${
                  activePage === 'drivers' ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Driver
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.('shop')}
                className="rounded-full bg-[#2699fb] px-5 py-1.5 text-xs sm:text-sm font-medium text-white transition-all hover:bg-[#1a85e0] active:scale-95 cursor-pointer"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Actionable Panel for Wishlist */}
      {activePanel === 'wishlist' && (
        <div className="liquid-glass fixed right-4 top-20 z-50 w-80 rounded-3xl p-5 text-white">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold capitalize">Wishlist</span>
            <button
              type="button"
              onClick={() => setActivePanel(null)}
              className="text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3 text-xs text-zinc-300">
              {favorites.length === 0 ? (
                <p>No favorites saved yet.</p>
              ) : (
                favorites.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2 rounded-lg bg-white/5 p-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct?.(item);
                        setActivePanel(null);
                      }}
                      className="text-left font-medium text-white hover:text-[#2699fb] cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite?.(item)}
                      className="text-rose-400 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
        </div>
      )}

      {/* Slide-Over Cart Sidebar Drawer */}
      {activePanel === 'cart' && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setActivePanel(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/15 bg-zinc-950 text-white shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#2699fb]" />
                <h2 className="text-base font-bold">Your Cart ({cartCount})</h2>
              </div>
              <button
                type="button"
                aria-label="Close cart drawer"
                onClick={() => setActivePanel(null)}
                className="rounded-full p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 text-zinc-500">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">Your cart is empty</p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Explore Qbits laptops, Mini PCs, and portable displays to get started.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePanel(null);
                      onNavigate?.('shop');
                    }}
                    className="rounded-full bg-[#2699fb] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#1a85e0] cursor-pointer"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white/5 p-2 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-white truncate">{item.name}</h3>
                            {item.variant && (
                              <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                                {item.variant}
                              </p>
                            )}
                            {item.color && item.color !== 'Default' && (
                              <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-zinc-300">
                                {item.swatch && (
                                  <span
                                    className={`inline-block h-2 w-2 rounded-full border ${item.swatch}`}
                                  />
                                )}
                                <span>{item.color}</span>
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => onRemoveCartItem?.(item.key)}
                            className="text-zinc-500 hover:text-rose-400 cursor-pointer shrink-0"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-2 py-1">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => onUpdateCartItemQty?.(item.key, -1)}
                              className="rounded-full p-1 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[20px] text-center text-xs font-semibold">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => onUpdateCartItemQty?.(item.key, 1)}
                              className="rounded-full p-1 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-white">
                            ৳{(item.price * item.qty).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
                    <span>Need to reset your bag?</span>
                    <button
                      type="button"
                      onClick={() => onClearCart?.()}
                      className="text-rose-400 hover:underline cursor-pointer"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-white/10 bg-zinc-900/60 p-6 space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-zinc-400">
                    <span>Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>
                    <span className="font-semibold text-white">
                      ৳
                      {cartItems
                        .reduce((sum, item) => sum + item.price * item.qty, 0)
                        .toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Delivery (Dhaka / Outside)</span>
                    <span>৳60 / ৳150</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActivePanel(null);
                    onNavigate?.('checkout');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2699fb] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/25 hover:bg-[#1a85e0] cursor-pointer"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2699fb]" />
                  <span>2-Year Official Warranty • OTP Verified Checkout</span>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
