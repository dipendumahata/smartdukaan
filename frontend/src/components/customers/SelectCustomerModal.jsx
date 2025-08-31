import { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from '../shared/Modal';
import { Search, UserPlus } from 'lucide-react';

const SelectCustomerModal = ({ isOpen, onClose, onCustomerSelect }) => {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAddress, setNewAddress] = useState('');

  useEffect(() => {
    if (isOpen && !isAddingNew) {
      const fetchCustomers = async () => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        
        const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/customers`;
        
        const { data } = await axios.get(API_URL, config);
        setCustomers(data);
      };
      fetchCustomers();
    }
  }, [isOpen, isAddingNew]);

  const handleAddNewCustomer = () => {
    if (!newName || !newPhone) {
      alert('Please enter name and phone number.');
      return;
    }
    onCustomerSelect({ name: newName, phone: newPhone, address: newAddress });
    onClose();
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isAddingNew ? "Add New Customer" : "Select Customer"}>
      {isAddingNew ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Customer Name</label>
            <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
            <input type="tel" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Address (Optional)</label>
            <textarea value={newAddress} onChange={(e) => setNewAddress(e.target.value)} rows="2" className="w-full px-4 py-2 border rounded-xl"></textarea>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setIsAddingNew(false)} className="bg-slate-100 font-semibold py-2 px-4 rounded-xl">Back to Search</button>
            <button onClick={handleAddNewCustomer} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl">Add & Select</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search by name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-xl"
            />
          </div>
          <div className="max-h-60 overflow-y-auto space-y-2">
            {filteredCustomers.map(customer => (
              <div key={customer._id} onClick={() => { onCustomerSelect(customer); onClose(); }} className="p-3 rounded-lg hover:bg-slate-100 cursor-pointer">
                <p className="font-medium">{customer.name}</p>
                <p className="text-sm text-slate-500">{customer.phone}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t pt-4">
            <button onClick={() => setIsAddingNew(true)} className="w-full flex items-center justify-center gap-2 py-2 text-blue-600 font-semibold hover:bg-blue-50 rounded-lg">
              <UserPlus size={18} /> Add New Customer
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default SelectCustomerModal;
