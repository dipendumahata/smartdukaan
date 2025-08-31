import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SalaryChart = ({ data }) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md mb-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Monthly Salary Expenses</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={(value) => `₹${value/1000}k`} tick={{ fontSize: 12 }} />
          <Tooltip 
            cursor={{ fill: 'rgba(239, 246, 255, 0.5)' }}
            formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Total Paid']}
          />
          <Legend wrapperStyle={{ fontSize: "14px" }} />
          <Bar dataKey="Total Salary Paid" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalaryChart;
