// src/components/shared/MobileNav.jsx
import { useState } from 'react';
import { Home, ShoppingCart, Package, Users, MoreHorizontal } from 'lucide-react';

const navItems = [
  { name: 'Home', icon: Home, link: '/' },
  { name: 'Sales', icon: ShoppingCart, link: '/sales' },
  { name: 'Inventory', icon: Package, link: '/inventory' },
  { name: 'Customers', icon: Users, link: '/customers' },
  { name: 'More', icon: MoreHorizontal, link: '/more' },
];

const MobileNav = () => {
  const [activeItem, setActiveItem] = useState('Home');

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2">
      <div className="flex justify-between items-center">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveItem(item.name)}
            className={`flex flex-col items-center py-2 px-3 ${
              activeItem === item.name ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <item.icon className="w-5 h-5 mb-1" strokeWidth={1.5} />
            <span className="text-xs font-medium">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;