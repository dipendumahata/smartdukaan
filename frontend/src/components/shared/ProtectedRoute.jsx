// frontend/src/components/shared/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Check for user info in local storage
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // If user is logged in (i.e., userInfo exists), render the child components (the protected page).
  // Otherwise, redirect them to the landing page.
  return userInfo ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;