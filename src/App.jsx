import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ChatWidget } from './components/ChatWidget';
import { HomePage } from './components/HomePage';
import { Footer } from './components/Footer';

const LaniaMx2 = lazy(() => import('./LaniaMx2'));
const LaniaMx2Mobile = lazy(() => import('./components/LaniaMx2Mobile').then((m) => ({ default: m.LaniaMx2Mobile })));
const TechSpecsPage = lazy(() => import('./components/TechSpecsPage').then((m) => ({ default: m.TechSpecsPage })));
const DriverPage = lazy(() => import('./components/DriverPage').then((m) => ({ default: m.DriverPage })));
const ShopPage = lazy(() => import('./components/ShopPage').then((m) => ({ default: m.ShopPage })));
const ProductDetailsPage = lazy(() => import('./components/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage })));
const AuthPage = lazy(() => import('./components/AuthPage').then((m) => ({ default: m.AuthPage })));
const DashboardPage = lazy(() => import('./components/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const CheckoutPage = lazy(() => import('./components/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const Lumina15fPage = lazy(() => import('./components/Lumina15fPage').then((m) => ({ default: m.Lumina15fPage })));
const CassiopeiaR5Page = lazy(() => import('./components/CassiopeiaR5Page').then((m) => ({ default: m.CassiopeiaR5Page })));
const LaniaMiniFPage = lazy(() => import('./components/LaniaMiniFPage').then((m) => ({ default: m.LaniaMiniFPage })));
const AtlasR3Page = lazy(() => import('./components/AtlasR3Page').then((m) => ({ default: m.AtlasR3Page })));
const InfoPages = lazy(() => import('./components/InfoPages').then((m) => ({ default: m.InfoPages })));

const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 16128;

function parseRoute(pathname) {
  const p = pathname.toLowerCase();
  if (p.startsWith('/lania-mx2')) return 'lania-mx2';
  if (p.startsWith('/tech-specs')) return 'tech-specs';
  if (p.startsWith('/drivers')) return 'drivers';
  if (p.startsWith('/shop-now')) return 'shop';
  if (p.startsWith('/product-details')) return 'product-details';
  if (p.startsWith('/login') || p.startsWith('/auth')) return 'auth';
  if (p.startsWith('/dashboard')) return 'dashboard';
  if (p.startsWith('/checkout')) return 'checkout';
  if (p.startsWith('/lumina-15f')) return 'lumina-15f';
  if (p.startsWith('/cassiopeia-r5')) return 'cassiopeia-r5';
  if (p.startsWith('/sigma-15')) return 'sigma-15';
  if (p.startsWith('/sigma-x2')) return 'sigma-x2';
  if (p.startsWith('/lania-mini-f')) return 'lania-mini-f';
  if (p.startsWith('/atlas-r3')) return 'atlas-r3';
  if (p.startsWith('/lania-x1')) return 'lania-x1';
  if (p.startsWith('/lania-dx2')) return 'lania-dx2';
  if (p.startsWith('/register-product')) return 'register-product';
  if (p.startsWith('/ordering-payment')) return 'ordering-payment';
  if (p.startsWith('/shipping-policy')) return 'shipping-policy';
  if (p.startsWith('/return-policy')) return 'return-policy';
  if (p.startsWith('/warranty-policy')) return 'warranty-policy';
  if (p.startsWith('/about-us')) return 'about-us';
  if (p.startsWith('/contact')) return 'contact';
  if (p.startsWith('/offers-coupons')) return 'offers-coupons';
  if (p.startsWith('/privacy-policy')) return 'privacy-policy';
  if (p.startsWith('/terms-conditions')) return 'terms-conditions';
  if (p.startsWith('/faq')) return 'faq';
  return 'home';
}

const ROUTE_PATHS = {
  home: '/',
  'lania-mx2': '/lania-mx2',
  'tech-specs': '/tech-specs',
  drivers: '/drivers',
  shop: '/shop-now/',
  auth: '/login',
  dashboard: '/dashboard',
  checkout: '/checkout',
  'lumina-15f': '/lumina-15f',
  'cassiopeia-r5': '/cassiopeia-r5',
  'sigma-15': '/sigma-15',
  'sigma-x2': '/sigma-x2',
  'lania-mini-f': '/lania-mini-f',
  'atlas-r3': '/atlas-r3',
  'lania-x1': '/lania-x1',
  'lania-dx2': '/lania-dx2',
  'register-product': '/register-product',
  'ordering-payment': '/ordering-payment',
  'shipping-policy': '/shipping-policy',
  'return-policy': '/return-policy',
  'warranty-policy': '/warranty-policy',
  'about-us': '/about-us',
  contact: '/contact',
  'offers-coupons': '/offers-coupons',
  'privacy-policy': '/privacy-policy',
  'terms-conditions': '/terms-conditions',
  faq: '/faq',
};

export function App() {
  const [activePage, setActivePage] = useState(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : 'home'
  );
  const [specProduct, setSpecProduct] = useState(() => {
    const initial = typeof window !== 'undefined' ? parseRoute(window.location.pathname) : 'lania-mx2';
    return ['lania-mx2', 'lania-mini-f', 'atlas-r3', 'cassiopeia-r5', 'lumina-15f', 'sigma-15', 'sigma-x2', 'lania-x1', 'lania-dx2'].includes(initial)
      ? initial
      : 'lania-mx2';
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (item) => {
    const normalized =
      item && item.id
        ? item
        : {
            id: 'lania-mx2',
            name: 'Qbits Lania MX2 Mini PC',
            variant: '16GB DDR4 • 512GB NVMe',
            color: 'Space Black',
            swatch: 'bg-zinc-900 border-zinc-600',
            price: 58500,
            image:
              '/images/qb-96b7747dfd.webp',
            qty: 1,
          };
    const key = `${normalized.id}__${normalized.variant || 'Standard'}__${normalized.color || 'Default'}`;
    const addQty = Math.max(1, normalized.qty || 1);
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + addQty } : i));
      }
      return [...prev, { ...normalized, key, qty: addQty }];
    });
  };

  const updateCartItemQty = (key, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeCartItem = (key) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };
  const [favorites, setFavorites] = useState([]);
  const [user, setUser] = useState(null);
  const [pendingPage, setPendingPage] = useState(null);
  const [authNotice, setAuthNotice] = useState('');
  const [showTop, setShowTop] = useState(false);
  const [collectedCoupons, setCollectedCoupons] = useState([
    { code: 'QBITS10', label: '10% OFF', type: 'percent', value: 10, desc: '10% off on any order' },
  ]);
  const [usedCoupons, setUsedCoupons] = useState([]);

  const handleCollectCoupon = (coupon) => {
    setCollectedCoupons((prev) =>
      prev.some((c) => c.code === coupon.code) ? prev : [...prev, coupon]
    );
  };

  const handleUseCoupon = (coupon, orderId, savedAmount) => {
    setCollectedCoupons((prev) => prev.filter((c) => c.code !== coupon.code));
    setUsedCoupons((prev) => [
      {
        code: coupon.code,
        label: coupon.label,
        orderId,
        savedAmount,
        usedAt: '2026-12-04',
      },
      ...prev,
    ]);
  };

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const applySystemTheme = (e) => {
      document.documentElement.setAttribute('data-theme', e.matches ? 'light' : 'dark');
    };
    applySystemTheme(mq);
    mq.addEventListener('change', applySystemTheme);
    return () => mq.removeEventListener('change', applySystemTheme);
  }, []);
  const [scale, setScale] = useState(() =>
    typeof window !== 'undefined' ? Math.min(1, window.innerWidth / DESIGN_WIDTH) : 1
  );

  useEffect(() => {
    const updateScale = () => {
      setScale(Math.min(1, window.innerWidth / DESIGN_WIDTH));
    };
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setActivePage(next);
      if (['lania-mx2', 'lania-mini-f', 'atlas-r3', 'cassiopeia-r5', 'lumina-15f', 'sigma-15', 'sigma-x2', 'lania-x1', 'lania-dx2'].includes(next)) {
        setSpecProduct(next);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (page) => {
    if (['lania-mx2', 'lania-mini-f', 'atlas-r3', 'cassiopeia-r5', 'lumina-15f', 'sigma-15', 'sigma-x2', 'lania-x1', 'lania-dx2'].includes(page)) {
      setSpecProduct(page);
    }
    if ((page === 'dashboard' || page === 'checkout') && !user) {
      setPendingPage(page);
      setAuthNotice('Guest access is not allowed. Please sign in or create an account first.');
      setActivePage('auth');
      window.history.pushState({}, '', ROUTE_PATHS.auth);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setAuthNotice('');
    setActivePage(page);
    const targetPath = ROUTE_PATHS[page] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setActivePage('product-details');
    const slug = product.name.replace(/\s+/g, '-');
    window.history.pushState({}, '', `/product-details/20/${slug}/`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavorite = (product) => {
    setFavorites((prev) =>
      prev.some((f) => f.id === product.id)
        ? prev.filter((f) => f.id !== product.id)
        : [...prev, product]
    );
  };

  return (
    <div id="top" className="theme-shell min-h-screen w-full bg-black text-white flex flex-col">
      <Navbar
        activePage={activePage}
        productKey={specProduct}
        onNavigate={handleNavigate}
        cartItems={cartItems}
        cartCount={cartCount}
        onUpdateCartItemQty={updateCartItemQty}
        onRemoveCartItem={removeCartItem}
        onClearCart={() => setCartItems([])}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onSelectProduct={handleSelectProduct}
        user={user}
        onLogout={() => {
          setUser(null);
          handleNavigate('home');
        }}
      />

      <Suspense fallback={<div className="min-h-[60vh] w-full" />}>
      {activePage === 'home' ? (
        <HomePage onNavigate={handleNavigate} />
      ) : activePage === 'tech-specs' ? (
        <TechSpecsPage productKey={specProduct} onBuy={() => handleNavigate('shop')} />
      ) : activePage === 'drivers' ? (
        <DriverPage productKey={specProduct} />
      ) : activePage === 'shop' ? (
        <ShopPage
          onAddToCart={addToCart}
          onSelectProduct={handleSelectProduct}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      ) : activePage === 'product-details' ? (
        <ProductDetailsPage
          product={selectedProduct}
          onNavigate={handleNavigate}
          onAddToCart={addToCart}
          onSelectProduct={handleSelectProduct}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          collectedCoupons={collectedCoupons}
        />
      ) : activePage === 'auth' || ((activePage === 'dashboard' || activePage === 'checkout') && !user) ? (
        <AuthPage
          redirectNotice={authNotice || (activePage !== 'auth' ? 'Please sign in or register to access this page.' : '')}
          onAuthSuccess={(u) => {
            setUser(u);
            setAuthNotice('');
            const next = pendingPage || (activePage !== 'auth' ? activePage : 'dashboard');
            setPendingPage(null);
            setActivePage(next);
            window.history.pushState({}, '', ROUTE_PATHS[next] || '/dashboard');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigate={handleNavigate}
        />
      ) : activePage === 'dashboard' ? (
        <DashboardPage
          user={user}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          collectedCoupons={collectedCoupons}
          usedCoupons={usedCoupons}
          onCollectCoupon={handleCollectCoupon}
          onLogout={() => {
            setUser(null);
            handleNavigate('home');
          }}
          onNavigate={handleNavigate}
        />
      ) : activePage === 'checkout' ? (
        <CheckoutPage
          cartItems={cartItems}
          cartCount={cartCount}
          collectedCoupons={collectedCoupons}
          onUseCoupon={handleUseCoupon}
          onClearCart={() => setCartItems([])}
          onNavigate={handleNavigate}
        />
      ) : [
          'register-product',
          'ordering-payment',
          'shipping-policy',
          'return-policy',
          'warranty-policy',
          'about-us',
          'contact',
          'offers-coupons',
          'privacy-policy',
          'terms-conditions',
          'faq',
        ].includes(activePage) ? (
        <InfoPages
          page={activePage}
          onNavigate={handleNavigate}
          collectedCoupons={collectedCoupons}
          onCollectCoupon={handleCollectCoupon}
        />
      ) : activePage === 'atlas-r3' ? (
        <AtlasR3Page onNavigate={handleNavigate} onAddToCart={addToCart} />
      ) : activePage === 'lania-mini-f' ? (
        <LaniaMiniFPage onNavigate={handleNavigate} />
      ) : activePage === 'lumina-15f' ? (
        <Lumina15fPage
          onNavigate={handleNavigate}
          onAddToCart={addToCart}
        />
      ) : activePage === 'cassiopeia-r5' || activePage === 'sigma-15' || activePage === 'sigma-x2' ? (
        <CassiopeiaR5Page
          onNavigate={handleNavigate}
          onAddToCart={addToCart}
        />
      ) : (
        <>
          <div className="block lg:hidden w-full">
            <LaniaMx2Mobile onBuyNow={() => handleNavigate('shop')} onNavigate={handleNavigate} />
          </div>
          <main
            id="overview"
            className="hidden lg:flex w-full overflow-hidden justify-center"
            style={{ height: `${(DESIGN_HEIGHT - 593) * scale}px` }}
          >
            <div
              style={{
                width: `${DESIGN_WIDTH}px`,
                height: `${DESIGN_HEIGHT}px`,
                marginTop: `${-130 * scale}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top center',
                flexShrink: 0,
              }}
            >
              <LaniaMx2 onBuyNow={() => handleNavigate('shop')} />
            </div>
          </main>
        </>
      )}
      </Suspense>

      <Footer onNavigate={handleNavigate} />

      {showTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="liquid-glass-pill fixed bottom-24 right-7 z-40 flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <ChatWidget />
    </div>
  );
}

export default App;
