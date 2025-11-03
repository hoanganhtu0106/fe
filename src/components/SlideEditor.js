import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useEffect, useState } from 'react';

function SlideEditor({ slides, setSlides }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const newSlides = Array.from(slides);
    const [moved] = newSlides.splice(result.source.index, 1);
    newSlides.splice(result.destination.index, 0, moved);
    setSlides(newSlides);
  };

  return (
    <div className={`mt-6 ${isVisible ? 'fade-in' : ''}`}>
      <h2 className="text-xl font-bold mb-4">Sửa Slide</h2>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="slides">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              {slides.map((slide, index) => (
                <Draggable key={slide.id} draggableId={slide.id.toString()} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`bg-white p-4 mb-4 rounded-lg shadow-md fade-in`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <h3 className="font-bold">{slide.title}</h3>
                      <p>{slide.content}</p>
                      {slide.image && (
                        <img
                          src={slide.image}
                          alt="Slide"
                          className="w-full h-32 object-cover rounded-md mt-2"
                        />
                      )}
                      <button className="text-blue-500 mt-2">Sửa</button>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
export default SlideEditor;