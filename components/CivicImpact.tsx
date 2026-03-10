interface StatCardProps {
  value: string;
  label: string;
  icon: string;
}

function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <div className="bg-blue-800/60 backdrop-blur-sm border border-blue-600/40 rounded-xl p-6 text-center hover:bg-blue-700/60 transition-colors">
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-3xl font-extrabold text-yellow-400 mb-1">{value}</p>
      <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest">{label}</p>
    </div>
  );
}

export default function CivicImpact() {
  const stats = [
    { value: "2,450+", label: "Complaints Resolved", icon: "✅" },
    { value: "22",     label: "Active Projects",     icon: "🏗️" },
    { value: "2.5k",   label: "Community Members",   icon: "👥" },
  ];

  return (
    <section className="py-16 bg-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-white mb-2">Civic Impact</h2>
          {/* Yellow underline accent */}
          <div className="w-12 h-1 bg-yellow-400 mx-auto mb-4 rounded-full"></div>
          <p className="text-blue-200 text-sm max-w-md mx-auto">
            Measuring our progress toward a more efficient and responsive local government.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
