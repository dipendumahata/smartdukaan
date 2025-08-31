import { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Store, Save } from 'lucide-react';

const SettingsPage = () => {
  const [userInfo, setUserInfo] = useState(JSON.parse(localStorage.getItem('userInfo')));
  
  // Profile form state
  const [name, setName] = useState(userInfo.name);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Shop form state
  const [shopName, setShopName] = useState(userInfo.shop?.shopName || '');
  const [shopAddress, setShopAddress] = useState(userInfo.shop?.shopAddress || '');

  const [message, setMessage] = useState('');

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (password && password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    try {
      const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/users/profile`;
      
      const payload = { name };
      if (password) {
        payload.password = password;
      }

      const { data } = await axios.put(API_URL, payload, config);
      
      // Update localStorage with new user info and token
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUserInfo(data);
      setMessage('Profile updated successfully!');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Update failed');
    }
  };

  const handleShopUpdate = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/users/shop`;
      
      const { data } = await axios.put(API_URL, { shopName, shopAddress }, config);
      
      // Update shop details in localStorage
      const updatedUserInfo = { ...userInfo, shop: data };
      localStorage.setItem('userInfo', JSON.stringify(updatedUserInfo));
      setUserInfo(updatedUserInfo);
      setMessage('Shop details updated successfully!');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-600 mt-1">Manage your profile and shop details.</p>
      </div>

      {message && <div className="bg-blue-50 text-blue-800 p-3 rounded-lg">{message}</div>}

      {/* My Profile Section */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2"><User size={20}/> My Profile</h2>
        <form onSubmit={handleProfileUpdate} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Your Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded-lg"/>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input type="text" value={userInfo.phone} disabled className="w-full p-2 border rounded-lg bg-slate-100 cursor-not-allowed"/>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">New Password (optional)</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border rounded-lg"/>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Confirm New Password</label>
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full p-2 border rounded-lg"/>
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl flex items-center gap-2"><Save size={16}/> Save Profile</button>
          </div>
        </form>
      </div>

      {/* Shop Settings Section (Admin Only) */}
      {userInfo.role === 'admin' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2"><Store size={20}/> Shop Settings</h2>
          <form onSubmit={handleShopUpdate} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Shop Name</label>
                <input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} className="w-full p-2 border rounded-lg"/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Shop Address</label>
                <input type="text" value={shopAddress} onChange={(e) => setShopAddress(e.target.value)} className="w-full p-2 border rounded-lg"/>
              </div>
            </div>
            <div className="flex justify-end">
              <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl flex items-center gap-2"><Save size={16}/> Save Shop Details</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
