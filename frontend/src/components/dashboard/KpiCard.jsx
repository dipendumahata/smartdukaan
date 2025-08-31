// src/components/dashboard/KpiCard.jsx
const KpiCard = ({ title, value, trend, Icon, TrendIcon, color, delay }) => {
  const bgColor = `bg-${color}-100`;
  const iconColor = `text-${color}-600`;
  const trendColor = `text-${color}-600`;

  return (
    <div className={`bg-white rounded-2xl p-4 lg:p-6 border border-slate-200 opacity-0 animate-scale-in ${delay} hover:shadow-md transition-shadow`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">{value}</p>
          <p className={`text-xs ${trendColor} mt-1 flex items-center`}>
            <TrendIcon className="w-3 h-3 mr-1" strokeWidth={1.5} />
            {trend}
          </p>
        </div>
        <div className={`w-10 h-10 ${bgColor} rounded-xl flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${iconColor}`} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
};

export default KpiCard;