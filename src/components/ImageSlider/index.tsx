import { useEffect, useRef, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import {
  SliderImageOne,
  SliderImageThree,
  SliderImageTwo,
} from "../../constants/constants";
import CaroselLineOne from "../../assets/images/carosel-line1.png";
import CaroselLineTwo from "../../assets/images/carosel-line-bg.png";
import { Box } from "@mui/material";

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const autoSlide = () => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % 3);
    };

    intervalRef.current = window.setInterval(autoSlide, 1000);

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);
  return (
    <>
      <input
        type="radio"
        name="slider"
        className="item-1"
        id="item-1-1"
        checked={currentIndex === 0}
        readOnly
      />
      <input
        type="radio"
        name="slider"
        className="item-2"
        id="item-2-2"
        checked={currentIndex === 1}
        readOnly
      />
      <input
        type="radio"
        name="slider"
        className="item-3"
        id="item-3-3"
        checked={currentIndex === 2}
        readOnly
      />
      <Box
        className="cards"
        position={"relative"}
        height={{ xs: "180px", sm: "90%" }}
      >
        <label className="card-1" htmlFor="item-1-1">
          <LazyLoadImage
            src={SliderImageOne}
            width={"100%"}
            height={"100%"}
            effect="blur"
            placeholderSrc={SliderImageOne}
            alt="Image Alt"
          />
        </label>
        <label className="card-2" htmlFor="item-2-2">
          <LazyLoadImage
            src={SliderImageThree}
            width={"100%"}
            height={"100%"}
            effect="blur"
            placeholderSrc={SliderImageThree}
            alt="Image Alt"
          />
        </label>
        <label className="card-3" htmlFor="item-3-3">
          <LazyLoadImage
            src={SliderImageTwo}
            width={"100%"}
            height={"100%"}
            effect="blur"
            placeholderSrc={SliderImageTwo}
            alt="Image Alt"
          />
        </label>
      </Box>
      <div className="slider-img-wrapper">
        <img src={CaroselLineTwo} className="carosel-line-img-two" />
        <img
          style={{
            height: "7px",
            width: "80px",
            borderRadius: "2px",
          }}
          src={CaroselLineOne}
        />
        <img src={CaroselLineTwo} className="carosel-line-img-two" />
      </div>
    </>
  );
};

export default ImageSlider;
