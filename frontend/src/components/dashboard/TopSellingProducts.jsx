// src/components/dashboard/TopSellingProducts.jsx

const topProductsData = [
  { name: 'Amul Milk 500ml', sold: '245 sold this month', revenue: '₹12,250', color: 'green' },
  { name: 'Rice 1kg', sold: '189 sold this month', revenue: '₹11,340', color: 'blue' },
  { name: 'Wheat Flour 5kg', sold: '156 sold this month', revenue: '₹9,360', color: 'orange' },
];

const TopSellingProducts = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900 tracking-tight">Top Selling Products</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</button>
      </div>
      <div className="space-y-3">
        {topProductsData.map((product, index) => (
          <div key={index} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors">
            <div className="flex items-center">
              <div className={`w-2 h-2 bg-${product.color}-500 rounded-full mr-3`}></div>
              <div>
                <p className="text-sm font-medium text-slate-900">{product.name}</p>
                <p className="text-xs text-slate-500">{product.sold}</p>
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-900">{product.revenue}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopSellingProducts;