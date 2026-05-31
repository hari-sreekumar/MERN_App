import { useState, type SyntheticEvent } from 'react';
import './LoginPage.css';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/loginServices/userRegistration';
import { useUser } from '../../context/useUser.ts';

export const NewRegistration = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const username = `${firstName} ${lastName}`;

    const response = await registerUser({
      username,
      email,
      password,
    });

    if (response.error) {
      setMessage(`Error: ${response.error}`);
      setLoading(false);
      return;
    }

    const currentUser = response.user ?? {
      id: Date.now().toString(),
      username,
      email,
    };

    setUser(currentUser);

    setMessage('Registration successful! Redirecting...');
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  return (
    <div className="login-page">
      <form onSubmit={handleSubmit} className="login-form">
        <h1 className="login-title">Register</h1>

        <label className="login-label">
          First Name
          <input
            className="login-input"
            type="text"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            placeholder="Enter First Name"
            required
          />
        </label>

        <label className="login-label">
          Last Name
          <input
            className="login-input"
            type="text"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            placeholder="Enter Last Name"
            required
          />
        </label>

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
          {loading ? 'Registering...' : 'Register'}
        </button>

        {message && <p className="login-message">{message}</p>}

        <Link to="/login">Already have an account? Login</Link>
      </form>
    </div>
  );
};
