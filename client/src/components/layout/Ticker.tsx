const TICKER_ITEMS = [
  '🎉 New vendor joined: TechMart Solutions — 240+ products listed',
  '🔥 Flash Deal: 40% off on Electronics at VoltVibe — ends in 2h',
  '🏆 Top Rated: SpiceCraft Kitchen wins Vendor of the Week',
  '📦 50,000+ orders fulfilled this month across all vendors',
  '⭐ FashionForward rated 4.9 stars by 1,200+ customers',
  '💡 New category live: Handcrafted Goods — 80 vendors onboard',
  '🚀 VendorSphere hits 10,000 active vendors nationwide',
  '🎯 Bulk Inquiry feature now available — reach multiple vendors at once',
];

export default function Ticker() {
  const content = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="bg-[#FF6B00] py-2.5 overflow-hidden relative z-10">
      <div className="flex animate-ticker" style={{ width: 'max-content' }}>
        {content.map((item, i) => (
          <span key={i} className="text-white text-sm font-outfit font-medium px-8 flex items-center gap-2 whitespace-nowrap">
            {item}
            <span className="text-[#FF8C38] mx-2">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
