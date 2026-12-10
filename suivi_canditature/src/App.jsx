import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/useAuth';
import PrivateRoute from './components/PrivateRoute';
import HomePage from './pages/HomePage';
import FormPage from './pages/FormPage';
import LoginPage from './pages/LoginPage';

function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav aria-label="Navigation principale">
      <span>
        Bonjour, <strong>{user.name}</strong> |{' '}
      </span>
      <Link to="/">Accueil</Link> |{' '}
      <Link to="/ajouter">Ajouter</Link> |{' '}
      <button type="button" onClick={logout}>
        Déconnexion
      </button>
      <hr />
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <HomePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/ajouter"
            element={
              <PrivateRoute>
                <FormPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/modifier/:id"
            element={
              <PrivateRoute>
                <FormPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
