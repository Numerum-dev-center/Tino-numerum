import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = isRegister
      ? await register(name, email, password)
      : await login(email, password);

    if (result.success) navigate('/');
    else setError(result.message);
  };

  return (
    <div>
      <h1>{isRegister ? 'Créer un compte' : 'Connexion'}</h1>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <div>
            <input placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
        )}
        <div>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit">{isRegister ? "S'inscrire" : 'Se connecter'}</button>
      </form>
      <button type="button" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'Déjà inscrit ? Se connecter' : 'Créer un compte'}
      </button>
    </div>
  );
}

export default LoginPage;
