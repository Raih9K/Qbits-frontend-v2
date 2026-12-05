import { useState } from 'react';
import { Wifi } from 'lucide-react';

const IMG = {
  hero: '/images/qb-12feed61c1.webp',
  processor: '/images/qb-157d3ecaa9.webp',
  radeon: '/images/qb-d48b794e1b.webp',
  singleCore: '/images/qb-78eafff80d.webp',
  multiCore: '/images/qb-c15eab53d0.webp',
  ram: '/images/qb-3cc90dd830.webp',
  nvme: '/images/qb-3a4db0f969.webp',
  keyboard: '/images/qb-2929af3936.webp',
  fullKeyboard: '/images/qb-3df38c72dd.webp',
  largeKeycaps: '/images/qb-4adf2b88f7.webp',
  keyPitch: '/images/qb-8e8ae9f6cc.webp',
  shutter: '/images/qb-b5c3538de9.webp',
  weight: '/images/qb-168e8e8537.webp',
  ports: 'https://qbits.com/_next/static/media/Ports%20(1).3b55354d.webp',
  coding: '/images/qb-905caaf7d2.webp',
  excel: '/images/qb-d7619d0483.webp',
  photoshop: '/images/qb-056f32a1f3.webp',
  lifestyle: '/images/qb-863fb23dd1.webp',
};

const WORKFLOW_TABS = [
  {
    id: 'creative',
    label: 'Creative Design',
    image: IMG.photoshop,
    desc: 'Edit high-resolution photos and vector graphics smoothly with AMD Radeon™ Graphics.',
  },
  {
    id: 'coding',
    label: 'Software Development',
    image: IMG.coding,
    desc: 'Compile large codebases and run containers effortlessly with 6-core / 12-thread Ryzen™ 5 PRO 5650H.',
  },
  {
    id: 'excel',
    label: 'Data Analysis',
    image: IMG.excel,
    desc: 'Handle massive spreadsheets and analytics models with 3200MHz DDR4 memory up to 64GB.',
  },
];

