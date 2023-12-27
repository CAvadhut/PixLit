import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Box, Grid } from "@mui/material";
import { FeatureOneA, FeatureOneB, FeatureTwoB, FeaturetwoA } from "../../constants/constants";

interface IProps {}

const OurPrimeFeature: React.FC<IProps> = () => {
  return (
    <Box className="prime-feature-container" pb={8} pt={6}>
      <h1 className="heading">Our Prime Features</h1>
      <p className="sub-heading">Unlock the Full Potential of Your Photos</p>
      <Grid container display={"flex"} justifyContent={"center"} mt={7}>
        <Grid item xs={10.2}>
          <Grid
            container
            spacing={{ xl: 15, lg: 15, md: 10, sm: 5 }}
            display={"flex"}
            justifyContent={"space-between"}
          >
            <Grid item xs={12} sm={5.5} display={"flex"} gap={0.3}>
              <LazyLoadImage
                src={FeatureOneA}
                width={"100%"}
                height={"100%"}
                effect="blur"
                placeholderSrc={FeatureOneA}
                alt="Image Alt"
                style={{
                  borderTopLeftRadius: "10px",
                  borderBottomLeftRadius: "10px",
                }}
              />
              <LazyLoadImage
                src={FeatureOneB}
                width={"100%"}
                height={"100%"}
                effect="blur"
                placeholderSrc={FeatureOneB}
                alt="Image Alt"
                style={{
                  borderTopRightRadius: "10px",
                  borderBottomRightRadius: "10px",
                }}
              />
            </Grid>
            <Grid
              xs={12}
              sm={6.3}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
              item
            >
              <h1 className="inner-heading">B/W Image to Colored Image</h1>
              <p className="inner-paragraph">
                Transform the past into vibrant reality with our B/W to Color
                feature. Simply upload your black and white image, and watch
                Pixlit's advanced algorithms work their magic. Within moments,
                your monochrome image springs to life, beautifully colorized and
                ready to tell a colorful tale.
              </p>
              <p className="sub-inner-paragraph"></p>
              <p className="sub-inner-paragraph"></p>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Grid container display={"flex"} justifyContent={"center"} mt={{xs:0, sm: 10}}>
        <Grid item xs={10.2}>
          <Grid
            container
            display={"flex"}
            justifyContent={"space-between"}
            flexDirection={{ xs: "column-reverse", sm: "row" }}
          >
            <Grid
              item
              xs={12}
              sm={6}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
            >
              <h1 className="inner-heading">Background Remover</h1>
              <p className="inner-paragraph">
              Content: Say goodbye to distracting backgrounds with Pixlit's
                Background Remover feature. Unlike other platforms, we've
                simplified the process for you. Just upload your image, and
                voila – the background is seamlessly removed. No need for
                cumbersome comparison sliders; Pixlit instantly presents your
                processed image, perfectly isolated and ready for your creative
                endeavours.
              </p>
              <p className="sub-inner-paragraph">
                
              </p>
              <p className="sub-inner-paragraph"></p>
            </Grid>
            <Grid item xs={12} sm={5.5} display={"flex"} gap={0.3}>
              <LazyLoadImage
                src={FeaturetwoA}
                width={"100%"}
                height={"100%"}
                effect="blur"
                placeholderSrc={FeaturetwoA}
                alt="Image Alt"
                style={{
                  borderTopLeftRadius: "10px",
                  borderBottomLeftRadius: "10px",
                }}
              />
              <LazyLoadImage
                src={FeatureTwoB}
                width={"100%"}
                height={"100%"}
                effect="blur"
                placeholderSrc={FeatureTwoB}
                alt="Image Alt"
                style={{
                  borderTopRightRadius: "10px",
                  borderBottomRightRadius: "10px",
                }}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default OurPrimeFeature;
