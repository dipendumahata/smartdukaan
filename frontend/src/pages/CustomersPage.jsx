import { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Users } from 'lucide-react';
import AddCustomerModal from '../components/customers/AddCustomerModal';
import PurchaseHistoryModal from '../components/customers/PurchaseHistoryModal'; // <-- Notun modal import

const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false); // <-- History modal er jonno state
  const [selectedCustomer, setSelectedCustomer] = useState(null); // <-- Kon customer select hocche

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/customers`;
        const { data } = await axios.get(API_URL, config);
        setCustomers(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, []);

  const handleCustomerAdded = (newCustomer) => {
    setCustomers((prev) => [newCustomer, ...prev]);
  };

  const handleRowClick = (customer) => {
    setSelectedCustomer(customer);
    setIsHistoryModalOpen(true);
  };

  return (
    <>
      <AddCustomerModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onCustomerAdded={handleCustomerAdded}
      />
      <PurchaseHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        customer={selectedCustomer}
      />
      <div className="animate-fade-in">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Customer Management</h1>
            <p className="text-sm text-slate-600 mt-1">View and manage your customer list.</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl flex items-center gap-2"
          >
            <Plus size={20} /> Add Customer
          </button>
        </div>

        {/* Customer List */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Date Added</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {loading ? (
                  <tr><td colSpan="4" className="text-center py-8">Loading...</td></tr>
                ) : error ? (
                  <tr><td colSpan="4" className="text-center py-8 text-red-500">{error}</td></tr>
                ) : customers.length === 0 ? (
                  <tr><td colSpan="4" className="text-center py-8 text-slate-500">No customers found.</td></tr>
                ) : customers.map((cust) => (
                  <tr key={cust._id} onClick={() => handleRowClick(cust)} className="hover:bg-slate-50 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{cust.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{cust.phone}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{cust.address}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{new Date(cust.createdAt).toLocaleDateString()}</td>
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

export default CustomersPage;
