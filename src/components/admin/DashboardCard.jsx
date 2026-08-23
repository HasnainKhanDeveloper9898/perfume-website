export default function DashboardCard({ title, value, description }) {
  return (
    <div className="border border-black/10 bg-white p-6 transition-all duration-300 hover:border-black/25 hover:shadow-sm">
      <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
        {title}
      </p>

      <h3 className="mt-4 text-3xl font-light tracking-tight text-black">
        {value}
      </h3>

      <p className="mt-2 text-[10px] text-black/45">{description}</p>
    </div>
  );
}
