
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <h1>Image Carousel</h1>

      <div className="carousel">
        <button onClick={previousImage}>❮</button>

        <img src={images[currentIndex]} alt="Food" />

        <button onClick={nextImage}>❯</button>
      </div>

      <div className="dots">
        {images.map((image, index) => (
          <span
            key={index}
            className={currentIndex === index ? "active" : ""}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>

      <p>
        Image {currentIndex + 1} of {images.length}
      </p>
    </div>
  );
}

export default App;
