import { useState } from 'react';
import { ArrowRight, ShieldCheck, Truck, CreditCard, Wifi, Cpu, HardDrive, Monitor } from 'lucide-react';

const ASSET_PREFIX = 'https://www.figma.com/api/mcp/asset/474578e3-aaa1-4a7d-9aa5-44fe90f98de0';

const IMG = {
  heroProduct: "/images/qb-3442b22e7e.webp",
  ryzenBadge: "/images/qb-0b814d3ed0.webp",
  ryzenChip: "/images/qb-8d7f1b5f83.webp",
  ryzenBoard: "/images/qb-1d5801f373.webp",
  nucUnit: "/images/qb-8f89178a45.webp",
  productivity: "/images/qb-a923d55edc.webp",
  wifi: "/images/qb-5166e87d0e.webp",
  bluetooth: "/images/qb-556dd41c0e.webp",
  dimensions: "/images/qb-db745a3cd9.webp",
  frontTop: "/images/qb-77f01e0b14.webp",
  sideTop: "/images/qb-ca1960d2f9.webp",
  backpack: "/images/qb-118b7d6a7e.webp",
  business: "/images/qb-8cc14e3e2c.webp",
  education: "/images/qb-ae4c8b80ca.webp",
  ram: "/images/qb-e7ac865d1a.webp",
  ports: "/images/qb-1238213af3.webp",
  warranty: "/images/qb-79816d3b45.webp",
};

const WORKFLOW_TABS = [
  {
    id: 'productivity',
    label: 'Productivity',
    desc: 'Handle spreadsheets, coding IDEs, and dozens of browser tabs simultaneously without slowdown.',
    image: IMG.productivity,
  },
  {
    id: 'creative',
    label: 'Creative Design',
    desc: 'Edit 4K timelines, mix multi-track audio, and render creative projects faster with 8-core Ryzen™ performance.',
    image: IMG.frontTop,
  },
  {
    id: 'gaming',
    label: 'Gaming',
    desc: 'Enjoy smooth 1080p esports and indie titles powered by integrated AMD Radeon™ Graphics.',
    image: IMG.sideTop,
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    desc: 'Stream crisp 4K UHD video across up to three external displays with whisper-quiet cooling.',
    image: IMG.nucUnit,
  },
];

const CPU_SPECS = [
  { id: 'cores', label: '8 Cores / 16 Threads', desc: '7nm Zen 2 architecture for heavy multitasking' },
  { id: 'clock', label: 'Up to 4.2 GHz Boost', desc: '2.9 GHz base clock with Precision Boost 2' },
  { id: 'cache', label: '12MB Total Cache', desc: '4MB L2 + 8MB L3 low-latency cache memory' },
  { id: 'tdp', label: '45W TDP', desc: 'High sustained performance in a 0.8L chassis' },
];

const SPEED_BARS = [
  { label: 'M.2 NVMe Gen 4.0', speed: '7.3 GB/s', width: 'w-full', accent: 'bg-[#2699fb]' },
  { label: 'M.2 NVMe', speed: '3.2 GB/s', width: 'w-[48%]', accent: 'bg-sky-400' },
  { label: 'M.2 NGFF', speed: '0.9 GB/s', width: 'w-[18%]', accent: 'bg-zinc-400' },
  { label: 'SATA SSD', speed: '0.45 GB/s', width: 'w-[10%]', accent: 'bg-zinc-600' },
];

