import { useState } from 'react';
import axios from 'axios';
import Modal from '../shared/Modal';

const AddExpenseModal = ({ isOpen, onClose, onExpenseAdded }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/expenses`;

      const { data } = await axios.post(
        API_URL,
        { type: 'product_purchase', amount, description, date },
        config
      );

      onExpenseAdded(data);
      onClose();
      setAmount('');
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add expense');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Product Purchase Expense">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="bg-red-100 p-3 rounded-lg text-sm">{error}</div>}
        <div>
          <label htmlFor="exp-amount" className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
          <input id="exp-amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
        </div>
        <div>
          <label htmlFor="exp-desc" className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <textarea id="exp-desc" value={description} onChange={(e) => setDescription(e.target.value)} required rows="2" className="w-full px-4 py-2 border rounded-xl" placeholder="e.g., New stock from distributor"></textarea>
        </div>
        <div>
          <label htmlFor="exp-date" className="block text-sm font-medium text-slate-700 mb-1">Date</label>
          <input id="exp-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="bg-slate-100 font-semibold py-2 px-4 rounded-xl">Cancel</button>
          <button type="submit" disabled={loading} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl disabled:bg-blue-400">
            {loading ? 'Adding...' : 'Add Expense'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddExpenseModal;
