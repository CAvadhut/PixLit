import React, { useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { styled } from "@mui/material/styles";
import { Box, Grid } from "@mui/material";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch, { SwitchProps } from "@mui/material/Switch";
import BWImage from "../../svg/BWImage";
import EnhancementIcon from "../../svg/EnhancementIcon";
import BackgroundRemover from "../../svg/BackgroundRemover";
import {
  BackgroundRemoveOneA,
  BackgroundRemoveOneB,
  BackgroundRemoveOneC,
  BackgroundRemoveTwoA,
  BackgroundRemoveTwoB,
  BackgroundRemoveTwoC,
  BlackWhiteOneA,
  BlackWhiteOneB,
  BlackWhiteOneC,
  BlackWhiteTwoA,
  BlackWhiteTwoB,
  BlackWhiteTwoC,
  ImgEnhancementOneA,
  ImgEnhancementOneB,
  ImgEnhancementOneC,
  ImgEnhancementTwoA,
  ImgEnhancementTwoB,
  ImgEnhancementTwoC,
} from "../../constants/constants";
import DemoImageCompare from "../CompareImage/DemoImageCompare";

const IOSSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 62,
  height: 38,
  padding: 0,

  "@media (min-width: 2000px) and (max-width: 3025px)": {
    width: 110,
    height: 65,
    padding: 0,
  },

  "@media (max-width: 1536px)": {
    width: 50,
    height: 30,
    padding: 0,
  },

  "@media (max-width: 800px)": {
    width: 40,
    height: 20,
    padding: 0,
  },

  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: 3,
    transitionDuration: "300ms",

    "@media (min-width: 2000px) and (max-width: 3025px)": {
      margin: 6,
    },

    "&.Mui-checked": {
      transform: "translateX(24px)",
      color: "#fff",
      "@media (max-width: 1536px)": {
        transform: "translateX(18px)",
      },

      "@media (min-width: 2000px) and (max-width: 3025px)": {
        transform: "translateX(50px)",
      },

      "& + .MuiSwitch-track": {
        backgroundColor: "#C23373",
        opacity: 1,
        border: 0,
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.5,
      },
    },
    "&.Mui-focusVisible .MuiSwitch-thumb": {
      color: "#33cf4d",
      border: "6px solid #fff",
    },
    "&.Mui-disabled .MuiSwitch-thumb": {
      color:
        theme.palette.mode === "light"
          ? theme.palette.grey[100]
          : theme.palette.grey[600],
    },
    "&.Mui-disabled + .MuiSwitch-track": {
      opacity: theme.palette.mode === "light" ? 0.7 : 0.3,
    },
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    width: 32,
    height: 32,
    "@media (min-width: 2000px) and (max-width: 3025px)": {
      boxSizing: "border-box",
      width: 50,
      height: 50,
    },
    "@media (max-width: 1536px)": {
      boxSizing: "border-box",
      width: 25,
      height: 24,
    },
    "@media (max-width: 800px)": {
      boxSizing: "border-box",
      width: 15,
      height: 14,
    },
  },
  "& .MuiSwitch-track": {
    borderRadius: 36 / 2,
    backgroundColor: "#D5D5D7",
    opacity: 1,
    transition: theme.transitions.create(["background-color"], {
      duration: 500,
    }),
    "@media (min-width: 2000px) and (max-width: 3025px)": {
      borderRadius: 75 / 2,
    },
  },
}));

interface IProps {}

