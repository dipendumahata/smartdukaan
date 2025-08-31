import { Outlet } from 'react-router-dom';
import Sidebar from '../components/shared/Sidebar';
import Header from '../components/shared/Header';
import MobileHeader from '../components/shared/MobileHeader';
import MobileNav from '../components/shared/MobileNav';
import { Plus } from 'lucide-react';

const MainLayout = () => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const isBiller = userInfo && userInfo.role === 'biller';

  return (
    <>
      {/* Mobile header shobar jonno dekhabe */}
      <MobileHeader />
      <div className="flex h-screen bg-slate-50">
        
        {/* --- START: Conditional Sidebar Logic --- */}
        {/* Jodi user biller na hoy, taholei shudhu sidebar dekhabe */}
        {!isBiller && <Sidebar />}
        {/* --- END: Conditional Sidebar Logic --- */}

        <div className="flex-1 flex flex-col overflow-hidden">
          
          {/* Biller-der jonno desktop header dekhabe na, jate screen boro thake */}
          {!isBiller && <Header />}

          <main className="flex-1 overflow-auto p-4 lg:p-6">
            <Outlet /> {/* Shob page ekhane render hobe */}
          </main>
        </div>
      </div>

      {/* Biller-der jonno mobile nav o dekhabe na */}
      {!isBiller && <MobileNav />}

      {/* Biller-der jonno floating button o dorkar nei */}
      {!isBiller && (
        <button className="lg:hidden fixed bottom-20 right-4 w-14 h-14 bg-blue-600 text-white rounded-2xl shadow-lg flex items-center justify-center">
          <Plus size={24} strokeWidth={1.5} />
        </button>
      )}
    </>
  );
};

export default MainLayout;
