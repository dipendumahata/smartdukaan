import { useState } from 'react';
import axios from 'axios';
import Modal from '../shared/Modal';

const AddEmployeeModal = ({ isOpen, onClose, onEmployeeAdded }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Staff');
  const [monthlySalary, setMonthlySalary] = useState('');
  const [joiningDate, setJoiningDate] = useState(new Date().toISOString().split('T')[0]); // Default to today
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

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

      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/employees`;
      const { data } = await axios.post(API_URL, { name, role, monthlySalary, joiningDate }, config);

      onEmployeeAdded(data);
      onClose();
      
      // Reset form
      setName('');
      setRole('Staff');
      setMonthlySalary('');
      setJoiningDate(new Date().toISOString().split('T')[0]);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Employee">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</div>}
        
        <div>
          <label htmlFor="emp-name" className="block text-sm font-medium text-slate-700 mb-1">Employee Name</label>
          <input id="emp-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2 border border-slate-300 rounded-xl"/>
        </div>

        <div>
          <label htmlFor="emp-role" className="block text-sm font-medium text-slate-700 mb-1">Role</label>
          <input id="emp-role" type="text" value={role} onChange={(e) => setRole(e.target.value)} required className="w-full px-4 py-2 border border-slate-300 rounded-xl"/>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="emp-salary" className="block text-sm font-medium text-slate-700 mb-1">Monthly Salary (₹)</label>
            <input id="emp-salary" type="number" value={monthlySalary} onChange={(e) => setMonthlySalary(e.target.value)} required className="w-full px-4 py-2 border border-slate-300 rounded-xl"/>
          </div>
          <div>
            <label htmlFor="emp-joining" className="block text-sm font-medium text-slate-700 mb-1">Joining Date</label>
            <input id="emp-joining" type="date" value={joiningDate} onChange={(e) => setJoiningDate(e.target.value)} required className="w-full px-4 py-2 border border-slate-300 rounded-xl"/>
          </div>
        </div>
        
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="bg-slate-100 text-slate-700 font-semibold py-2 px-4 rounded-xl">Cancel</button>
          <button type="submit" disabled={loading} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl disabled:bg-blue-400">
            {loading ? 'Adding...' : 'Add Employee'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddEmployeeModal;
