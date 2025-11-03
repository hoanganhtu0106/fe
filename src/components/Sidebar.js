import { useEffect, useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Sidebar() {
  const [isVisible, setIsVisible] = useState(false);
  const { user } = useContext(AuthContext);
  const location = useLocation();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div
      className={`w-64 bg-gray-100 p-4 h-screen fixed top-0 left-0 overflow-y-auto transition-all duration-300 ${
        isVisible ? 'fade-in' : 'opacity-0'
      }`}
    >
      {/* Logo / Tiêu đề */}
      <h2 className="text-xl font-bold mb-8 text-blue-600">Slide AI Generator</h2>

      {/* Menu điều hướng */}
      <ul className="space-y-2">

        {/* Trang chủ - luôn hiển thị */}
        <li>
          <Link
            to="/"
            className={`block p-3 rounded-md transition-colors font-medium text-gray-800 ${
              location.pathname === '/' ? 'bg-blue-500 text-white' : 'hover:bg-blue-200'
            }`}
          >
            Trang chủ
          </Link>
        </li>

        {/* Các mục chỉ hiển thị khi đã đăng nhập */}
        {user && (
          <>
            <li>
              <Link
                to="/create"
                className={`block p-3 rounded-md transition-colors font-medium text-gray-800 ${
                  location.pathname === '/create' ? 'bg-blue-500 text-white' : 'hover:bg-blue-200'
                }`}
              >
                Tạo Slide
              </Link>
            </li>

            <li>
              <Link
                to="/dashboard"
                className={`block p-3 rounded-md transition-colors font-medium text-gray-800 ${
                  location.pathname === '/dashboard' ? 'bg-blue-500 text-white' : 'hover:bg-blue-200'
                }`}
              >
                Quản lý
              </Link>
            </li>

            <li>
              <Link
                to="/profile"
                className={`block p-3 rounded-md transition-colors font-medium text-gray-800 ${
                  location.pathname === '/profile' ? 'bg-blue-500 text-white' : 'hover:bg-blue-200'
                }`}
              >
                Thông tin cá nhân
              </Link>
            </li>
          </>
        )}
      </ul>

      {/* Không còn phần thông tin nhỏ ở đây nữa */}
      {/* Trang /profile sẽ hiển thị toàn bộ ở giữa màn hình */}
    </div>
  );
}

export default Sidebar;