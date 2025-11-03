import { Link } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <nav className={`bg-blue-600 text-white p-4 shadow-md ${isVisible ? 'fade-in' : ''}`}>
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">Slide AI Generator</Link>
        <div className="space-x-4">
          {user ? (
            <>
              <span>Xin chào, {user.name}</span>
              <button onClick={logout} className="hover:underline">Đăng xuất</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Đăng nhập</Link>
              <Link to="/register" className="hover:underline">Đăng ký</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
export default Navbar;