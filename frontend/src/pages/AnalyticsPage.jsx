import { useEffect, useState } from 'react';
import axios from 'axios';
import { AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar, Tooltip, Legend, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
import { IndianRupee, ShoppingCart, Repeat, UserPlus, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const AnalyticsPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ type: 'period', value: 'monthly' });
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        let params = (filter.type === 'period') 
          ? { period: filter.value } 
          : { month: selectedMonth, year: selectedYear };
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` }, params };
        const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/analytics/stats`;
        const { data } = await axios.get(API_URL, config);
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [filter, selectedMonth, selectedYear]);

  const handleExportPDF = () => {
    if (!stats) return;
    const doc = new jsPDF();
    const shopName = JSON.parse(localStorage.getItem('userInfo'))?.shop?.shopName || "SmartDukaan";

    doc.text(`${shopName} - Sales Report`, 14, 16);
    doc.setFontSize(10);
    doc.text(`Period: ${filter.type === 'period' ? filter.value : `${months[selectedMonth-1]} ${selectedYear}`}`, 14, 22);

    doc.autoTable({
      startY: 30,
      body: [
        ['Total Revenue', `Rs. ${stats.totalRevenue.toLocaleString('en-IN')}`],
        ['Total Orders', stats.totalOrders],
        ['Avg. Order Value', `Rs. ${stats.averageOrderValue.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`],
        ['New Customers', stats.newCustomers],
      ],
      theme: 'grid'
    });

    if (stats.topProducts.length > 0) {
      doc.autoTable({
        startY: doc.lastAutoTable.finalY + 10,
        head: [['Top Selling Products', 'Quantity Sold']],
        body: stats.topProducts.map(p => [p.name, p.quantity]),
        headStyles: { fillColor: [22, 160, 133] }
      });
    }
    
    doc.save(`sales_report_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const years = [new Date().getFullYear(), new Date().getFullYear() - 1, new Date().getFullYear() - 2];

  return (
    <div className="animate-fade-in">
      {/* Header & Filters */}
      <div className="bg-white p-4 rounded-2xl border mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Analytics Dashboard</h1>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setFilter({ type: 'period', value: 'monthly' })} className={`px-3 py-1 rounded-lg text-sm font-semibold ${filter.type === 'period' && filter.value === 'monthly' ? 'bg-white shadow-sm' : ''}`}>Last 30 Days</button>
            <button onClick={() => setFilter({ type: 'period', value: 'yearly' })} className={`px-3 py-1 rounded-lg text-sm font-semibold ${filter.type === 'period' && filter.value === 'yearly' ? 'bg-white shadow-sm' : ''}`}>Last Year</button>
          </div>
          <div className="flex items-center gap-2">
            <select value={selectedMonth} onChange={(e) => { setSelectedMonth(e.target.value); setFilter({ type: 'specific' }); }} className="p-2 border rounded-lg text-sm bg-white">
              {months.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
            </select>
            <select value={selectedYear} onChange={(e) => { setSelectedYear(e.target.value); setFilter({ type: 'specific' }); }} className="p-2 border rounded-lg text-sm bg-white">
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <button onClick={handleExportPDF} disabled={loading || !stats} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl flex items-center gap-2 disabled:bg-blue-400">
            <Download size={16}/> Export PDF
          </button>
        </div>
      </div>

      {loading ? <p className="text-center p-10">Loading stats...</p> : stats && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white p-6 rounded-2xl border">Total Revenue: ₹{stats.totalRevenue.toLocaleString('en-IN')}</div>
            <div className="bg-white p-6 rounded-2xl border">Total Orders: {stats.totalOrders}</div>
            <div className="bg-white p-6 rounded-2xl border">Avg. Order Value: ₹{stats.averageOrderValue.toFixed(2)}</div>
            <div className="bg-white p-6 rounded-2xl border">New Customers: {stats.newCustomers}</div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sales Trend Chart (Area Chart) */}
            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="font-semibold mb-4">Sales Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={stats.salesTrend}><defs><linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient></defs><XAxis dataKey="name" /><YAxis /><CartesianGrid strokeDasharray="3 3" /><Tooltip /><Area type="monotone" dataKey="Sales" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSales)" /></AreaChart>
              </ResponsiveContainer>
            </div>
            {/* Top Selling Products (Bar Chart) */}
            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="font-semibold mb-4">Top 5 Selling Products</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stats.topProducts} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={120} tick={{fontSize: 12}} />
                  <CartesianGrid strokeDasharray="3 3" horizontal={false}/>
                  <Tooltip cursor={{fill: '#f1f5f9'}}/>
                  <Legend />
                  <Bar dataKey="quantity" name="Units Sold" fill="#8884d8" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* Top Categories Chart (Pie Chart) */}
            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="font-semibold mb-4 text-slate-800">Top Selling Categories</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={stats.topCategories} cx="50%" cy="50%" innerRadius={70} outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {stats.topCategories.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Payment Method Chart (Bar Chart) */}
            <div className="bg-white p-6 rounded-2xl border">
              <h3 className="font-semibold mb-4 text-slate-800">Revenue by Payment Method</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={[
                    { name: 'Cash', Revenue: stats.paymentMethodSummary.Cash },
                    { name: 'UPI', Revenue: stats.paymentMethodSummary.UPI }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis tickFormatter={(value) => `₹${value/1000}k`} />
                  <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
                  <Bar dataKey="Revenue" fill="#8884d8" radius={[4, 4, 0, 0]}>
                    <Cell fill="#00C49F" />
                    <Cell fill="#8884d8" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AnalyticsPage;
