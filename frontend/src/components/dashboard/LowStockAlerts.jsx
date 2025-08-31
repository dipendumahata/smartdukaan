// src/components/dashboard/LowStockAlerts.jsx
const lowStockData = [
  { name: 'Tata Salt 1kg', stock: 3 },
  { name: 'Maggi Noodles', stock: 5 },
  { name: 'Britannia Biscuits', stock: 2 },
];

const LowStockAlerts = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900 tracking-tight">Low Stock Alerts</h3>
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
          {lowStockData.length} items
        </span>
      </div>
      <div className="space-y-3">
        {lowStockData.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
            <div>
              <p className="text-sm font-medium text-slate-900">{item.name}</p>
              <p className="text-xs text-slate-500">Only {item.stock} left</p>
            </div>
            <button className="px-3 py-1 text-xs font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              Restock
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LowStockAlerts;