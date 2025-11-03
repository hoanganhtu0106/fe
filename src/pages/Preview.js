import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Preview() {
  const { id } = useParams();
  const [isVisible, setIsVisible] = useState(false);
  const slides = [
    { id: 1, title: 'Slide 1', content: 'Nội dung slide 1', image: 'https://via.placeholder.com/600x300' },
    { id: 2, title: 'Slide 2', content: 'Nội dung slide 2', image: 'https://via.placeholder.com/600x300' },
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`container mx-auto p-4 ${isVisible ? 'fade-in' : ''}`}>
      <h1 className="text-2xl font-bold mb-4">Xem Trước (ID: {id})</h1>
      <div className="space-y-6">
        {slides.map((slide) => (
          <div key={slide.id} className="bg-white p-6 rounded-lg shadow-md fade-in">
            <h3 className="font-bold text-lg">{slide.title}</h3>
            <p>{slide.content}</p>
            {slide.image && (
              <img
                src={slide.image}
                alt="Slide"
                className="w-full h-48 object-cover rounded-md mt-2"
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-4">
        <button className="bg-blue-500 text-white p-2 rounded-md mr-2">Xuất PPTX</button>
        <button className="bg-blue-500 text-white p-2 rounded-md">Xuất PDF</button>
      </div>
    </div>
  );
}
export default Preview;