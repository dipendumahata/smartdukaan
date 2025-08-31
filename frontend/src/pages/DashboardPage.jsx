import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { IndianRupee, Package, ArrowDownLeft, Plus, ShoppingCart, Users, ChevronRight } from 'lucide-react';

// Reusable KPI Card Component (with background color)
const KpiCard = ({ title, value, Icon, color }) => (
    <div className={`bg-${color}-50 rounded-2xl p-6 border border-${color}-200 hover:shadow-lg hover:border-${color}-300 transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="text-2xl font-semibold text-slate-900 mt-1 tracking-tight">{value}</p>
        </div>
        <div className={`w-10 h-10 bg-white rounded-xl flex items-center justify-center`}>
          <Icon className={`w-5 h-5 text-${color}-600`} strokeWidth={1.5} />
        </div>
      </div>
    </div>
);

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/dashboard/stats`;
        const { data } = await axios.get(API_URL, config);
        setData(data);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading || !data) {
    return (
        <div className="p-6 space-y-6">
            {/* Skeleton Loader */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-slate-200 h-28 rounded-2xl animate-pulse"></div>
                <div className="bg-slate-200 h-28 rounded-2xl animate-pulse"></div>
                <div className="bg-slate-200 h-28 rounded-2xl animate-pulse"></div>
                <div className="bg-slate-200 h-28 rounded-2xl animate-pulse"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-slate-200 h-48 rounded-2xl animate-pulse"></div>
                    <div className="bg-slate-200 h-48 rounded-2xl animate-pulse"></div>
                </div>
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-200 h-full rounded-2xl animate-pulse"></div>
                    <div className="bg-slate-200 h-full rounded-2xl animate-pulse"></div>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Today's Sales" value={`₹${data.todaysSales.toLocaleString('en-IN')}`} Icon={IndianRupee} color="green" />
        <KpiCard title="This Month's Expense" value={`₹${data.totalExpense.toLocaleString('en-IN')}`} Icon={ArrowDownLeft} color="red" />
        <KpiCard title="Total Customers" value={data.totalCustomers} Icon={Users} color="blue" />
        <KpiCard title="Low Stock Items" value={data.lowStockProducts.length} Icon={Package} color="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions & Recent Sales */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-green-100 rounded-2xl p-6 border border-blue-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                    <button onClick={() => navigate('/dashboard/inventory', { state: { openAddModal: true } })} className="w-full flex items-center justify-between p-3 text-left bg-white hover:bg-slate-50 rounded-xl border"><div className="flex items-center"><div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3"><Plus size={16}/></div><span>Add Product</span></div><ChevronRight size={16}/></button>
                    <button onClick={() => navigate('/dashboard/sales')} className="w-full flex items-center justify-between p-3 text-left bg-white hover:bg-slate-50 rounded-xl border"><div className="flex items-center"><div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3"><ShoppingCart size={16}/></div><span>New Sale</span></div><ChevronRight size={16}/></button>
                </div>
            </div>
            <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Sales</h3>
                <div className="space-y-4">
                    {data.recentSales.length > 0 ? data.recentSales.map(sale => (
                        <div key={sale._id} className="flex items-center justify-between bg-teal-100 p-3 rounded-lg">
                            <div>
                                <p className="text-sm font-medium">{sale.customer?.name || 'Walk-in'}</p>
                                <p className="text-xs text-slate-500">{new Date(sale.createdAt).toLocaleDateString()}</p>
                            </div>
                            <p className="text-sm font-semibold">₹{sale.totalPrice.toLocaleString('en-IN')}</p>
                        </div>
                    )) : <p className="text-sm text-slate-500 text-center py-4">No recent sales.</p>}
                </div>
            </div>
        </div>

        {/* Low Stock & Top Products */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-orange-50 rounded-2xl p-6 border border-orange-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Low Stock Alerts</h3>
                <div className="space-y-3">
                    {data.lowStockProducts.length > 0 ? data.lowStockProducts.map(p => (
                        <div key={p._id} className="flex items-center justify-between p-2 bg-white rounded-xl">
                          <div className="flex items-center gap-3">
                            <img src={p.image || 'https://placehold.co/40'} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                            <p className="text-sm font-medium">{p.name}</p>
                          </div>
                          <span className="text-sm font-bold text-red-600 mr-2">{p.stock} left</span>
                        </div>
                    )) : <p className="text-sm text-slate-500 text-center py-4">No low stock items.</p>}
                </div>
            </div>
            <div className="bg-purple-50 rounded-2xl p-6 border border-purple-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Top Selling Products (Month)</h3>
                <div className="space-y-3">
                    {data.topProducts.length > 0 ? data.topProducts.map(p => (
                        <div key={p._id} className="flex items-center justify-between p-2 bg-white rounded-xl">
                          <div className="flex items-center gap-3">
                            <img src={p.image || 'https://placehold.co/40'} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                            <p className="text-sm font-medium">{p.name}</p>
                          </div>
                          <span className="text-sm font-semibold mr-2">{p.quantity} units</span>
                        </div>
                    )) : <p className="text-sm text-slate-500 text-center py-4">No sales data for this month.</p>}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
