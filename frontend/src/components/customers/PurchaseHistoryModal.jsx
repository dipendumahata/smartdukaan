import { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from '../shared/Modal';
import { ShoppingBag } from 'lucide-react';

const PurchaseHistoryModal = ({ isOpen, onClose, customer }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && customer) {
      const fetchOrders = async () => {
        setLoading(true);
        try {
          const userInfo = JSON.parse(localStorage.getItem('userInfo'));
          const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
          
          const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/orders/customer/${customer._id}`;
          
          const { data } = await axios.get(API_URL, config);
          setOrders(data);
        } catch (error) {
          console.error("Failed to fetch purchase history:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchOrders();
    }
  }, [isOpen, customer]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Purchase History for ${customer?.name}`}>
      <div className="max-h-96 overflow-y-auto">
        {loading ? (
          <p className="text-center text-slate-500">Loading history...</p>
        ) : orders.length === 0 ? (
          <div className="text-center py-10">
            <ShoppingBag className="mx-auto h-12 w-12 text-slate-400" />
            <h3 className="mt-2 text-sm font-medium text-slate-900">No Purchases Found</h3>
            <p className="mt-1 text-sm text-slate-500">This customer hasn't made any purchases yet.</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {orders.map(order => (
              <li key={order._id} className="py-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      Order of {order.orderItems.length} items
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    ₹{order.totalPrice.toFixed(2)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
};

export default PurchaseHistoryModal;
