import { useState } from 'react';
import Modal from '../shared/Modal';
import { IndianRupee, Smartphone } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, onConfirmPayment, totalAmount }) => {
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Select Payment Method">
      <div className="p-4">
        <div className="text-center mb-6">
          <p className="text-slate-500">Total Amount to be Paid</p>
          <p className="text-4xl font-bold text-slate-900">₹{totalAmount.toLocaleString('en-IN')}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button 
            onClick={() => setPaymentMethod('Cash')}
            className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-colors ${paymentMethod === 'Cash' ? 'border-blue-500 bg-blue-50' : 'border-slate-200'}`}
          >
            <IndianRupee className="w-8 h-8 text-green-600"/>
            <span className="font-semibold">Cash</span>
          </button>
          <button 
            onClick={() => setPaymentMethod('UPI')}
            className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-colors ${paymentMethod === 'UPI' ? 'border-blue-500 bg-blue-50' : 'border-slate-200'}`}
          >
            <Smartphone className="w-8 h-8 text-purple-600"/>
            <span className="font-semibold">UPI</span>
          </button>
        </div>

        {paymentMethod === 'UPI' && (
            <div className="text-center bg-slate-50 p-4 rounded-lg mb-4">
                <p className="font-semibold">Scan QR Code to Pay</p>
                {/* Ekhane apnar dokan-er QR code-er image thakbe */}
                <img src="https://placehold.co/200x200?text=Your+UPI+QR+Code" alt="UPI QR Code" className="mx-auto my-2"/>
            </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="bg-slate-100 font-semibold py-2 px-4 rounded-xl">Cancel</button>
          <button 
            onClick={() => onConfirmPayment(paymentMethod)} 
            className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl"
          >
            Confirm Payment
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default PaymentModal;
