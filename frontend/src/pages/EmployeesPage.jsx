import { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Users } from 'lucide-react';
import AddEmployeeModal from '../components/employees/AddEmployeeModal';

const EmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        
        // API URL ekhon .env file theke asche
        const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/employees`;
        
        const { data } = await axios.get(API_URL, config);
        setEmployees(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const handleEmployeeAdded = () => {
     const fetchEmployees = async () => {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      
      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/employees`;

      const { data } = await axios.get(API_URL, config);
      setEmployees(data);
    };
    fetchEmployees();
  };

  return (
    <>
      <AddEmployeeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onEmployeeAdded={handleEmployeeAdded}
      />
      <div className="animate-fade-in">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Staff Management</h1>
            <p className="text-sm text-slate-600 mt-1">Manage your employees and their salaries.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl flex items-center gap-2"
          >
            <Plus size={20} /> Add Employee
          </button>
        </div>

        {/* Employee List */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Monthly Salary</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Total Paid</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Pending Salary</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Joining Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {loading ? (
                  <tr><td colSpan="6" className="text-center py-8">Loading...</td></tr>
                ) : error ? (
                  <tr><td colSpan="6" className="text-center py-8 text-red-500">{error}</td></tr>
                ) : employees.map((emp) => (
                  <tr key={emp._id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{emp.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{emp.role}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">₹{emp.monthlySalary.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">₹{emp.totalPaid.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-600">₹{emp.pendingSalary.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{new Date(emp.joiningDate).toLocaleDateString()}</td>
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

export default EmployeesPage;
