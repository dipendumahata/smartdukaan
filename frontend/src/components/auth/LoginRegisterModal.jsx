import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Store, Briefcase, Building } from 'lucide-react';
import Modal from '../shared/Modal';

const LoginRegisterModal = ({ isOpen, onClose }) => {
  const [view, setView] = useState('main'); // 'main', 'login', 'registerAdmin', 'registerStaff'
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    shopName: '',
    shopAddress: '',
    shopId: '',
    role: 'manager',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    let url = '';
    let payload = {};
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

    try {
      if (view === 'login') {
        url = `${API_BASE_URL}/api/auth/login`;
        payload = { phone: formData.phone, password: formData.password };
        const { data } = await axios.post(url, payload);
        localStorage.setItem('userInfo', JSON.stringify(data));
        
        // --- START: Notun Role-Based Redirect Logic ---
        if (data.role === 'biller') {
          navigate('/dashboard/sales'); // Biller hole direct sales page-e jabe
        } else {
          navigate('/dashboard'); // Onno role hole dashboard-e jabe
        }
        // --- END: Notun Role-Based Redirect Logic ---

      } else if (view === 'registerAdmin') {
        url = `${API_BASE_URL}/api/auth/register-admin`;
        payload = { ...formData };
        const { data } = await axios.post(url, payload);
        localStorage.setItem('userInfo', JSON.stringify(data));
        navigate('/dashboard');
      } else if (view === 'registerStaff') {
        url = `${API_BASE_URL}/api/auth/register-staff`;
        payload = { ...formData };
        const { data } = await axios.post(url, payload);
        setSuccess(data.message);
        setView('login');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', phone: '', password: '', shopName: '', shopAddress: '', shopId: '', role: 'manager' });
    setError('');
    setSuccess('');
  };

  const renderView = () => {
    switch (view) {
      case 'login':
        return (
          <>
            <h3 className="text-xl font-semibold mb-4">Login to Your Account</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} required className="w-full p-2 border rounded"/>
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="w-full p-2 border rounded"/>
              <button type="submit" disabled={loading} className="w-full bg-blue-500 text-white p-2 rounded">{loading ? 'Logging in...' : 'Login'}</button>
              <p className="text-sm text-center">Don't have an account? <button type="button" onClick={() => { setView('main'); resetForm(); }} className="text-blue-500">Register</button></p>
            </form>
          </>
        );
      case 'registerAdmin':
        return (
            <>
              <h3 className="text-xl font-semibold mb-4">Create Your Shop</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="shopName" placeholder="Shop Name" onChange={handleChange} required className="w-full p-2 border rounded"/>
                <input type="text" name="shopAddress" placeholder="Shop Address" onChange={handleChange} required className="w-full p-2 border rounded"/>
                <input type="text" name="name" placeholder="Your Name" onChange={handleChange} required className="w-full p-2 border rounded"/>
                <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} required className="w-full p-2 border rounded"/>
                <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="w-full p-2 border rounded"/>
                <button type="submit" disabled={loading} className="w-full bg-blue-500 text-white p-2 rounded">{loading ? 'Creating...' : 'Create Shop & Register'}</button>
                <p className="text-sm text-center"><button type="button" onClick={() => { setView('main'); resetForm(); }} className="text-blue-500">Back</button></p>
              </form>
            </>
        );
        case 'registerStaff':
            return (
                <>
                  <h3 className="text-xl font-semibold mb-4">Join a Shop</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" name="shopId" placeholder="Shop ID (from Admin)" onChange={handleChange} required className="w-full p-2 border rounded"/>
                    <input type="text" name="name" placeholder="Your Name" onChange={handleChange} required className="w-full p-2 border rounded"/>
                    <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} required className="w-full p-2 border rounded"/>
                    <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="w-full p-2 border rounded"/>
                    <select name="role" onChange={handleChange} className="w-full p-2 border rounded">
                        <option value="manager">Manager</option>
                        <option value="biller">Biller</option>
                    </select>
                    <button type="submit" disabled={loading} className="w-full bg-blue-500 text-white p-2 rounded">{loading ? 'Sending Request...' : 'Request to Join'}</button>
                    <p className="text-sm text-center"><button type="button" onClick={() => { setView('main'); resetForm(); }} className="text-blue-500">Back</button></p>
                  </form>
                </>
            );
      default: // 'main' view
        return (
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-6">Join SmartDukaan</h3>
            <div className="space-y-4">
              <button onClick={() => { setView('registerAdmin'); resetForm(); }} className="w-full border p-4 rounded-lg flex items-center gap-4 hover:bg-slate-50">
                <Store className="text-blue-500"/>
                <div>
                  <p className="font-semibold text-left">Create a New Shop</p>
                  <p className="text-sm text-slate-500 text-left">Register as an Admin/Owner.</p>
                </div>
              </button>
              <button onClick={() => { setView('registerStaff'); resetForm(); }} className="w-full border p-4 rounded-lg flex items-center gap-4 hover:bg-slate-50">
                <Briefcase className="text-green-500"/>
                <div>
                  <p className="font-semibold text-left">Join an Existing Shop</p>
                  <p className="text-sm text-slate-500 text-left">Register as a Manager or Biller.</p>
                </div>
              </button>
            </div>
            <p className="text-sm mt-6">Already have an account? <button onClick={() => { setView('login'); resetForm(); }} className="text-blue-500">Login</button></p>
          </div>
        );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
        <div className="p-4">
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg text-sm mb-4 text-center">{error}</p>}
            {success && <p className="bg-green-100 text-green-700 p-3 rounded-lg text-sm mb-4 text-center">{success}</p>}
            {renderView()}
        </div>
    </Modal>
  );
};

export default LoginRegisterModal;
