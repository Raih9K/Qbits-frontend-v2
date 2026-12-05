import {
  Monitor,
  Usb,
  Volume2,
  Feather,
  Eye,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  Check,
  Sparkles,
  Headphones,
  Layers,
} from 'lucide-react';

const IMG = {
  hero: '/images/qb-86b9f2493e.webp',
  ipsPanel: '/images/qb-952893d998.webp',
  contrast: '/images/qb-60fb580127.webp',
  speakers: '/images/qb-a509757ce5.webp',
  viewingAngle: '/images/qb-b034c19bab.webp',
  coverStand: '/images/qb-5710ff3c0b.webp',
  ports: '/images/qb-f65d31db62.webp',
  laniaSetup: '/images/qb-06141aa174.webp',
  workspace: '/images/qb-2514b1cb99.webp',
  creators: '/images/qb-b84f8a8804.webp',
};

const SPECS = [
  { label: 'Model', value: 'Qbits Lumina 15F (L4D4B)' },
  { label: 'Screen Size & Panel', value: '15.6 inches • IPS Flat (16:9)' },
  { label: 'Resolution & Refresh', value: '1920 × 1080 Full HD • 60 Hz' },
  { label: 'Brightness & Contrast', value: '250 nits • 1200:1 Contrast Ratio' },
  { label: 'Color Gamut', value: '92% sRGB, 79% DCI-P3 (8-bit, 16.2M colors)' },
  { label: 'Viewing Angle', value: '170° / 178° Wide Viewing Angle + Low Blue Light' },
  { label: 'Ports & Connectivity', value: '2× Full-Function USB Type-C, 1× Mini-HDMI, 1× 3.5mm Audio Jack' },
  { label: 'Audio', value: 'Built-in Dual Speakers (2 × 1W)' },
  { label: 'Dimensions & Weight', value: '36 cm × 22 cm × 4 mm profile • 750 grams' },
  { label: 'In the Box', value: 'Lumina 15F, HDMI cable, Type-C cable, 10W USB-C adapter, Foldable cover stand, Manual' },
  { label: 'Warranty', value: '1 Year Official Qbits Brand Warranty' },
];

