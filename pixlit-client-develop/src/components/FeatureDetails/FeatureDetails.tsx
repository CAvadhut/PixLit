import React from "react";
import { useNavigate } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Box, Grid } from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import CropIcon from "../../svg/CropIcon";
import FlipBack from "../../svg/FlipBack";
import Rotate from "../../svg/Rotate";
import Brightness from "../../svg/Brightness";
import Contrast from "../../svg/Contrast";

interface IProps {
  heading?: string;
  paragraph1?: string;
  paragraph2?: string;
  link: string;
  ResizeImage: string;
  lowQualityImg?: string;
  btnText?: string;
  props?: boolean;
}

const FeatureDetails: React.FC<IProps> = ({
  heading,
  paragraph1,
  link,
  ResizeImage,
  paragraph2,
  btnText,
  props,
}) => {
  const navigate = useNavigate();
  return (
    <Box
      className="fetures-container"
      pt={{ xs: 3, sm: 3, md: 3, lg: 3, xl: 4 }}
    >
      <Grid container display={"flex"} justifyContent={"center"}>
        <Grid item xs={10.5}>
          <Grid
            container
            display={"flex"}
            flexDirection={{ xs: "column-reverse", sm: "row" }}
            justifyContent={"space-between"}
          >
            <Grid item xs={12} sm={6.5} md={6.5} lg={6} xl={6.3}>
              <h1 className="hero-section-heading">{heading}</h1>
              <p className="hero-section-sub-heading">{paragraph1}</p>
              <p className="hero-section-sub-heading">{paragraph2}</p>
              {props && (
                <>
                  <Grid container gap={6}>
                    <Grid item xs={5} mt={0} mb={0}>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          margin: "5px 0",
                          padding: "0",
                        }}
                      >
                        <div>
                          <CropIcon />
                        </div>
                        <div>
                          <p className="basic-heading">Crop:</p>
                          <p className="basic-sub-heading">
                            {" "}
                            Tailor your image to focus on specific details or
                            remove unwanted elements.
                          </p>
                        </div>
                      </div>
                    </Grid>
                    <Grid item xs={5} mt={0} mb={0}>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          margin: "5px 0",
                          padding: "0",
                        }}
                      >
                        <div>
                          <FlipBack />
                        </div>
                        <div>
                          <p className="basic-heading">Image Flip:</p>
                          <p className="basic-sub-heading">
                            {" "}
                            Instantly mirror or flip your image horizontally or
                            vertically.
                          </p>
                        </div>
                      </div>
                    </Grid>
                  </Grid>
                </>
              )}
              {props && (
                <>
                  <Grid container gap={6}>
                    <Grid item xs={5} mt={0} mb={0}>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          margin: "5px 0",
                          padding: "0",
                        }}
                      >
                        <div>
                          <Brightness />
                        </div>
                        <div>
                          <p className="basic-heading">Brightness:</p>
                          <p className="basic-sub-heading">
                            {" "}
                            Fine-tune luminance for the desired brightness.
                          </p>
                        </div>
                      </div>
                    </Grid>
                    <Grid item xs={5} mt={0} mb={0}>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          margin: "5px 0",
                          padding: "0",
                        }}
                      >
                        <div>
                          <Contrast />
                        </div>
                        <div>
                          <p className="basic-heading">Contrast:</p>
                          <p className="basic-sub-heading">
                            {" "}
                            Enhance visual distinction between elements.
                          </p>
                        </div>
                      </div>
                    </Grid>
                  </Grid>
                </>
              )}

              {props && (
                <>
                  <Grid container gap={6}>
                    <Grid item xs={5} mt={0} mb={0}>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          margin: "5px 0",
                          padding: "0",
                        }}
                      >
                        <div>
                          <Rotate />
                        </div>
                        <div>
                          <p className="basic-heading">Rotate:</p>
                          <p className="basic-sub-heading">
                            {" "}
                            Adjust the orientation for the perfect angle or
                            perspective.
                          </p>
                        </div>
                      </div>
                    </Grid>
                  </Grid>
                </>
              )}
              <button onClick={() => navigate(link)} className="try-me-details">
                {btnText} <EastIcon />
              </button>
            </Grid>
            <Grid
              item
              xs={12}
              sm={4}
              md={4}
              lg={4}
              xl={4.5}
              display={"flex"}
              pt={5}
            >
              {ResizeImage ? (
                <LazyLoadImage
                  src={ResizeImage}
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "cover",
                  }}
                  effect="blur"
                  placeholderSrc={ResizeImage}
                  alt="Image Alt"
                />
              ) : (
                <div className="loader"></div>
              )}
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FeatureDetails;
