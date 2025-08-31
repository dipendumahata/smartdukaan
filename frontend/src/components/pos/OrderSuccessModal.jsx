import Modal from '../shared/Modal';
import { CheckCircle, Printer, Send, ShoppingBag } from 'lucide-react';

const OrderSuccessModal = ({ isOpen, onClose, orderDetails }) => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const handlePrint = () => {
    if (!orderDetails) return;

    const shopDetails = {
      shopName: userInfo?.shop?.shopName || 'SmartDukaan',
      shopAddress: userInfo?.shop?.shopAddress || '',
      ownerName: userInfo?.name || 'Admin',
    };

    const receiptHTML = `
      <html>
        <head>
          <title>Receipt</title>
          <style>
            body { font-family: monospace; font-size: 12px; color: black; background: white; }
            .container { padding: 10px; width: 300px; margin: 0 auto; }
            .center { text-align: center; }
            .bold { font-weight: bold; }
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 2px 0; }
            .dashed-line { border-top: 1px dashed black; margin: 5px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="center">
              <h2 class="bold">${shopDetails.shopName}</h2>
              <p>${shopDetails.shopAddress}</p>
            </div>
            <div class="dashed-line"></div>
            <p>Order ID: ${orderDetails._id.slice(-6).toUpperCase()}</p>
            <p>Date: ${new Date(orderDetails.createdAt).toLocaleString()}</p>
            <p>Cashier: ${shopDetails.ownerName}</p>
            <div class="dashed-line"></div>
            <table>
              <thead>
                <tr>
                  <th style="text-align: left;">Item</th>
                  <th style="text-align: center;">Qty</th>
                  <th style="text-align: right;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${orderDetails.orderItems.map(item => `
                  <tr>
                    <td style="text-align: left;">${item.name}</td>
                    <td style="text-align: center;">${item.qty}</td>
                    <td style="text-align: right;">₹${item.price.toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div class="dashed-line"></div>
            <p><span class="bold">TOTAL:</span><span style="float: right;">₹${orderDetails.totalPrice.toFixed(2)}</span></p>
            <p>Payment: ${orderDetails.paymentMethod}</p>
            <div class="center" style="margin-top: 10px;">
              <p>Thank you for your purchase!</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(receiptHTML);
    printWindow.document.close();
    printWindow.focus();
    
    // --- START: Notun Change ---
    // Ekhane print() call korar por, ekta choto delay diye window ta bondho kora hocche
    // jate print dialogue ta ashar shomoy paay.
    printWindow.print();
    setTimeout(() => {
      printWindow.close();
    }, 500);
    // --- END: Notun Change ---
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      <div className="p-6 text-center">
        <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
        <h3 className="mt-4 text-2xl font-semibold text-slate-900">
          Order Placed Successfully!
        </h3>
        <div className="mt-4 bg-slate-50 p-3 rounded-lg">
          <p className="text-sm text-slate-500">Total Amount Paid</p>
          <p className="text-xl font-bold">₹{orderDetails?.totalPrice?.toLocaleString('en-IN')}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <button 
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 py-3 bg-slate-100 rounded-lg font-semibold hover:bg-slate-200"
          >
            <Printer size={18} /> Print Receipt
          </button>
          <button className="flex items-center justify-center gap-2 py-3 bg-slate-100 rounded-lg font-semibold hover:bg-slate-200 opacity-50 cursor-not-allowed">
            <Send size={18} /> Send SMS
          </button>
        </div>
        <button 
          onClick={onClose}
          className="mt-4 w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2"
        >
          <ShoppingBag size={18} /> Start New Order
        </button>
      </div>
    </Modal>
  );
};

export default OrderSuccessModal;
