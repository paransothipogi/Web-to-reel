import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Timeline from "../components/Editor/Timeline";

export default function Editor() {
  const location = useLocation();
  const navigate = useNavigate();
  const { slides: initialSlides = [] } = location.state || {};
  const [slides, setSlides] = useState(initialSlides);

  function handleReorder(newSlides) {
    setSlides(newSlides);
  }
  function handleCaptionChange(id, newCaption) {
    setSlides(slides.map(slide =>
      slide.id === id ? { ...slide, caption: newCaption } : slide
    ));
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-white to-blue-50 px-5 py-10 flex flex-col items-center">
      <div className="w-full max-w-2xl mx-auto">
        <button 
          className="mb-6 text-blue-700 underline"
          onClick={() => navigate(-1)}
        >← Back</button>
        <h2 className="text-2xl font-bold text-gray-700 mb-6">Edit Your Reel</h2>
        <Timeline 
          slides={slides}
          onReorder={handleReorder}
          onCaptionChange={handleCaptionChange}
        />
        <button className="mt-8 py-3 px-6 bg-green-500 text-white rounded-lg text-lg hover:bg-green-600 transition">
          Download Draft (Coming Soon)
        </button>
        <div className="mt-6 text-gray-400 text-center">
          3D transitions, multiple styles, and smart editing coming soon!
        </div>
      </div>
    </div>
  );
}
