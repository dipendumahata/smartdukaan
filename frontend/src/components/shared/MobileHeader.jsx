// src/components/shared/MobileHeader.jsx
import { Menu } from 'lucide-react';

const MobileHeader = () => {
  // The 'lg:hidden' class ensures this only shows on mobile and tablet screens
  return (
    <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 opacity-0 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-semibold text-sm tracking-tight">SD</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900 tracking-tight">SmartDukaan</h1>
            <p className="text-xs text-slate-500">Raj General Store</p>
          </div>
        </div>
        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
          <Menu className="w-5 h-5 text-slate-600" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
};

// Add this line to fix the error
export default MobileHeader;