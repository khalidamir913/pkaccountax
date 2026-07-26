const items = [
  "Fixed monthly pricing",
  "No lock-in contracts",
  "Response within one business day",
];

export default function TrustBar() {
  return (
    <div className="border-y border-line bg-gray">
      <div className="container-px mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-3 py-5 text-center">
        {items.map((item, index) => (
          <span key={item} className="flex items-center gap-x-3 text-sm font-bold text-ink/70">
            {item}
            {index < items.length - 1 && <span className="hidden text-green sm:inline">&bull;</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