export function Lumina15fPage({ onNavigate, onAddToCart }) {
  const handleBuy = () => {
    onAddToCart?.({
      id: 'lumina-15f',
      name: 'Qbits Lumina 15F',
      variant: '15.6" FHD IPS Portable Display',
      color: 'Obsidian Black',
      swatch: 'bg-zinc-900 border-zinc-600',
      price: 26500,
      image: '/images/qb-9a126fa6c4.webp',
      qty: 1,
    });
    onNavigate?.('checkout');
  };

  return (
    <div className="w-full bg-black text-white">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(38,153,251,0.22),transparent_65%)]">
        <div className="animate-fade-up mx-auto flex max-w-[1280px] flex-col items-center px-4 pt-14 pb-10 text-center sm:px-8 lg:pt-20">
          <span className="rounded-full border border-[#2699fb]/40 bg-[#2699fb]/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#2699fb]">
            LUMINA 15F • MODEL L4D4B
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            LUMINA 15F
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-zinc-300 sm:text-xl">
            A Portable Monitor Built for Visual Excellence
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={handleBuy}
              className="flex items-center gap-2 rounded-full bg-[#2699fb] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/30 transition-transform hover:scale-105 hover:bg-[#1a85e0] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('shop')}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium transition-colors hover:bg-white/10 cursor-pointer"
            >
              View in Shop
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-10 flex justify-center">
            <img fetchPriority="high" decoding="sync"
              src={IMG.hero}
              alt="Qbits Lumina 15F Portable Monitor"
              className="animate-float-slow max-h-[420px] w-auto rounded-2xl object-contain drop-shadow-[0_30px_60px_rgba(38,153,251,0.25)]"
            />
          </div>
        </div>
      </section>

      {/* 2. Bringing Visuals to Life */}
      <section className="mx-auto max-w-[1280px] px-4 py-20 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
          Vibrant Color Display
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
          Bringing Visuals to Life, Beautifully
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Experience crisp 1920 × 1080 Full HD clarity on a 15.6-inch IPS panel with 92% sRGB and 79% DCI-P3
          color accuracy, delivering 16.2 million vivid colors from any angle.
        </p>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-6">
          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-5 transition-transform duration-300 hover:-translate-y-1">
            <Sparkles className="mx-auto h-6 w-6 text-[#2699fb]" />
            <p className="mt-3 text-xl font-bold">16.2M</p>
            <p className="text-xs text-zinc-400">8-Bit True Colors</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-5 transition-transform duration-300 hover:-translate-y-1">
            <Monitor className="mx-auto h-6 w-6 text-[#2699fb]" />
            <p className="mt-3 text-xl font-bold">1080p</p>
            <p className="text-xs text-zinc-400">Full HD IPS Panel</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-5 transition-transform duration-300 hover:-translate-y-1">
            <Eye className="mx-auto h-6 w-6 text-[#2699fb]" />
            <p className="mt-3 text-xl font-bold">92% sRGB</p>
            <p className="text-xs text-zinc-400">79% DCI-P3 Gamut</p>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <img loading="lazy" decoding="async"
            src={IMG.ipsPanel}
            alt="Full HD IPS Panel"
            className="max-h-[400px] w-auto rounded-3xl object-contain"
          />
        </div>
      </section>

      {/* 3. Signature Pastel Bento Feature Cards */}
      <section className="mx-auto max-w-[1280px] space-y-6 px-4 pb-20 sm:px-8">
        {/* Card 1: True Color */}
        <div
          className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl p-8 text-[#1d1d1f] transition-transform duration-300 hover:-translate-y-1 md:grid-cols-12 sm:p-12"
          style={{ background: 'linear-gradient(125deg, #fce7f3 0%, #e0f2fe 55%, #dcfce7 100%)' }}
        >
          <div className="space-y-4 md:col-span-6">
            <span className="inline-block rounded-full bg-black/10 px-3 py-1 text-[11px] font-semibold">
              92% sRGB • 16.2M Colors
            </span>
            <h3 className="text-3xl font-bold tracking-tight">Rich, Accurate Color</h3>
            <p className="text-sm leading-relaxed text-zinc-700">
              Engineered for designers, editors, and multitaskers. Enjoy lifelike saturation, 250 nits
              brightness, and a 1200:1 contrast ratio.
            </p>
          </div>
          <div className="flex justify-center md:col-span-6">
            <img loading="lazy" decoding="async" src={IMG.creators} alt="Color display for creators" className="max-h-64 w-auto rounded-2xl object-contain" />
          </div>
        </div>

        {/* Card 2 & 3: Weight & Speakers */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div
            className="flex flex-col justify-between rounded-3xl p-8 text-[#1d1d1f] transition-transform duration-300 hover:-translate-y-1"
            style={{ background: 'linear-gradient(135deg, #f3e8ff 0%, #e0f2fe 100%)' }}
          >
            <div>
              <Feather className="h-7 w-7 text-[#0071e3]" />
              <h3 className="mt-4 text-2xl font-bold">Lightweight, Ultra-Thin &amp; Built to Last</h3>
              <p className="mt-2 text-sm text-zinc-700">
                Just 750 grams and a razor-thin 4mm profile (36 cm × 22 cm) — slips effortlessly into any backpack.
              </p>
            </div>
            <img loading="lazy" decoding="async" src={IMG.coverStand} alt="Protective cover stand" className="mt-6 max-h-44 w-full rounded-2xl object-contain" />
          </div>

          <div
            className="flex flex-col justify-between rounded-3xl p-8 text-[#1d1d1f] transition-transform duration-300 hover:-translate-y-1"
            style={{ background: 'linear-gradient(135deg, #dcfce7 0%, #fef9c3 100%)' }}
          >
            <div>
              <Volume2 className="h-7 w-7 text-[#0071e3]" />
              <h3 className="mt-4 text-2xl font-bold">Dual 1W Stereo Speakers</h3>
              <p className="mt-2 text-sm text-zinc-700">
                Built-in dual 1W speakers deliver crisp audio for video calls, presentations, and entertainment.
              </p>
            </div>
            <img loading="lazy" decoding="async" src={IMG.speakers} alt="Dual stereo speakers" className="mt-6 max-h-44 w-full rounded-2xl object-contain" />
          </div>
        </div>

        {/* Card 4 & 5: Low Blue Light & Viewing Angle */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div
            className="rounded-3xl p-8 text-[#1d1d1f] transition-transform duration-300 hover:-translate-y-1"
            style={{ background: 'linear-gradient(135deg, #ffedd5 0%, #fce7f3 100%)' }}
          >
            <Eye className="h-7 w-7 text-[#0071e3]" />
            <h3 className="mt-4 text-2xl font-bold">Low Blue Light Mode</h3>
            <p className="mt-2 text-sm text-zinc-700">
              Reduces eye fatigue during long coding, editing, and late-night work sessions.
            </p>
          </div>

          <div
            className="rounded-3xl p-8 text-[#1d1d1f] transition-transform duration-300 hover:-translate-y-1"
            style={{ background: 'linear-gradient(135deg, #e0e7ff 0%, #fce7f3 100%)' }}
          >
            <Layers className="h-7 w-7 text-[#0071e3]" />
            <h3 className="mt-4 text-2xl font-bold">178° Wide Viewing Angle</h3>
            <p className="mt-2 text-sm text-zinc-700">
              Consistent colors and contrast from 170° / 178° angles — ideal for client collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Brilliant Visuals from Every Angle */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-4 py-20 text-center sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Brilliant Visuals from Every Angle
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
          1200:1 Contrast Ratio and 178° wide viewing angle keep every detail sharp and vibrant.
        </p>
        <div className="mt-10 flex justify-center">
          <img loading="lazy" decoding="async"
            src={IMG.viewingAngle}
            alt="178 degree viewing angle"
            className="max-h-[420px] w-auto rounded-3xl object-contain"
          />
        </div>
      </section>

      {/* 5. Connectivity & Ports */}
      <section className="mx-auto max-w-[1280px] space-y-12 border-t border-white/10 px-4 py-20 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
            Streamlining Device Connections
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Effortless Connectivity
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
            2× Full-Function USB Type-C ports (single-cable video + power), 1× Mini-HDMI, and 1× 3.5mm Audio Jack.
          </p>
        </div>

        <div className="flex justify-center">
          <img loading="lazy" decoding="async"
            src={IMG.ports}
            alt="Lumina 15F Ports"
            className="max-h-[260px] w-auto rounded-2xl object-contain"
          />
        </div>

        <div className="space-y-8">
          <div className="liquid-glass grid grid-cols-1 items-center gap-8 rounded-3xl p-8 md:grid-cols-12">
            <div className="space-y-3 md:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2699fb]">
                Foldable Smart Cover
              </span>
              <h3 className="text-2xl font-bold">Protective Cover with Integrated Stand</h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Includes a magnetic foldable protective cover that doubles as a multi-angle stand for instant desk setup anywhere.
              </p>
            </div>
            <div className="flex justify-center md:col-span-6">
              <img loading="lazy" decoding="async" src={IMG.coverStand} alt="Foldable Smart Cover" className="max-h-56 w-auto rounded-2xl object-contain" />
            </div>
          </div>

          <div className="liquid-glass grid grid-cols-1 items-center gap-8 rounded-3xl p-8 md:grid-cols-12">
            <div className="flex justify-center md:order-1 md:col-span-6">
              <img loading="lazy" decoding="async" src={IMG.laniaSetup} alt="Single-Cable USB-C Setup" className="max-h-56 w-auto rounded-2xl object-contain" />
            </div>
            <div className="space-y-3 md:order-2 md:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2699fb]">
                Plug &amp; Play Connectivity
              </span>
              <h3 className="text-2xl font-bold">Simple Cable, Instant Setup</h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Connect laptops, Mini PCs, or phones with a single USB Type-C cable for both video signal and power delivery.
              </p>
            </div>
          </div>

          <div className="liquid-glass grid grid-cols-1 items-center gap-8 rounded-3xl p-8 md:grid-cols-12">
            <div className="space-y-3 md:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2699fb]">
                10W USB-C
              </span>
              <h3 className="text-2xl font-bold">Power Adapter Support</h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Dedicated 10W USB-C power adapter included in the box for Mini-HDMI devices and full-brightness operation.
              </p>
            </div>
            <div className="flex justify-center md:col-span-6">
              <img loading="lazy" decoding="async" src={IMG.workspace} alt="Power Adapter Support" className="max-h-56 w-auto rounded-2xl object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Your Workspace, Anywhere */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-4 py-16 sm:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your Workspace, Anywhere
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Pair Lumina 15F with a Qbits Mini PC or laptop for instant dual-screen productivity.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <img loading="lazy" decoding="async" src={IMG.laniaSetup} alt="Lania Mini PC with Lumina 15F" className="h-80 w-full rounded-3xl object-cover" />
          <img loading="lazy" decoding="async" src={IMG.workspace} alt="Dual-screen workspace" className="h-80 w-full rounded-3xl object-cover" />
        </div>
      </section>

      {/* 7. What's in the Box + Specs */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-4 py-16 sm:px-8">
        <div className="mb-10 grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-zinc-950/70 p-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
              Complete Kit
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">What&apos;s in the Box</h2>
            <p className="mt-2 text-xs text-zinc-400">
              Everything you need to start your dual-screen workflow right out of the box.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-7">
            {[
              'Qbits Lumina 15F Portable Monitor',
              'Full-Function USB Type-C Cable',
              'Mini-HDMI to HDMI Cable',
              '10W USB-C Power Adapter',
              'Foldable Protective Cover Stand',
              'User Manual & 1-Yr Warranty Card',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-sm text-zinc-200">
                <Check className="h-4 w-4 shrink-0 text-[#2699fb]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Pastel CTA Banner */}
      <section className="mx-auto max-w-[1280px] px-4 pb-20 sm:px-8">
        <div
          className="flex flex-col items-center justify-between gap-6 rounded-3xl p-10 text-center text-[#1d1d1f] sm:flex-row sm:text-left"
          style={{ background: 'linear-gradient(120deg, #fce7f3 0%, #e0f2fe 50%, #dcfce7 100%)' }}
        >
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ultra-Slim Portable Visual Experience
            </h2>
            <p className="mt-1 text-sm text-zinc-700">
              Upgrade your laptop or Qbits Mini PC with the 15.6&quot; Full HD Lumina 15F today.
            </p>
          </div>
          <button
            type="button"
            onClick={handleBuy}
            className="shrink-0 rounded-full bg-[#1d1d1f] px-8 py-3.5 text-sm font-semibold text-white hover:bg-black cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </section>
    </div>
  );
}