export function LaniaMx2Mobile({ onBuyNow, onNavigate }) {
  const [activeTab, setActiveTab] = useState('productivity');
  const currentTab = WORKFLOW_TABS.find((t) => t.id === activeTab) || WORKFLOW_TABS[0];

  return (
    <div className="w-full bg-black text-white">
      {/* 1. HERO */}
      <section className="px-4 sm:px-8 pt-10 pb-14 text-center border-b border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(38,153,251,0.16),transparent_65%)]">
        <div className="max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2699fb]">Lania MX2</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            Powerful Yet Gracefully Minimalistic
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Ultra-compact Mini PC powered by AMD Ryzen™ 7 4800H with DDR4 3200MHz memory, NVMe storage, and triple-display support.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onBuyNow}
              className="inline-flex items-center gap-2 rounded-full bg-[#2699fb] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/25 hover:bg-[#1a85e0] transition-colors cursor-pointer"
            >
              Buy Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('tech-specs')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
            >
              Tech Specs
            </button>
          </div>
          <div className="pt-6 flex justify-center">
            <img fetchPriority="high" decoding="sync"
              src={IMG.heroProduct}
              alt="Qbits Lania MX2 Mini PC"
              className="w-full max-w-[440px] h-auto object-contain animate-float-slow"
            />
          </div>
        </div>
      </section>

      {/* 2. AMD RYZEN 7 4800H PROCESSOR */}
      <section className="px-4 sm:px-8 py-12 max-w-4xl mx-auto space-y-8">
        <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img loading="lazy" decoding="async"
              src={IMG.ryzenChip}
              alt="AMD Ryzen 7 4800H Processor"
              className="w-40 sm:w-48 h-auto object-contain shrink-0"
            />
            <div className="text-center sm:text-left space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2699fb]">
                AMD Ryzen™ 7 4800H Processor
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                Compact Yet Mighty in Performance
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                8 cores and 16 threads built on 7nm architecture deliver workstation-grade responsiveness in a palm-sized aluminum enclosure.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CPU_SPECS.map((spec) => (
              <div key={spec.id} className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-1">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Cpu className="w-4 h-4 text-[#2699fb] shrink-0" />
                  <span>{spec.label}</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE WORKFLOW SLIDER */}
      <section className="px-4 sm:px-8 py-10 max-w-4xl mx-auto text-center space-y-6">
        <div className="flex flex-wrap justify-center gap-2">
          {WORKFLOW_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2699fb] text-white shadow-md shadow-[#2699fb]/25'
                    : 'border border-white/15 bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-6 sm:p-8 space-y-5">
          <div className="flex justify-center">
            <img loading="lazy" decoding="async"
              src={currentTab.image}
              alt={currentTab.label}
              className="w-full max-w-[420px] h-56 sm:h-64 object-contain"
            />
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            {currentTab.desc}
          </p>
        </div>
      </section>

      {/* 4. DDR4 RAM & M.2 NVME SSD */}
      <section className="px-4 sm:px-8 py-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 space-y-4">
          <img loading="lazy" decoding="async" src={IMG.ram} alt="DDR4 3200MHz RAM" className="w-full h-40 object-contain" />
          <h3 className="text-xl font-bold">DDR4 3200MHz RAM</h3>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            High-speed data transfer rates up to 3200Mbps offer increased bandwidth and responsive multitasking for demanding workloads.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2699fb]">
            <HardDrive className="w-4 h-4" />
            Up to 2TB Storage
          </div>
          <h3 className="text-xl font-bold">NVMe SSD Speed</h3>
          <div className="space-y-3 pt-1">
            {SPEED_BARS.map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-300 font-medium">{bar.label}</span>
                  <span className="text-zinc-400">{bar.speed}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full ${bar.width} ${bar.accent}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPACT DIMENSIONS, WI-FI 6 & PORTS */}
      <section className="px-4 sm:px-8 py-10 max-w-4xl mx-auto space-y-6">
        <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <img loading="lazy" decoding="async" src={IMG.dimensions} alt="Lania MX2 Dimensions" className="w-full h-44 object-contain" />
            <div className="space-y-3">
              <h3 className="text-xl font-bold">Pocket-Sized Footprint</h3>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-lg font-bold">130</div>
                  <div className="text-[11px] text-zinc-400">Length (mm)</div>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-lg font-bold">126.5</div>
                  <div className="text-[11px] text-zinc-400">Width (mm)</div>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-lg font-bold">51.4</div>
                  <div className="text-[11px] text-zinc-400">Height (mm)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
            <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4">
              <img loading="lazy" decoding="async" src={IMG.wifi} alt="Wi-Fi 6" className="w-12 h-12 object-contain shrink-0" />
              <div>
                <div className="flex items-center gap-1.5 text-sm font-semibold">
                  <Wifi className="w-4 h-4 text-[#2699fb]" /> Wi-Fi 6 Dual-Band
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">2.4G & 5G 802.11ax wireless connectivity</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4">
              <img loading="lazy" decoding="async" src={IMG.bluetooth} alt="Bluetooth" className="w-12 h-12 object-contain shrink-0" />
              <div>
                <div className="flex items-center gap-1.5 text-sm font-semibold">
                  <Monitor className="w-4 h-4 text-[#2699fb]" /> Triple Display Ready
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">3 × HDMI 1.4, DisplayPort & USB-C output</p>
              </div>
            </div>
          </div>

          <img loading="lazy" decoding="async" src={IMG.ports} alt="Lania MX2 I/O Ports" className="w-full h-auto max-h-52 object-contain rounded-2xl" />
        </div>
      </section>

      {/* 6. BUSINESS, EDUCATION & WARRANTY */}
      <section className="px-4 sm:px-8 pt-6 pb-16 max-w-4xl mx-auto space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 space-y-3">
            <img loading="lazy" decoding="async" src={IMG.business} alt="Level Up Your Business" className="w-full h-36 object-cover rounded-2xl" />
            <h3 className="text-lg font-bold">Level Up Your Business</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Reliable, energy-efficient performance built to scale your office and POS workflows.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 space-y-3">
            <img loading="lazy" decoding="async" src={IMG.education} alt="Enrich Your Education" className="w-full h-36 object-cover rounded-2xl" />
            <h3 className="text-lg font-bold">Enrich Your Education</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Silent operation and compact footprint ideal for labs, classrooms, and study desks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#2699fb] shrink-0" />
            <div>
              <div className="text-sm font-semibold">2 Years Warranty</div>
              <div className="text-xs text-zinc-400">Official Qbits service</div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#2699fb] shrink-0" />
            <div>
              <div className="text-sm font-semibold">Free Delivery</div>
              <div className="text-xs text-zinc-400">Nationwide shipping</div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-[#2699fb] shrink-0" />
            <div>
              <div className="text-sm font-semibold">Secure Payment</div>
              <div className="text-xs text-zinc-400">SSLCommerz, bKash & COD</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
