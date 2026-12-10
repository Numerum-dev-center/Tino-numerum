import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function PrivateRoute({ children }) {
  const { user } = useAuth();

  return user ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;
