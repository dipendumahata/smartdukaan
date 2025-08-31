import { Bell, Calendar } from 'lucide-react';

const Header = () => {
  // --- START: Notun Change ---
  // JavaScript diye ajker tarikh toiri kora hocche
  const today = new Date();
  const options = { month: 'short', day: 'numeric' };
  const formattedDate = today.toLocaleDateString('en-US', options); // e.g., "Aug 25"
  // --- END: Notun Change ---

  return (
    <div className="hidden lg:block bg-white border-b border-slate-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-sm text-slate-600 mt-1">Welcome back! Here's what's happening with your store today.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
            <Bell className="w-5 h-5 text-slate-600" strokeWidth={1.5} />
          </button>
          <div className="w-px h-6 bg-slate-200"></div>
          <div className="flex items-center space-x-2 text-sm text-slate-600">
            <Calendar className="w-4 h-4" strokeWidth={1.5} />
            {/* Ekhane notun, dynamic date ta dekhano hocche */}
            <span>Today, {formattedDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
