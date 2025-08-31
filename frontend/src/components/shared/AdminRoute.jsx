import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
  // localStorage theke user-er information neoa hocche
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // Check kora hocche je user logged-in ache kina ebong tar role 'admin' kina
  // Jodi thik thake, tahole Admin Panel page ta dekhabe
  // Nahole, take main dashboard-e pathiye debe
  return userInfo && userInfo.role === 'admin' ? <Outlet /> : <Navigate to="/dashboard" replace />;
};

export default AdminRoute;
