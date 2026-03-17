import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AnimatedButton } from './AnimatedButton';

const RoleTag = ({ role }: { role: string }) => {
  return <span className="role-tag">{role.toUpperCase()}</span>;
};

export const Layout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="app-bg">
      <div className="bg-orb orb-one" />
      <div className="bg-orb orb-two" />
      <div className="app-shell">
        <header className="topbar">
          <Link to="/" className="brand">
            <span className="brand-logo">BE</span>
            <div>
              <h1>Bennett Eatery</h1>
              <p>Campus Food. No Queue Drama.</p>
            </div>
          </Link>

          {user && (
            <div className="topbar-right">
              <div className="user-chip">
                <span>{user.name}</span>
                <RoleTag role={user.role} />
              </div>
              <AnimatedButton onClick={logout} className="btn-outline">
                Logout
              </AnimatedButton>
            </div>
          )}
        </header>

        {user && (
          <nav className="nav-row">
            {user.role === 'student' && (
              <>
                <NavLink className="pill-link" to="/student">
                  Menu
                </NavLink>
                <NavLink className="pill-link" to="/orders">
                  My Orders
                </NavLink>
              </>
            )}
            {(user.role === 'vendor' || user.role === 'admin') && (
              <NavLink className="pill-link" to="/vendor">
                Vendor Dashboard
              </NavLink>
            )}
            {user.role === 'admin' && (
              <NavLink className="pill-link" to="/admin">
                Admin Panel
              </NavLink>
            )}
          </nav>
        )}

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
