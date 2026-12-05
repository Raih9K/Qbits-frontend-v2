import { useState } from 'react';
import { Download, FileText, Check } from 'lucide-react';
import productsData from '../data/productsData.json';

export function DriverPage({ productKey = 'lania-mx2' }) {
  const [selectedProduct, setSelectedProduct] = useState(productKey);
  const [selectedOs, setSelectedOs] = useState('Windows 11');
  const [downloadedId, setDownloadedId] = useState(null);

  const data = productsData[selectedProduct] || productsData['lania-mx2'];
  const filtered = data.drivers.filter((d) => d.os.includes(selectedOs));

  const handleDownload = (id) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 2000);
  };

  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-8 text-white">
      <div className="mb-8 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
            Drivers &amp; Manuals
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
            {data.name} Support
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Download the latest official drivers, BIOS updates, and documentation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Dynamic Product Selector */}
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="rounded-full border border-white/15 bg-zinc-950 px-4 py-2 text-xs font-medium text-white outline-none focus:border-[#2699fb]"
          >
            {Object.entries(productsData).map(([key, prod]) => (
              <option key={key} value={key}>
                {prod.name}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
            {['Windows 11', 'Windows 10', 'Linux'].map((os) => (
              <button
                key={os}
                type="button"
                onClick={() => setSelectedOs(os)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedOs === os
                    ? 'bg-[#2699fb] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {os}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((item) => {
          const isDone = downloadedId === item.id;
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-zinc-950/70 p-6 transition-colors hover:border-white/20 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <FileText className="h-4 w-4 text-[#2699fb]" />
                  <h2 className="text-base font-semibold text-white">{item.title}</h2>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-zinc-300">
                    {item.version}
                  </span>
                </div>
                <p className="text-sm text-zinc-400">{item.desc}</p>
                <p className="text-xs text-zinc-500">
                  Released {item.date} • {item.size}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleDownload(item.id)}
                className={`flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                  isDone
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#2699fb] text-white hover:bg-[#1a85e0] active:scale-95'
                }`}
              >
                {isDone ? (
                  <>
                    <Check className="h-4 w-4" />
                    Started
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Download
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
