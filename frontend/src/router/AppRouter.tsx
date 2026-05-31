import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { HomePage } from '../app/home';
import { LoginPage, NewRegistration } from '../app/login';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <nav style={navStyle}>
        <NavLink to="/" style={linkStyle} end>
          Home
        </NavLink>
        <NavLink to="/login" style={linkStyle}>
          Login
        </NavLink>
        <NavLink to="/newRegistration" style={linkStyle}>
          Register
        </NavLink>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/newRegistration" element={<NewRegistration />} />
          <Route path="*" element={<div style={notFoundStyle}>Page not found.</div>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

const navStyle: React.CSSProperties = {
  display: 'flex',
  gap: '24px',
  padding: '18px 24px',
  background: '#64748b',
  borderBottom: '1px solid #000000',
  justifyContent: 'center',
};

const linkStyle: React.CSSProperties = {
  color: '#334155',
  textDecoration: 'none',
  fontWeight: 600,
};

const notFoundStyle: React.CSSProperties = {
  padding: '40px',
  textAlign: 'center',
  color: '#64748b',
};
