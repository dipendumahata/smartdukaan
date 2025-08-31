import { NavLink, useNavigate } from 'react-router-dom'; // useNavigate import korun
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  LogOut,
  IndianRupee,
  Shield
} from 'lucide-react';

const allNavItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['admin', 'manager', 'biller'] },
  { name: 'POS / Sales', icon: ShoppingCart, path: '/dashboard/sales', roles: ['admin', 'manager', 'biller'] },
  { name: 'Customers', icon: Users, path: '/dashboard/customers', roles: ['admin', 'manager', 'biller'] },
  { name: 'Inventory', icon: Package, path: '/dashboard/inventory', roles: ['admin', 'manager'] },
  { name: 'Expenses', icon: IndianRupee, path: '/dashboard/expenses', roles: ['admin', 'manager'] },
  { name: 'Employees', icon: Users, path: '/dashboard/employees', roles: ['admin'] },
  { name: 'Analytics', icon: BarChart3, path: '/dashboard/analytics', roles: ['admin'] },
  { name: 'Settings', icon: Settings, path: '/dashboard/settings', roles: ['admin'] },
];

const Sidebar = () => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const userRole = userInfo?.role;
  const navigate = useNavigate(); // useNavigate hook ta initialize korun

  const handleLogout = () => {
    localStorage.removeItem('userInfo'); // User info remove kora hocche
    navigate('/'); // Landing page-e redirect kora hocche
  };

  const visibleNavItems = allNavItems.filter(item => 
    item.roles.includes(userRole)
  );

  const linkClasses = "flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-colors";
  const activeClasses = "text-blue-700 bg-blue-50";
  const inactiveClasses = "text-slate-700 hover:bg-slate-100";

  return (
    <div className="hidden lg:flex lg:flex-shrink-0">
      <div className="flex flex-col w-64 bg-white border-r border-slate-200">
        {/* Header */}
        <div className="flex items-center h-16 px-6 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-semibold text-sm tracking-tight">SD</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900 tracking-tight">SmartDukaan</h1>
              <p className="text-xs text-slate-500">{userInfo?.shop?.shopName || 'Your Shop'}</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {visibleNavItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) => 
                `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
              }
            >
              <item.icon className="mr-3 h-5 w-5" strokeWidth={1.5} />
              {item.name}
            </NavLink>
          ))}

          {/* Conditional Admin Panel Link */}
          {userInfo && userInfo.role === 'admin' && (
            <>
              <div className="pt-4 mt-4 border-t border-slate-200">
                <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Admin</p>
              </div>
              <NavLink
                to="/dashboard/admin-panel"
                className={({ isActive }) => 
                  `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
                }
              >
                <Shield className="mr-3 h-5 w-5" strokeWidth={1.5} />
                Admin Panel
              </NavLink>
            </>
          )}
        </nav>
        
        {/* Footer Profile */}
        <div className="p-4 border-t border-slate-200 mt-auto">
          <div className="flex items-center space-x-3">
            <img className="w-8 h-8 rounded-lg object-cover" src={`https://ui-avatars.com/api/?name=${userInfo?.name}&background=random`} alt="Profile" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">{userInfo?.name || 'User'}</p>
              <p className="text-xs text-slate-500 capitalize">{userInfo?.role || 'Role'}</p>
            </div>
            {/* Logout button ekhon kaaj korbe */}
            <button onClick={handleLogout} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
              <LogOut className="w-4 h-4 text-slate-500" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
