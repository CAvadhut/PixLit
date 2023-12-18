import { useEffect, useRef, useState, useContext } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Box, Grid } from "@mui/material";
import CaroselLineOne from "../../assets/images/carosel-line1.png";
import CaroselLineTwo from "../../assets/images/carosel-line-bg.png";
import ProductDemo from "./ProductDemo";
import { CreateContext } from "../../App";
import EditPhoto from "./EditPhoto";
import { SliderImageOne, SliderImageThree, SliderImageTwo } from "../../constants/constants";

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const intervalRef = useRef<number | null>(null);
  const { setOpenDropDown } = useContext(CreateContext);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
      /* you can also use 'auto' behaviour 
         in place of 'smooth' */
    });
    setOpenDropDown((prev: boolean) => !prev);
  };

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
    <Box className="container" pt={{ xs: 3, sm: 3, md: 3, lg: 3, xl: 4 }}>
      <Grid container>
        <Grid
          item
          xs={12}
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Grid
            container
            display={"flex"}
            justifyContent={"center"}
            flexDirection={{ xs: "column-reverse", sm: "row" }}
            lineHeight={0.5}
          >
            <Grid
              item
              xs={12}
              sm={4.5}
              md={5}
              lg={4.7}
              xl={4.9}
              p={{ xs: 4, sm: 0 }}
              pl={{ sm: 0, md: 4, lg: 4, xl: 4 }}
            >
              <h1 className="hero-section-heading">
                The online photo editor built for creators
              </h1>
              <p className="hero-section-sub-heading">
                Experience the magic of artificial intelligence at your
                fingertips. Pixlit's smart algorithms analyze your photos and
                suggest enhancements, ensuring you achieve professional-grade
                results every time. From intelligent retouching to background
                removal, Pixlit's AI capabilities redefine the way you edit
                images, making the process smarter, faster, and more enjoyable.
              </p>
              <button
                className="try-me"
                onClick={scrollToTop}
              >
                Try PixLit
              </button>
            </Grid>
            <Grid xs={12} sm={6} item pl={{ xl: 15, lg: 12, md: 10, sm: 2 }}>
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
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <Box
        pt={{
          sm: 8,
          md: 8,
          lg: 12,
          xl:
            window.innerWidth > 2000 && window.innerWidth <= 2500
              ? 30
              : window.innerWidth > 2500
              ? 32
              : 20,
        }}
      >
        <ProductDemo />
        <EditPhoto/>
      </Box>
    </Box>
  );
};

export default HeroSection;
