import React from "react";
import { Box, Grid } from "@mui/material";
import EditImg from "../../assets/images/edit-img.jpg";
import UploadIcon from "../../svg/UploadIcon";
import Upload from "../../svg/Upload";
import Download from "../../svg/Dowload";

interface IProps {}

const EditPhoto: React.FC<IProps> = () => {
  return (
    <Box mb={15}>
      <Box pt={0}>
        <h1 className="heading">How to edit photo in PixLit?</h1>
        <p className="sub-heading">
          Apply photo effects to add your own creative flair
        </p>
      </Box>
      <Grid container display={"flex"} justifyContent={"center"}>
        <Grid item xs={11} sm={11.6} md={10.7}>
          <Grid
            container
            spacing={{ xl: 4, lg: 2, md: 2, sm: 4 }}
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            <Grid
              item
              xs={10}
              sm={4}
              md={4}
              lg={4}
              xl={4}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <div className="number-container">1</div>
              <div className="image-container">
                <button className="upload-btn">
                  <UploadIcon />
                  Upload
                </button>
                <p className="pixlit-heading">Upload a photo</p>
                <div className="text-overlay">
                  <p className="pixlit-heading">Upload a photo</p>
                  <div className="para-container">
                    <p className="pixlit-para">
                      Upload or drag and drop a photo to online photo editor to
                      start editing.
                    </p>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid
              item
              xs={10}
              sm={4}
              md={4}
              lg={4}
              xl={4}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <div className="number-container">2</div>
              <div className="image-container">
                <div style={{ position: "relative" }}>
                  <img
                    style={{ maxHeight: "100%", maxWidth: "100%" }}
                    src={EditImg}
                    alt="Image"
                  />
                  <div
                    style={{ position: "absolute", top: "20px", left:"20%" }}
                  >
                    <Upload />
                  </div>
                </div>

                <p className="pixlit-heading">Edit your photo</p>

                <div className="text-overlay">
                  <p className="pixlit-heading">Edit your photo</p>
                  <div className="para-container">
                    <p className="pixlit-para">
                      Colourize black and white images, enhance images, remove
                      backgrounds, or resize images, while also adjusting light,
                      color, and exposure. Apply photo effects to add your own
                      creative flair.
                    </p>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid
              item
              xs={10}
              sm={4}
              md={4}
              lg={4}
              xl={4}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <div className="number-container">3</div>
              <div className="image-container">
                <div style={{ position: "relative" }}>
                  <img
                    style={{ maxHeight: "100%", maxWidth: "100%" }}
                    src={EditImg}
                    alt="Image"
                  />
                  <div
                    style={{ position: "absolute", top: "60%", left:"20%" }}
                  >
                    <Download />
                  </div>
                </div>
                <p className="pixlit-heading">Download & share</p>
                <div className="text-overlay">
                  <p className="pixlit-heading">Download & share</p>
                  <div className="para-container">
                    <p className="pixlit-para">
                      Download your edited photo in high-quality JPG, PNG or
                      other formats.
                    </p>
                  </div>
                </div>
              </div>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EditPhoto;