export function CassiopeiaR5Page({ onNavigate, onAddToCart }) {
  const [activeTab, setActiveTab] = useState('creative');
  const currentTab = WORKFLOW_TABS.find((t) => t.id === activeTab) || WORKFLOW_TABS[0];

  const handleBuy = () => {
    onAddToCart?.({
      id: 'cassiopeia-r5',
      name: 'Qbits Cassiopeia R5',
      variant: 'Ryzen 5 PRO • 16GB / 512GB NVMe',
      color: 'Titanium Grey',
      swatch: 'bg-zinc-400 border-zinc-500',
      price: 75000,
      image: '/images/qb-12feed61c1.webp',
      qty: 1,
    });
    onNavigate?.('checkout');
  };

  return (
    <div className="w-full bg-black text-white">
      {/* 1. Hero: Introducing Cassiopeia R5 */}
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(38,153,251,0.16),transparent_65%)]">
        <div className="animate-fade-up mx-auto flex max-w-[1280px] flex-col items-center px-4 pt-12 pb-14 text-center sm:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-400">Introducing</p>
          <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-6xl">
            Cassiopeia R5
          </h1>
          <div className="my-8 flex justify-center">
            <img fetchPriority="high" decoding="sync"
              src={IMG.hero}
              alt="Qbits Cassiopeia R5 Laptop"
              className="animate-float-slow max-h-[380px] w-auto object-contain drop-shadow-[0_28px_56px_rgba(38,153,251,0.22)]"
            />
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
            Powered by AMD Ryzen™ 5 PRO 5650H with integrated AMD Radeon™ Graphics and up to 64GB DDR4 RAM.
          </p>
          <button
            type="button"
            onClick={handleBuy}
            className="mt-6 rounded-full bg-[#2699fb] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/25 transition-transform hover:scale-105 hover:bg-[#1a85e0] cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </section>

      {/* 2. AMD Ryzen 5 PRO 5650H */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-white/10 bg-zinc-950/80 p-8 md:grid-cols-12 sm:p-12">
          <div className="space-y-4 md:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              AMD Ryzen™ 5 PRO 5650H
            </h2>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2699fb]">
              Processor Highlights
            </p>
            <p className="text-sm leading-relaxed text-zinc-400">
              6 Cores, 12 Threads, up to 4.2 GHz max boost clock, and 16MB L3 Cache built for serious
              multitasking and enterprise reliability.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-3">
              <img loading="lazy" decoding="async" src={IMG.singleCore} alt="Single Core Benchmark" className="h-20 w-auto object-contain" />
              <img loading="lazy" decoding="async" src={IMG.multiCore} alt="Multi-Core Benchmark" className="h-20 w-auto object-contain" />
            </div>
          </div>
          <div className="flex justify-center md:col-span-6">
            <img loading="lazy" decoding="async" src={IMG.processor} alt="AMD Ryzen 5 PRO 5650H" className="max-h-72 w-auto rounded-2xl object-contain" />
          </div>
        </div>
      </section>

      {/* 3. See the Key Features */}
      <section className="mx-auto max-w-[1280px] space-y-6 px-4 pb-16 sm:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          See the Key Features
        </h2>

        {/* Wide Radeon Card */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-zinc-950 p-8 md:grid-cols-12">
          <div className="flex justify-center md:col-span-5">
            <img loading="lazy" decoding="async" src={IMG.radeon} alt="AMD Radeon Integrated Graphics" className="max-h-48 w-auto rounded-2xl object-contain" />
          </div>
          <div className="space-y-3 md:col-span-7">
            <h3 className="text-2xl font-bold">AMD Radeon™ Integrated Graphics</h3>
            <p className="text-sm leading-relaxed text-zinc-400">
              Crisp visuals and hardware-accelerated media rendering for creative apps, dual displays,
              and smooth 1080p playback.
            </p>
          </div>
        </div>

        {/* Dual NVMe + DDR4 RAM */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-950 p-8">
            <div>
              <h3 className="text-xl font-bold">Dual NVMe Storage</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                M.2 2280 PCIe 3.0 NVMe SSD with dual expansion slots supporting up to 4TB total capacity.
              </p>
            </div>
            <img loading="lazy" decoding="async" src={IMG.nvme} alt="Dual NVMe SSD" className="mt-6 max-h-40 w-full rounded-xl object-contain" />
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-950 p-8">
            <div>
              <h3 className="text-xl font-bold">DDR4 RAM (8GB / 16GB)</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                3200MHz high-speed DDR4 memory with dual SO-DIMM slots expandable up to 64GB.
              </p>
            </div>
            <img loading="lazy" decoding="async" src={IMG.ram} alt="DDR4 RAM" className="mt-6 max-h-40 w-full rounded-xl object-contain" />
          </div>
        </div>
      </section>

      {/* 4. Next-Level Power & Performance (Workflow Slider) */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Next-Level Power &amp; Performance
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {WORKFLOW_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                activeTab === t.id
                  ? 'bg-[#2699fb] text-white shadow-md shadow-[#2699fb]/25'
                  : 'border border-white/15 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-8 rounded-3xl border border-white/10 bg-zinc-950/70 p-6 sm:p-10">
          <img loading="lazy" decoding="async"
            key={currentTab.id}
            src={currentTab.image}
            alt={currentTab.label}
            className="mx-auto max-h-[380px] w-auto rounded-2xl object-contain transition-all duration-500"
          />
          <p className="mx-auto mt-5 max-w-2xl text-sm text-zinc-300">{currentTab.desc}</p>
        </div>
      </section>

      {/* 5. Ports and Connectivity */}
      <section className="mx-auto max-w-[1280px] border-t border-white/10 px-4 py-16 text-center sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight">Ports and Connectivity</h2>
        <p className="mx-auto mt-2 max-w-2xl text-xs text-zinc-400">
          Dual USB-C (PD 3.0 + DP 1.4 + Data), USB-A 3.2 Gen 1, USB-A 2.0, HDMI 1.4, and 3.5mm Audio Jack.
        </p>
        <div className="mt-8 flex justify-center">
          <img loading="lazy" decoding="async" src={IMG.ports} alt="Cassiopeia R5 Ports" className="max-h-56 w-auto object-contain" />
        </div>
      </section>

      {/* 6. Display, Privacy Shutter & Wi-Fi 6 */}
      <section className="mx-auto max-w-[1280px] space-y-6 px-4 pb-16 sm:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-7">
            <h3 className="text-xl font-bold">Physical Camera Privacy Shutter</h3>
            <p className="mt-2 text-xs text-zinc-400">
              Slide the built-in physical webcam cover for instant privacy during or after calls.
            </p>
            <img loading="lazy" decoding="async" src={IMG.shutter} alt="Camera Privacy Shutter" className="mt-5 max-h-40 w-full rounded-xl object-contain" />
          </div>
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-950 p-7">
            <div>
              <h3 className="text-xl font-bold">Dual-Band Wi-Fi 6</h3>
              <p className="mt-2 text-xs text-zinc-400">
                Fast, low-latency wireless connectivity for cloud workflows and video conferencing.
              </p>
            </div>
            <div className="mt-6 flex justify-center py-6">
              <Wifi className="h-16 w-16 text-[#2699fb]" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. 2.0 KG Portability */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 text-center sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight">
          Compact, Portable and Packed with Business Style
        </h2>
        <div className="mt-8 flex justify-center">
          <img loading="lazy" decoding="async" src={IMG.weight} alt="2.0 KG Portability" className="max-h-72 w-auto rounded-3xl object-contain" />
        </div>
      </section>

      {/* 8. Comfortable Keyboard */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight">
          Comfortable Keyboard for Effortless Typing
        </h2>
        <div className="mt-8 flex justify-center">
          <img loading="lazy" decoding="async" src={IMG.keyboard} alt="Cassiopeia R5 Keyboard" className="max-h-72 w-auto rounded-2xl object-contain" />
        </div>
        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-6">
          <div className="flex flex-col items-center gap-2">
            <img loading="lazy" decoding="async" src={IMG.fullKeyboard} alt="Full size keyboard" className="h-14 w-auto object-contain" />
            <span className="text-xs text-zinc-400">Full-Size Layout</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img loading="lazy" decoding="async" src={IMG.keyPitch} alt="Key Pitch" className="h-14 w-auto object-contain" />
            <span className="text-xs text-zinc-400">Ergonomic Key Pitch</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img loading="lazy" decoding="async" src={IMG.largeKeycaps} alt="Large Keycaps" className="h-14 w-auto object-contain" />
            <span className="text-xs text-zinc-400">Large Keycaps</span>
          </div>
        </div>
      </section>

      {/* 9. Battery & Lifestyle */}
      <section className="mx-auto max-w-[1280px] px-4 pb-20 text-center sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight">Around 3 Hours Battery Backup</h2>
        <p className="mt-2 text-xs text-zinc-400">
          Built to power your meetings, coding, and travel workflows.
        </p>
        <div className="mt-8 overflow-hidden rounded-3xl">
          <img loading="lazy" decoding="async" src={IMG.lifestyle} alt="Cassiopeia R5 Lifestyle" className="max-h-[460px] w-full object-cover" />
        </div>
      </section>
    </div>
  );
}
