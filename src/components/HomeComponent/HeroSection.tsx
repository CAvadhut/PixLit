import { useContext } from "react";
import { Box, Grid } from "@mui/material";

import ProductDemo from "./ProductDemo";
import { CreateContext } from "../../App";
import EditPhoto from "./EditPhoto";
import ImageSlider from "../ImageSlider";

const HeroSection = () => {
  const { setOpenDropDown } = useContext(CreateContext);
  console.log('hero section');

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
      /* you can also use 'auto' behaviour 
         in place of 'smooth' */
    });
    setOpenDropDown((prev: boolean) => !prev);
  };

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
              <button className="try-me" onClick={scrollToTop}>
                Try PixLit
              </button>
            </Grid>
            <Grid item xs={12} sm={6} pl={{ xl: 15, lg: 12, md: 10, sm: 2 }}>
              <ImageSlider />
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
        <EditPhoto />
      </Box>
    </Box>
  );
};

export default HeroSection;
