import React, { useEffect, useState } from 'react';
import Home from './pages/Home/Home';
import UserDashboard from './pages/Home/UserDashboard/User';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname);

    window.addEventListener('popstate', syncPath);
    window.addEventListener('techcrm-auth-change', syncPath);

    return () => {
      window.removeEventListener('popstate', syncPath);
      window.removeEventListener('techcrm-auth-change', syncPath);
    };
  }, []);

  if (path === '/user-dashboard') {
    return <UserDashboard />;
  }

  return <Home />;
}
