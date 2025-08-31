import { useState } from 'react';
import axios from 'axios';
import Modal from '../shared/Modal';

const AddCustomerModal = ({ isOpen, onClose, onCustomerAdded }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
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

      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/customers`;
      const { data } = await axios.post(API_URL, { name, phone, address }, config);

      onCustomerAdded(data);
      onClose();
      
      // Reset form
      setName('');
      setPhone('');
      setAddress('');

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add customer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Customer">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</div>}
        
        <div>
          <label htmlFor="cust-name" className="block text-sm font-medium text-slate-700 mb-1">Customer Name</label>
          <input id="cust-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
        </div>

        <div>
          <label htmlFor="cust-phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
          <input id="cust-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
        </div>

        <div>
          <label htmlFor="cust-address" className="block text-sm font-medium text-slate-700 mb-1">Address (Optional)</label>
          <textarea id="cust-address" value={address} onChange={(e) => setAddress(e.target.value)} rows="2" className="w-full px-4 py-2 border rounded-xl"></textarea>
        </div>
        
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="bg-slate-100 text-slate-700 font-semibold py-2 px-4 rounded-xl">Cancel</button>
          <button type="submit" disabled={loading} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl disabled:bg-blue-400">
            {loading ? 'Adding...' : 'Add Customer'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddCustomerModal;
