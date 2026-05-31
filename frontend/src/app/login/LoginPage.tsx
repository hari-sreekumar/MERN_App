import { useState, type SyntheticEvent } from 'react';
import './LoginPage.css';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/loginServices/userRegistration';
import { useUser } from '../../context/useUser';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const response = await loginUser(email, password);

    if (response.error) {
      setMessage(`Error: ${response.error}`);
      setLoading(false);
      return;
    }

    const currentUser = response.user ?? {
      id: Date.now().toString(),
      username: email,
      email,
    };

    setUser({
      id: currentUser.id,
      username: currentUser.username,
      email: currentUser.email,
    });
    setMessage('Login successful! Redirecting...');
    setLoading(false);
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };
 

  return (
    <div className="login-page">
      <form onSubmit={handleSubmit} className="login-form">
        <h1 className="login-title">Login</h1>

        <label className="login-label">
          Email
          <input
            className="login-input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="login-label">
          Password
          <input
            className="login-input"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
          />
        </label>

        <button type="submit" className="login-button" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {message && <p className="login-message">{message}</p>}

        <Link to="/newRegistration">Don't have an account? Sign up</Link>
      </form>
    </div>
  );
};
