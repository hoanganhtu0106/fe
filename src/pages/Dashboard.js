import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [isVisible, setIsVisible] = useState(false);
  const presentations = [
    { id: 1, title: 'Trình chiếu AI', date: '2025-10-15' },
    { id: 2, title: 'Machine Learning', date: '2025-10-14' },
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`container mx-auto p-4 ${isVisible ? 'fade-in' : ''}`}>
      <h1 className="text-2xl font-bold mb-4">Quản Lý Trình Chiếu</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {presentations.map((pres) => (
          <div key={pres.id} className="bg-white p-4 rounded-lg shadow-md fade-in">
            <h3 className="font-bold">{pres.title}</h3>
            <p className="text-sm text-gray-600">Tạo ngày: {pres.date}</p>
            <div className="mt-2 space-x-2">
              <Link to={`/preview/${pres.id}`} className="text-blue-500">Xem trước</Link>
              <button className="text-blue-500">Sửa</button>
              <button className="text-red-500">Xóa</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Dashboard;