import StatCounter from "../StatCounter";

// PLACEHOLDER — replace with real verified figures before launch
const stats = [
  { value: 120, suffix: "+", label: "Businesses supported" },
  { value: 98, suffix: "%", label: "Books closed by the 10th" },
  { value: 1, suffix: " day", label: "Average response time" },
  { value: 12, suffix: "M+", prefix: "$", label: "Payroll processed annually" },
];

export default function StatsBand() {
  return (
    <section className="bg-ink text-white">
      <div className="container-px mx-auto max-w-7xl py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              prefix={stat.prefix}
              label={stat.label}
              delay={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
