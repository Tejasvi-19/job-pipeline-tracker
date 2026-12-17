import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <h2>JobPipeline Tracker</h2>
      {user && (
        <div className="nav-right">
          <span>Hi, {user.name}</span>
          <button className="btn btn-danger" onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;