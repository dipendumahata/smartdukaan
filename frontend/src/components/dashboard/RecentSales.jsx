// src/components/dashboard/RecentSales.jsx
const salesData = [
  { customer: 'Priya Sharma', items: 2, time: '2 mins ago', amount: '₹245', status: 'Paid', statusColor: 'green' },
  { customer: 'Amit Verma', items: 5, time: '5 mins ago', amount: '₹580', status: 'Udhaar', statusColor: 'orange' },
  { customer: 'Sunita Devi', items: 3, time: '8 mins ago', amount: '₹320', status: 'Paid', statusColor: 'green' },
];

const RecentSales = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900 tracking-tight">Recent Sales</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</button>
      </div>
      <div className="space-y-4">
        {salesData.map((sale, index) => (
          <div key={index} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors">
            <div className="flex items-center">
              <img className="w-8 h-8 rounded-lg" src={`https://randomuser.me/api/portraits/women/${index + 1}.jpg`} alt="Customer" />
              <div className="ml-3">
                <p className="text-sm font-medium text-slate-900">{sale.customer}</p>
                <p className="text-xs text-slate-500">{sale.items} items • {sale.time}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-900">{sale.amount}</p>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-${sale.statusColor}-100 text-${sale.statusColor}-800`}>{sale.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentSales;