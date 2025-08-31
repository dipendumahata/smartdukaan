import { useEffect, useState } from 'react';
import axios from 'axios';
import { ShieldCheck, UserCheck } from 'lucide-react';

const AdminPanelPage = () => {
  const [pendingStaff, setPendingStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [approvingId, setApprovingId] = useState(null); // To show loading on specific button

  const fetchPendingStaff = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/admin/pending-staff`;
      const { data } = await axios.get(API_URL, config);
      setPendingStaff(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingStaff();
  }, []);

  const handleApprove = async (staffId) => {
    setApprovingId(staffId);
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/admin/approve-staff/${staffId}`;
      await axios.put(API_URL, {}, config);
      
      // Remove the approved staff from the list without a full refresh
      setPendingStaff(pendingStaff.filter(staff => staff._id !== staffId));
    } catch (err) {
      alert('Failed to approve staff.');
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center mb-6 gap-3">
        <ShieldCheck className="w-8 h-8 text-blue-600" />
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Admin Panel</h1>
          <p className="text-sm text-slate-600 mt-1">Approve new staff registration requests.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md border border-slate-200">
        <div className="p-4 border-b">
            <h3 className="font-semibold">Pending Requests ({pendingStaff.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {loading ? (
                <tr><td colSpan="4" className="text-center py-8">Loading requests...</td></tr>
              ) : pendingStaff.length === 0 ? (
                <tr><td colSpan="4" className="text-center py-8 text-slate-500">No pending requests.</td></tr>
              ) : (
                pendingStaff.map((staff) => (
                  <tr key={staff._id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm font-medium">{staff.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{staff.phone}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 capitalize">{staff.role}</td>
                    <td className="px-6 py-4 text-sm">
                      <button 
                        onClick={() => handleApprove(staff._id)}
                        disabled={approvingId === staff._id}
                        className="bg-green-100 text-green-700 font-semibold py-1 px-3 rounded-full text-xs flex items-center gap-1 hover:bg-green-200 disabled:opacity-50"
                      >
                        <UserCheck size={14} />
                        {approvingId === staff._id ? 'Approving...' : 'Approve'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPanelPage;
