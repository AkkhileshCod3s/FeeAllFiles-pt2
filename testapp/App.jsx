import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [activePage, setActivePage] = useState('Home');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      setIsLoggedIn(true);
      setShowLogin(false);
      setActivePage('Page 1');
      toast.success(`Welcome, ${username}!`);
    } else {
      toast.error('Please enter username and password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActivePage('Home');
    setUsername('');
    setPassword('');
    toast.info('Logged out successfully');
  };

  return (
    <div>
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">MyLogo</div>

        {isLoggedIn && (
          <div className="nav-links">
            <button onClick={() => setActivePage('Page 1')}>Page 1</button>
            <button onClick={() => setActivePage('Page 2')}>Page 2</button>
            <button onClick={() => setActivePage('Page 3')}>Page 3</button>
          </div>
        )}

        <div>
          {!isLoggedIn ? (
            <button onClick={() => setShowLogin(true)}>Login</button>
          ) : (
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          )}
        </div>
      </nav>

      {/* Main Hero Section */}
      <main className="hero">
        {!isLoggedIn && !showLogin && (
          <div>
            <h1>Welcome to the Home Page</h1>
            <p>Click Login on the top right to continue.</p>
          </div>
        )}

        {!isLoggedIn && showLogin && (
          <form className="login-form" onSubmit={handleLogin}>
            <h2>Login</h2>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Submit</button>
          </form>
        )}

        {isLoggedIn && (
          <div>
            <h1>{activePage}</h1>
            <p>You are now viewing {activePage}.</p>
          </div>
        )}
      </main>
    </div>
  );
}
