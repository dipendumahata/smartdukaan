import { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from '../shared/Modal';

const PaySalaryModal = ({ isOpen, onClose, onSalaryPaid, employee }) => {
  const [amountPaid, setAmountPaid] = useState('');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [notes, setNotes] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (employee) {
      setAmountPaid(employee.monthlySalary);
    }
  }, [employee]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/employees/${employee._id}/pay`;
      await axios.post(API_URL, { amountPaid, month, year, notes }, config);

      onSalaryPaid();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record payment');
    } finally {
      setLoading(false);
    }
  };
  
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Pay Salary to ${employee?.name}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</div>}
        
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-1">Amount to Pay (₹)</label>
          <input id="amount" type="number" value={amountPaid} onChange={(e) => setAmountPaid(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="month" className="block text-sm font-medium text-slate-700 mb-1">For Month</label>
            <select id="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-full px-4 py-2 border rounded-xl">
              {months.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="year" className="block text-sm font-medium text-slate-700 mb-1">For Year</label>
            <input id="year" type="number" value={year} onChange={(e) => setYear(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
          </div>
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-slate-700 mb-1">Notes (Optional)</label>
          <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows="2" className="w-full px-4 py-2 border rounded-xl"></textarea>
        </div>
        
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="bg-slate-100 text-slate-700 font-semibold py-2 px-4 rounded-xl">Cancel</button>
          <button type="submit" disabled={loading} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl disabled:bg-blue-400">
            {loading ? 'Processing...' : 'Confirm Payment'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default PaySalaryModal;
