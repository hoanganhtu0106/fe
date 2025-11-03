import { useState, useEffect } from 'react';
import { ClipLoader } from 'react-spinners';
import SlideEditor from '../components/SlideEditor';

function CreatePresentation() {
  const [input, setInput] = useState({ topic: '', text: '' }); // ĐÃ BỎ URL
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSlides([
        { id: 1, title: 'Slide 1', content: 'Nội dung slide 1', image: 'https://via.placeholder.com/300x150' },
        { id: 2, title: 'Slide 2', content: 'Nội dung slide 2', image: 'https://via.placeholder.com/300x150' },
      ]);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className={`container mx-auto p-4 ${isVisible ? 'fade-in' : ''}`}>
      <h1 className="text-2xl font-bold mb-4">Tạo Trình Chiếu</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6">
        {/* Chỉ còn Chủ đề */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Chủ đề</label>
          <input
            name="topic"
            value={input.topic}
            onChange={handleInputChange}
            className="w-full border p-2 rounded-md"
            placeholder="Nhập chủ đề (ví dụ: AI trong giáo dục)"
          />
        </div>

        {/* Chỉ còn Văn bản */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Văn bản</label>
          <textarea
            name="text"
            value={input.text}
            onChange={handleInputChange}
            className="w-full border p-2 rounded-md"
            placeholder="Nhập nội dung chi tiết hoặc dán văn bản dài..."
            rows="6"
          />
        </div>

        {/* Nút Tạo Slide */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 font-medium"
        >
          Tạo Slide
        </button>
      </form>

      {/* Hiển thị spinner hoặc slide editor */}
      {loading ? (
        <div className="flex justify-center">
          <ClipLoader color="#36d7b7" loading={loading} size={50} />
        </div>
      ) : (
        slides.length > 0 && <SlideEditor slides={slides} setSlides={setSlides} />
      )}
    </div>
  );
}

export default CreatePresentation;