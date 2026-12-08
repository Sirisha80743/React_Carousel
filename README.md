# Ex05 Image Carousel
## Date:08-12-2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM

## App.jsx:

```jsx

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

```

## App.css

```css

.app {
  text-align: center;
  padding: 30px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #222;
  margin-bottom: 30px;
}

.carousel {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.carousel img {
  width: 550px;
  height: 350px;
  object-fit: cover;
  border-radius: 12px;
}

.carousel button {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 12px 18px;
  font-size: 22px;
  cursor: pointer;
  border-radius: 5px;
}

.carousel button:hover {
  background-color: #0056b3;
}

.dots {
  margin-top: 20px;
}

.dots span {
  display: inline-block;
  width: 12px;
  height: 12px;
  background-color: #bbb;
  border-radius: 50%;
  margin: 5px;
  cursor: pointer;
}

.dots .active {
  background-color: #007bff;
}

p {
  font-size: 16px;
  color: #555;
}

```
## index.css
```css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #f2f2f2;
}

```

## main.jsx

```jsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```


## OUTPUT
![alt text](image1.png)

![alt text](image.png)

![alt text](image3.png)

![alt text](image4.png)

![alt text](image2.png)
## RESULT
The program for creating Image Carousel using React is executed successfully.