import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`container mx-auto p-4 text-center ${isVisible ? 'fade-in' : ''}`}>
      <h1 className="text-4xl font-bold mb-4">Tạo Trình Chiếu Thông Minh với AI</h1>
      <p className="text-lg mb-6">Chỉ cần nhập chủ đề hoặc văn bản, AI sẽ tự động tạo slide đẹp mắt cho bạn!</p>
      <Link
        to="/create"
        className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
      >
        Bắt Đầu Ngay
      </Link>
      <div className="mt-8">
        <img
          src="https://via.placeholder.com/600x300?text=AI+Illustration"
          alt="AI Illustration"
          className="mx-auto rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}
export default Home;