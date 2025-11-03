import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Login() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.password) {
      // Giả lập đăng nhập thành công
      login({ email: formData.email, name: formData.email.split('@')[0] });
      setMessage('Đăng nhập thành công!');
      setTimeout(() => navigate('/create'), 1000);
    } else {
      setMessage('Vui lòng nhập đầy đủ email và mật khẩu.');
    }
  };

  return (
    <div className={`container mx-auto p-4 max-w-md ${isVisible ? 'fade-in' : ''}`}>
      <h1 className="text-2xl font-bold mb-4 text-center">Đăng Nhập</h1>
      {message && <p className="text-center mb-4 text-green-500">{message}</p>}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full border p-2 rounded-md"
            placeholder="Nhập email"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Mật khẩu</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full border p-2 rounded-md"
            placeholder="Nhập mật khẩu"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
        >
          Đăng Nhập
        </button>
      </form>
    </div>
  );
}
export default Login;