const ProductDemo: React.FC<IProps> = () => {
  const [blackWhiteToggle, setBlackWhiteToggle] = useState(true);
  const [EnhancementToggle, setEnhancementToggle] = useState(false);
  const [backgroundToggle, setBackgroundToggle] = useState(false);
  const [sourceOne, setSourceOne] = useState(BlackWhiteTwoA);
  const [sourceTwo, setSourceTwo] = useState(BlackWhiteOneA);
  const [grayScale, setGrayScale] = useState(0);
  const [highlightOneImg, setHighLightOneImg] = useState(true);
  const [highlightTwoImg, setHighLightTwoImg] = useState(false);
  const [highlightThreeImg, setHighLightThreeImg] = useState(false);

  const changeBlackWhite = (e: React.SyntheticEvent, checked: boolean) => {
    const value = checked;
    if (value) {
      setBackgroundToggle(false);
      setBlackWhiteToggle(true);
      setEnhancementToggle(false);
    } else {
      setBackgroundToggle(false);
      setBlackWhiteToggle(false);
      setEnhancementToggle(false);
    }
    setSourceOne(BlackWhiteTwoA);
    setSourceTwo(BlackWhiteOneA);
    setGrayScale(0);
    setHighLightOneImg(true);
    setHighLightTwoImg(false);
    setHighLightThreeImg(false);
  };

  const changeEnhancement = (e: React.SyntheticEvent, checked: boolean) => {
    const value = checked;
    if (value) {
      setBackgroundToggle(false);
      setBlackWhiteToggle(false);
      setEnhancementToggle(true);
    } else {
      setBackgroundToggle(false);
      setBlackWhiteToggle(false);
      setEnhancementToggle(false);
    }
    setSourceOne(ImgEnhancementOneA);
    setSourceTwo(ImgEnhancementTwoA);
    setGrayScale(0);
    setHighLightOneImg(true);
    setHighLightTwoImg(false);
    setHighLightThreeImg(false);
  };

  const changeBackground = (e: React.SyntheticEvent, checked: boolean) => {
    const value = checked;
    if (value) {
      setBackgroundToggle(true);
      setBlackWhiteToggle(false);
      setEnhancementToggle(false);
    } else {
      setBackgroundToggle(false);
      setBlackWhiteToggle(false);
      setEnhancementToggle(false);
    }
    setSourceOne(BackgroundRemoveOneA);
    setSourceTwo(BackgroundRemoveTwoA);
    setGrayScale(0);
    setHighLightOneImg(true);
    setHighLightTwoImg(false);
    setHighLightThreeImg(false);
  };

  const removeBgone = () => {
    setSourceOne(BackgroundRemoveOneA);
    setSourceTwo(BackgroundRemoveTwoA);
    setHighLightOneImg(true);
    setHighLightTwoImg(false);
    setHighLightThreeImg(false);
  };

  const removeBgtwo = () => {
    setSourceOne(BackgroundRemoveOneB);
    setSourceTwo(BackgroundRemoveTwoB);
    setHighLightOneImg(false);
    setHighLightTwoImg(true);
    setHighLightThreeImg(false);
  };

  const removeBgthree = () => {
    setSourceOne(BackgroundRemoveOneC);
    setSourceTwo(BackgroundRemoveTwoC);
    setHighLightOneImg(false);
    setHighLightTwoImg(false);
    setHighLightThreeImg(true);
  };

  const changeBwone = () => {
    setSourceOne(BlackWhiteTwoA);
    setSourceTwo(BlackWhiteOneA);
    setHighLightOneImg(true);
    setHighLightTwoImg(false);
    setHighLightThreeImg(false);
  };

  const changeBwtwo = () => {
    setSourceOne(BlackWhiteOneB);
    setSourceTwo(BlackWhiteTwoB);
    setHighLightOneImg(false);
    setHighLightTwoImg(true);
    setHighLightThreeImg(false);
  };

  const changeBwthree = () => {
    setSourceOne(BlackWhiteTwoC);
    setSourceTwo(BlackWhiteOneC);
    setHighLightOneImg(false);
    setHighLightTwoImg(false);
    setHighLightThreeImg(true);
  };

  const changeEnhanceone = () => {
    setSourceOne(ImgEnhancementOneA);
    setSourceTwo(ImgEnhancementTwoA);
    setHighLightOneImg(true);
    setHighLightTwoImg(false);
    setHighLightThreeImg(false);
  };

  const changeEnhancetwo = () => {
    setSourceOne(ImgEnhancementOneB);
    setSourceTwo(ImgEnhancementTwoB);
    setHighLightOneImg(false);
    setHighLightTwoImg(true);
    setHighLightThreeImg(false);
  };

  const changeEnhancethree = () => {
    setSourceOne(ImgEnhancementOneC);
    setSourceTwo(ImgEnhancementTwoC);
    setHighLightOneImg(false);
    setHighLightTwoImg(false);
    setHighLightThreeImg(true);
  };

  return (
    <>
      <Box pb={"6%"} mt={{ xs: 5, sm: 0 }}>
        <h1 className="heading">Product Demo</h1>
        <p className="sub-heading">Experience the Magic: Pixlit in Action</p>
        <Grid container display={"flex"} justifyContent={"center"} mt={5}>
          <Grid item xs={10.2}>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={12} md={7}>
                <Grid container>
                  <Grid item xs={12}>
                    <div className="demo-img-slider-Wrapper">
                      <DemoImageCompare
                        style={undefined}
                        imageSourceOne={sourceOne}
                        imageSourceTwo={sourceTwo}
                        grayScale={grayScale}
                      />
                    </div>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    mt={{ xl: 10, lg: 8, md: 8, sm: 8, xs: 4 }}
                    display={{ xs: "flex", sm: "flex", md: "none" }}
                  >
                    <Grid
                      container
                      spacing={{ xs: 1, sm: 4 }}
                      display={"flex"}
                      justifyContent={"center"}
                      gap={{ xs: 3, sm: 0 }}
                    >
                      {backgroundToggle ? (
                        <>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={BackgroundRemoveOneA}
                              effect="blur"
                              placeholderSrc={BackgroundRemoveOneA}
                              alt="Image Alt"
                              onClick={removeBgone}
                              className="demo-img"
                            />
                          </Grid>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={BackgroundRemoveOneB}
                              effect="blur"
                              placeholderSrc={BackgroundRemoveOneB}
                              alt="Image Alt"
                              onClick={removeBgtwo}
                              className="demo-img"
                            />
                          </Grid>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={BackgroundRemoveOneC}
                              effect="blur"
                              placeholderSrc={BackgroundRemoveOneC}
                              alt="Image Alt"
                              onClick={removeBgthree}
                              className="demo-img"
                            />
                          </Grid>
                        </>
                      ) : EnhancementToggle ? (
                        <>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={ImgEnhancementTwoA}
                              effect="blur"
                              placeholderSrc={ImgEnhancementTwoA}
                              alt="Image Alt"
                              onClick={changeEnhanceone}
                              className="demo-img"
                            />
                            <p className="demo-img-name">Portrait</p>
                          </Grid>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={ImgEnhancementTwoB}
                              effect="blur"
                              placeholderSrc={ImgEnhancementTwoB}
                              alt="Image Alt"
                              onClick={changeEnhancetwo}
                              className="demo-img"
                            />
                          </Grid>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={ImgEnhancementTwoC}
                              effect="blur"
                              placeholderSrc={ImgEnhancementTwoC}
                              alt="Image Alt"
                              onClick={changeEnhancethree}
                              className="demo-img"
                            />
                          </Grid>
                        </>
                      ) : blackWhiteToggle ? (
                        <>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={BlackWhiteTwoA}
                              effect="blur"
                              placeholderSrc={BlackWhiteTwoA}
                              alt="Image Alt"
                              onClick={changeBwone}
                              className="demo-img"
                            />
                          </Grid>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={BlackWhiteOneB}
                              effect="blur"
                              placeholderSrc={BlackWhiteOneB}
                              alt="Image Alt"
                              onClick={changeBwtwo}
                              className="demo-img"
                            />
                          </Grid>
                          <Grid item xs={2}>
                            <LazyLoadImage
                              src={BlackWhiteTwoC}
                              effect="blur"
                              placeholderSrc={BlackWhiteTwoC}
                              alt="Image Alt"
                              onClick={changeBwthree}
                              style={{ maxWidth: "100%" }}
                            />
                          </Grid>
                        </>
                      ) : (
                        ""
                      )}
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} sm={12} md={5} display={"flex"}>
                <Grid container display={"flex"} justifyContent={"center"}>
                  <Grid
                    item
                    xs={12}
                    sm={8}
                    md={12}
                    display={"flex"}
                    flexDirection={"column"}
                    alignItems={"center"}
                    gap={{ xs: 2, sm: 5 }}
                    mt={{ xs: 2, sm: 5, md: 2, lg: 5, xl: 5 }}
                  >
                    <Grid container spacing={2} display={"flex"} justifyContent={{xs:"center", sm: "center", md: "start"}} gap={1}>
                      <Grid item>
                        <BWImage />
                      </Grid>
                      <Grid item xs={7} sm={9} md={8}>
                        <p className="demo-heading">
                          B/W Image to Colored Image
                        </p>

                        <p className="demo-sub-heading">
                          Transform monochrome memories into vibrant visual
                          tales with Pixlit’s instant colorization.
                        </p>
                      </Grid>
                      <Grid
                        xs={2}
                        sm={1}
                        item
                        display={"flex"}
                        justifyContent={"center"}
                        ml={{ xl: 3, lg: 0 }}
                      >
                        <FormControlLabel
                          control={<IOSSwitch sx={{ m: 1 }} />}
                          label=""
                          onChange={(
                            e: React.SyntheticEvent,
                            checked: boolean
                          ) => changeBlackWhite(e, checked)}
                          checked={blackWhiteToggle}
                        />
                      </Grid>
                    </Grid>
                    <Grid container spacing={2} display={"flex"} justifyContent={{xs:"center", sm: "center", md: "start"}} gap={1}>
                      <Grid item>
                        <EnhancementIcon />
                      </Grid>
                      <Grid item xs={7} sm={9} md={8}>
                        <p className="demo-heading">Image Enhancement</p>

                        <p className="demo-sub-heading">
                          Elevate your photos to new heights with Pixlit's
                          intelligent enhancement algorithms for sharper, vivid
                          visuals.
                        </p>
                      </Grid>
                      <Grid
                        xs={2}
                        sm={1}
                        item
                        display={"flex"}
                        justifyContent={"center"}
                        ml={{ xl: 3, lg: 0 }}
                      >
                        <FormControlLabel
                          control={<IOSSwitch sx={{ m: 1 }} />}
                          label=""
                          onChange={(
                            e: React.SyntheticEvent,
                            checked: boolean
                          ) => changeEnhancement(e, checked)}
                          checked={EnhancementToggle}
                        />
                      </Grid>
                    </Grid>

                    <Grid container spacing={2} display={"flex"} justifyContent={{xs:"center", sm: "center", md: "start"}} gap={1}>
                      <Grid item>
                        <BackgroundRemover />
                      </Grid>
                      <Grid item xs={7} sm={9} md={8}>
                        <p className="demo-heading">Background Remover</p>

                        <p className="demo-sub-heading">
                          Seamlessly erase backgrounds with Pixlit's effortless
                          tool, perfect for professional, polished images.
                        </p>
                      </Grid>
                      <Grid
                        xs={2}
                        sm={1}
                        item
                        display={"flex"}
                        justifyContent={"center"}
                        ml={{ xl: 3, lg: 0 }}
                      >
                        <FormControlLabel
                          control={<IOSSwitch sx={{ m: 1 }} />}
                          label=""
                          onChange={(
                            e: React.SyntheticEvent,
                            checked: boolean
                          ) => changeBackground(e, checked)}
                          checked={backgroundToggle}
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
            <Grid
              container
              mt={{ xl: 13, lg: 10, md: 8 }}
              display={{ xs: "none", sm: "none", md: "flex" }}
            >
              <Box
                width={"58%"}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
                gap={4}
              >
                {backgroundToggle ? (
                  <>
                    <div onClick={removeBgone} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={BackgroundRemoveOneA}
                        effect="blur"
                        placeholderSrc={BackgroundRemoveOneA}
                        alt="Image Alt"
                        onClick={removeBgone}
                        className="demo-img"
                        style={{
                          border: highlightOneImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightOneImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                    <div onClick={removeBgtwo} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={BackgroundRemoveOneB}
                        effect="blur"
                        placeholderSrc={BackgroundRemoveOneB}
                        alt="Image Alt"
                        onClick={removeBgtwo}
                        className="demo-img"
                        style={{
                          border: highlightTwoImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightTwoImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                    <div onClick={removeBgthree} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={BackgroundRemoveOneC}
                        effect="blur"
                        placeholderSrc={BackgroundRemoveOneC}
                        alt="Image Alt"
                        onClick={removeBgthree}
                        className="demo-img"
                        style={{
                          border: highlightThreeImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightThreeImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                  </>
                ) : EnhancementToggle ? (
                  <>
                    <div onClick={changeEnhanceone} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={ImgEnhancementTwoA}
                        effect="blur"
                        placeholderSrc={ImgEnhancementTwoA}
                        alt="Image Alt"
                        onClick={changeEnhanceone}
                        className="demo-img"
                        style={{
                          border: highlightOneImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightOneImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                    <div onClick={changeEnhancetwo} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={ImgEnhancementTwoB}
                        effect="blur"
                        placeholderSrc={ImgEnhancementTwoB}
                        alt="Image Alt"
                        onClick={changeEnhancetwo}
                        className="demo-img"
                        style={{
                          border: highlightTwoImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightTwoImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                    <div onClick={changeEnhancethree} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={ImgEnhancementTwoC}
                        effect="blur"
                        placeholderSrc={ImgEnhancementTwoC}
                        alt="Image Alt"
                        onClick={changeEnhancethree}
                        className="demo-img"
                        style={{
                          border: highlightThreeImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightThreeImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                  </>
                ) : blackWhiteToggle ? (
                  <>
                    <div onClick={changeBwone} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={BlackWhiteTwoA}
                        effect="blur"
                        placeholderSrc={BlackWhiteTwoA}
                        alt="Image Alt"
                        onClick={changeBwone}
                        className="demo-img"
                        style={{
                          border: highlightOneImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightOneImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                    <div onClick={changeBwtwo} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={BlackWhiteOneB}
                        effect="blur"
                        placeholderSrc={BlackWhiteOneB}
                        alt="Image Alt"
                        onClick={changeBwtwo}
                        className="demo-img"
                        style={{
                          border: highlightTwoImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightTwoImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                    <div onClick={changeBwthree} style={{ width: "20%" }}>
                      <LazyLoadImage
                        src={BlackWhiteTwoC}
                        effect="blur"
                        placeholderSrc={BlackWhiteTwoC}
                        alt="Image Alt"
                        onClick={changeBwthree}
                        className="demo-img"
                        style={{
                          border: highlightThreeImg
                            ? "2px solid #c23373"
                            : "none",
                          boxShadow: highlightThreeImg
                            ? "0 0 15px #c23373"
                            : "none",
                        }}
                      />
                    </div>
                  </>
                ) : (
                  ""
                )}
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ProductDemo;
