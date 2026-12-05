import productsData from '../data/productsData.json';

export function TechSpecsPage({ productKey = 'lania-mx2', onBuy }) {
  const data = productsData[productKey] || productsData['lania-mx2'];

  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-8 sm:py-12 text-white overflow-x-hidden">
      <div className="mb-8 sm:mb-12 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 sm:pb-8 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
            Technical Specifications
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl break-words">
            {data.name}
          </h1>
          <p className="mt-2 text-sm text-zinc-400 break-words">
            {data.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onBuy}
          className="w-full sm:w-fit shrink-0 rounded-full bg-[#2699fb] px-6 py-2.5 text-center text-sm font-medium text-white transition-all hover:bg-[#1a85e0] active:scale-95 cursor-pointer"
        >
          {data.cta}
        </button>
      </div>

      <div className="divide-y divide-white/10">
        {data.specs.map((group) => (
          <div key={group.category} className="grid grid-cols-1 gap-4 py-6 sm:py-8 md:grid-cols-12 md:gap-8">
            <h2 className="text-base sm:text-lg font-semibold text-white md:col-span-4">
              {group.category}
            </h2>
            <div className="space-y-3 sm:space-y-4 md:col-span-8 min-w-0">
              {group.items.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 border-b border-white/5 pb-3 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0 sm:flex-row sm:gap-6"
                >
                  <span className="w-full sm:w-44 md:w-48 shrink-0 text-xs sm:text-sm font-medium sm:font-normal text-zinc-500">
                    {item.label}
                  </span>
                  <span className="min-w-0 flex-1 text-sm text-zinc-200 break-words leading-relaxed">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
