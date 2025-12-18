import { useState } from "react";

type imageT = {
  url: string;
  alt: string;
};

const Corousel = ({ images }: { images: imageT[] }) => {
  const [current, setCurrent] = useState<number>(0);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1 < images.length ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 < 0 ? prev - 1 : prev));
  };

  return (
    <div className="Corousel">
      <button className="prev" onClick={handleNext}>
        &#10094
      </button>
      <div className="corousel-slide">
        {images.map((image) => {
          return <img src={image.url} alt={image.alt} />;
        })}
      </div>
      <button className="next" onClick={handlePrev}>
        &#10095
      </button>
      <div className="dots">
        {Array.from({ length: images.length }, (_, idx) => (
          <div
            className={`dot ${current === idx ? "active" : ""}`}
            onClick={() => setCurrent(idx)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Corousel;
