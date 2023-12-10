import React from "react";
import {
  ReactCompareSlider,
  ReactCompareSliderHandle,
} from "react-compare-slider";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
interface CustomHandleProps {
  style?: React.CSSProperties;
  // imageSource?: string;
  imageSourceOne?: string;
  imageSourceTwo?: string;
  grayScale: number
}

const CustomHandle: React.FC<CustomHandleProps> = ({ style, imageSourceOne, imageSourceTwo, grayScale, ...props }) => {

  return (
    <>
      <ReactCompareSlider
        {...props}
        handle={
          <div className="slider-wrapper">
          <span className="before-container"><p className="before-after-text">Before</p></span>
          <ReactCompareSliderHandle
            buttonStyle={{
              backdropFilter: undefined,
              background: "white",
              border: 0,
              color: "#333",
              width: "40px",
              height: "40px",
              // transform: "translateX(-10px)"
            }}
          />
          <span className="after-container"><p className="before-after-text">After</p></span>
          </div>
        }
        itemOne={
          <LazyLoadImage
            alt="one"
            effect="blur"
            src={imageSourceOne}
            placeholderSrc={imageSourceOne}
            // width="100%"
            style={{ filter: `grayscale(${grayScale}%)`, maxWidth:"100%", maxHeight:"100%", objectFit:"cover", borderRadius: "10px" }}
          />
        }
        itemTwo={
          <LazyLoadImage
            alt="two"
            effect="blur"
            placeholderSrc={imageSourceTwo}
            src={imageSourceTwo}
            style={{ maxWidth:"100%", maxHeight:"100%", objectFit:"cover", borderRadius: "10px" }}
          />
        }
        boundsPadding={0}
        style={{
          display: "flex",
          maxWidth: "100%",
          maxHeight: "100%",
          borderRadius: "10px",
          // objectFit:"cover",
          ...style,
        }}
      />
    </>
  );
};

export default CustomHandle;
