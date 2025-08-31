import { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, IndianRupee, ShoppingBag } from 'lucide-react';
import AddExpenseModal from '../components/expenses/AddExpenseModal';

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/expenses`;
        const { data } = await axios.get(API_URL, config);
        setExpenses(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchExpenses();
  }, []);

  const handleExpenseAdded = (newExpense) => {
    setExpenses((prev) => [newExpense, ...prev]);
  };

  return (
    <>
      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onExpenseAdded={handleExpenseAdded}
      />
      <div className="animate-fade-in">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Expense Management</h1>
            <p className="text-sm text-slate-600 mt-1">Track all your business expenses.</p>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl flex items-center gap-2">
            <Plus size={20} /> Add Purchase Expense
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-slate-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase">Amount</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {loading ? (
                  <tr><td colSpan="4" className="text-center py-8">Loading...</td></tr>
                ) : expenses.map((exp) => (
                  <tr key={exp._id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm">{new Date(exp.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${exp.type === 'salary' ? 'bg-orange-100 text-orange-800' : 'bg-purple-100 text-purple-800'}`}>
                        {exp.type.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-800">{exp.description}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-red-600">₹{exp.amount.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpensesPage;
