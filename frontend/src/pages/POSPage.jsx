import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Search, Plus, Minus, ShoppingCart, UserPlus, ArrowRight } from 'lucide-react';
import SelectCustomerModal from '../components/customers/SelectCustomerModal';
import CategoryViewModal from '../components/pos/CategoryViewModal';
import PaymentModal from '../components/pos/PaymentModal';
import OrderSuccessModal from '../components/pos/OrderSuccessModal';

const POSPage = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/products`;
        const { data } = await axios.get(API_URL, config);
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };
    fetchProducts();
  }, []);

  const productsByCategory = useMemo(() => {
    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return filtered.reduce((acc, product) => {
      const category = product.category || 'General';
      if (!acc[category]) acc[category] = [];
      acc[category].push(product);
      return acc;
    }, {});
  }, [products, searchTerm]);

  const handleViewAll = (category) => {
    setSelectedCategory(category);
    setIsCategoryModalOpen(true);
  };

  // --- START: Notun, Smart addToCart Logic ---
  const addToCart = (productToAdd) => {
    // Prothome product list theke original stock ta khuje ber kora hocche
    const productInStock = products.find(p => p._id === productToAdd._id);
    if (!productInStock) return;

    const existInCart = cart.find((x) => x._id === productToAdd._id);
    const currentQtyInCart = existInCart ? existInCart.qty : 0;

    // Check kora hocche je notun item add korle stock cross korbe kina
    if (currentQtyInCart + 1 > productInStock.stock) {
      alert(`Cannot add more of "${productInStock.name}". Only ${productInStock.stock} available in stock.`);
      return; // Stock na thakle function ta ekhanei theme jabe
    }

    // Jodi stock thake, tahole ager motoi kaaj korbe
    if (existInCart) {
      setCart(cart.map((x) => x._id === productToAdd._id ? { ...existInCart, qty: existInCart.qty + 1 } : x));
    } else {
      setCart([...cart, { ...productToAdd, qty: 1 }]);
    }
  };
  // --- END: Notun, Smart addToCart Logic ---

  const removeFromCart = (product) => {
    const exist = cart.find((x) => x._id === product._id);
    if (exist.qty === 1) {
      setCart(cart.filter((x) => x._id !== product._id));
    } else {
      setCart(cart.map((x) => x._id === product._id ? { ...exist, qty: exist.qty - 1 } : x));
    }
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.qty * item.price, 0);

  const handlePlaceOrderClick = () => {
    if (!selectedCustomer) {
      alert('Please select a customer first.');
      return;
    }
    setIsPaymentModalOpen(true);
  };

  const handleConfirmPayment = async (paymentMethod) => {
    setIsPaymentModalOpen(false);
    setLoading(true);
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
      const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/orders`;
      const orderItems = cart.map(item => ({ name: item.name, qty: item.qty, price: item.price, product: item._id }));
      
      const { data } = await axios.post(API_URL, { orderItems, paymentMethod, totalPrice, customer: selectedCustomer }, config);
      
      setLastOrder(data);
      setIsSuccessModalOpen(true);
      setCart([]);
      setSelectedCustomer(null);
      // Order success howar por product list ta abar fetch kora hocche jate updated stock dekhay
      fetchProducts(); 
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };
  
  // Notun function jeta handleConfirmPayment call korbe
  const fetchProducts = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/products`;
        const { data } = await axios.get(API_URL, config);
        setProducts(data);
      } catch (error) {
        console.error("Failed to re-fetch products:", error);
      }
    };

  const handleNewOrder = () => {
    setIsSuccessModalOpen(false);
    setLastOrder(null);
  };

  return (
    <>
      <SelectCustomerModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        onCustomerSelect={(customer) => setSelectedCustomer(customer)}
      />
      {selectedCategory && (
        <CategoryViewModal
          isOpen={isCategoryModalOpen}
          onClose={() => setIsCategoryModalOpen(false)}
          categoryName={selectedCategory}
          products={productsByCategory[selectedCategory] || []}
          onProductClick={addToCart}
        />
      )}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onConfirmPayment={handleConfirmPayment}
        totalAmount={totalPrice}
      />
      <OrderSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={handleNewOrder}
        orderDetails={lastOrder}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Product Selection Column */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-md border border-slate-200 flex flex-col max-h-[calc(100vh-140px)]">
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search products by name..." 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex-grow overflow-y-auto p-4">
              {Object.keys(productsByCategory).map(category => {
                const categoryProducts = productsByCategory[category];
                const displayProducts = categoryProducts.slice(0, 4);
                return (
                  <div key={category} className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <h2 className="text-lg font-semibold text-slate-800 capitalize">{category}</h2>
                      {categoryProducts.length > 4 && (
                        <button onClick={() => handleViewAll(category)} className="text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1">
                          View All ({categoryProducts.length}) <ArrowRight size={14} />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {displayProducts.map((product) => (
                        <div key={product._id} onClick={() => addToCart(product)} className="border rounded-xl p-3 text-center cursor-pointer hover:shadow-lg transition-shadow flex flex-col justify-between">
                          <img src={product.image || 'https://placehold.co/100'} alt={product.name} className="w-full h-24 object-cover rounded-lg mb-2" />
                          <div>
                            <h3 className="text-sm font-medium text-slate-800 line-clamp-2" title={product.name}>{product.name}</h3>
                            <p className="text-xs text-slate-500 mt-1">₹{product.price.toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
        </div>
        
        {/* Cart Column */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 flex flex-col max-h-[calc(100vh-140px)]">
          <h2 className="text-lg font-semibold p-4 border-b">Current Order</h2>
          <div className="p-4 border-b">
            {selectedCustomer ? (
              <div className="bg-blue-50 p-3 rounded-lg flex justify-between items-center">
                <div>
                  <p className="font-semibold text-blue-800">{selectedCustomer.name}</p>
                  <p className="text-sm text-blue-600">{selectedCustomer.phone}</p>
                </div>
                <button onClick={() => setSelectedCustomer(null)} className="text-blue-500 hover:text-blue-700 font-medium">Change</button>
              </div>
            ) : (
              <button onClick={() => setIsCustomerModalOpen(true)} className="w-full flex items-center justify-center gap-2 py-2 text-blue-600 font-semibold bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <UserPlus size={18} /> Add Customer to Sale
              </button>
            )}
          </div>
          <div className="flex-grow overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <p className="text-center text-slate-500 pt-10">Your cart is empty</p>
            ) : (
              cart.map((item) => (
                <div key={item._id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-800">{item.name}</p>
                    <p className="text-sm text-slate-500">₹{item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => removeFromCart(item)} className="p-1.5 bg-slate-200 rounded-full hover:bg-slate-300 transition-colors"><Minus size={14} /></button>
                    <span className="font-medium">{item.qty}</span>
                    <button onClick={() => addToCart(item)} className="p-1.5 bg-slate-200 rounded-full hover:bg-slate-300 transition-colors"><Plus size={14} /></button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="p-4 border-t mt-auto">
            <div className="flex justify-between font-semibold text-lg text-slate-800 mb-2">
              <span>Total</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={handlePlaceOrderClick}
              disabled={cart.length === <strong>0</strong> || loading || !selectedCustomer}
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} /> {loading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default POSPage;
