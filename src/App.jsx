import "./App.css";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import { useEffect, useState } from "react";
import { IMAGE_CONTEXT } from "./data/image_context.js";

function App() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    setImages(IMAGE_CONTEXT);
  }, []);

  return (
    <>
      <Header />
      {images.length > 0 && (
        <Hero key={images[0].id} image={images[0]} text={"Dan Photography"} />
      )}
    </>
  );
}

export default App;
