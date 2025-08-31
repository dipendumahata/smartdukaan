import { useState } from 'react';
import axios from 'axios';
import Modal from '../shared/Modal';

const categories = [
  "Groceries & Staples", 
  "Snacks & Packaged Food", 
  "Beverages", 
  "Dairy & Breakfast", 
  "Personal Care", 
  "Household Items", 
  "General"
];

const AddProductModal = ({ isOpen, onClose, onProductAdded }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('General');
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
      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/products`;

      const { data } = await axios.post(
        API_URL,
        { name, price, stock, image, category },
        config
      );

      onProductAdded(data);
      onClose();
      
      setName('');
      setPrice('');
      setStock('');
      setImage('');
      setCategory('General');

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Product">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</div>}
        
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
          <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium text-slate-700 mb-1">Image URL (Optional)</label>
          <input id="image" type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://example.com/image.jpg" className="w-full px-4 py-2 border rounded-xl"/>
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-slate-700 mb-1">Price (₹)</label>
            <input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
          </div>
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-slate-700 mb-1">Stock Quantity</label>
            <input id="stock" type="number" value={stock} onChange={(e) => setStock(e.target.value)} required className="w-full px-4 py-2 border rounded-xl"/>
          </div>
        </div>
        
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="bg-slate-100 text-slate-700 font-semibold py-2 px-4 rounded-xl">Cancel</button>
          <button type="submit" disabled={loading} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl disabled:bg-blue-400">
            {loading ? 'Adding...' : 'Add Product'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddProductModal;
