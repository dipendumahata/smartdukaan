// src/components/dashboard/QuickActions.jsx
import { Plus, ShoppingCart, CreditCard, ChevronRight } from 'lucide-react';

const QuickActions = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-900 mb-4 tracking-tight">Quick Actions</h3>
      <div className="space-y-3">
        <button className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-50 rounded-xl transition-colors border border-slate-100">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
              <Plus className="w-4 h-4 text-blue-600" strokeWidth={1.5} />
            </div>
            <span className="font-medium text-slate-900">Add Product</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
        </button>
        <button className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-50 rounded-xl transition-colors border border-slate-100">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
              <ShoppingCart className="w-4 h-4 text-green-600" strokeWidth={1.5} />
            </div>
            <span className="font-medium text-slate-900">New Sale</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
        </button>
        <button className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-50 rounded-xl transition-colors border border-slate-100">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
              <CreditCard className="w-4 h-4 text-orange-600" strokeWidth={1.5} />
            </div>
            <span className="font-medium text-slate-900">Add Udhaar</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
};

export default QuickActions;