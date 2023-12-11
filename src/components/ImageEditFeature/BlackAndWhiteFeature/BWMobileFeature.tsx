import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
} from "@mui/material";
import React, { useState, useCallback, useEffect } from "react";
// import CropIcon from "../../../svg/CropIcon";
import FlipBack from "../../../svg/FlipBack";
import FlipFront from "../../../svg/FlipFront";
// import Rotate from "../../../svg/Rotate";
import Brightness from "../../../svg/Brightness";
import Contrast from "../../../svg/Contrast";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { ConvertedImages } from "../../../interfaces/Interfaces";
import CustomSlider from "../../CustomSlider";
import { muiStyle } from "../../../theme/MuiStyle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

interface IProps {
  setOnHover?: (isHover: boolean) => void;
  setImgFormat: (formate: string) => void;
  imageFormate: string;
  updateImage: File | undefined;
  setConvertedImages: (convertedImages: ConvertedImages) => void;
  convertedImages: ConvertedImages;
  props?: boolean;
  setCropImage: (cropImage: boolean) => void;
  cropImage: boolean;
  setIconIndex: (iconIndex: number | null) => void;
  iconIndex: number | null;
  setLoading: (loading: boolean) => void;
  loading: boolean;
  setImgSetting: (imgSetting: boolean) => void;
}

const BWMobileFeature: React.FC<IProps> = ({
  setImgFormat,
  imageFormate,
  setOnHover,
  setConvertedImages,
  props,
  updateImage,
  setCropImage,
  cropImage,
  setIconIndex,
  iconIndex,
  setLoading,
  setImgSetting
}) => {
  const [saveConfirm, setSaveConfirm] = useState(false);
  // const [croppedImage , setCroppedImage] = useState();
  const [flipHorizontal, setFlipHorizontal] = useState<boolean>(false);
  const [flipVertical, setFlipVertical] = useState<boolean>(false);
  const [rotation] = useState(0);
  const [applyCrop, setApplyCrop] = useState<boolean>(false);
  const [brightness, setBrightness] = useState(false);
  const [brightnessValue, setBrightnessValue] = useState<number>(10);
  const [contrast, setContrast] = useState(false);
  const [contrastValue, setContrastValue] = useState(10);

  const imgEnhancement = useCallback(
    (
      horizontal: boolean,
      vertical: boolean,
      rotate: number,
      crop: boolean,
      bright: number,
      contra: number
    ) => {
      setLoading(true);
      const reader = new FileReader();
      reader.onload = (event: ProgressEvent<FileReader>) => {
        const image = new Image();
        if (event.target?.result) {
          image.src = event.target.result as string;

          image.onload = () => {
            let transformedCanvas = document.createElement("canvas");
            const ctx: CanvasRenderingContext2D | null =
              transformedCanvas.getContext("2d");
            transformedCanvas.width = image.width;
            transformedCanvas.height = image.height;
            if (ctx) {
              if (horizontal || vertical || bright || contra) {
                let filter = "";
                if (bright) {
                  filter += `brightness(${bright / 10}) `;
                }

                if (contra) {
                  filter += `contrast(${contra / 10})`;
                }

                ctx.filter = filter;

                if (flipHorizontal) {
                  ctx.translate(image.width, 0);
                  ctx.scale(-1, 1);
                }

                if (flipVertical) {
                  ctx.translate(0, image.height);
                  ctx.scale(1, -1);
                }

                ctx.drawImage(image, 0, 0, image.width, image.height);
              }
            }

            if (rotate !== 0) {
              const tempCanvas = document.createElement("canvas");
              const tempCtx = tempCanvas.getContext("2d");

              const rotatedWidth =
                Math.abs(image.height * Math.sin(rotation * Math.PI - 90)) +
                Math.abs(image.width * Math.cos(rotation * Math.PI - 90));
              const rotatedHeight =
                Math.abs(image.height * Math.cos(rotation * Math.PI - 90)) +
                Math.abs(image.width * Math.sin(rotation * Math.PI - 90));

              tempCanvas.width = rotatedWidth;
              tempCanvas.height = rotatedHeight;

              tempCtx!.translate(rotatedWidth / 2, rotatedHeight / 2);
              tempCtx!.rotate((rotation * Math.PI) / 180);
              tempCtx!.drawImage(
                transformedCanvas,
                -image.width / 2,
                -image.height / 2
              );

              transformedCanvas = tempCanvas;
            }

            const pngUrl = transformedCanvas.toDataURL("image/png");
            const jpgUrl = transformedCanvas.toDataURL("image/jpeg");
            const gifUrl = transformedCanvas.toDataURL("image/gif");

            setConvertedImages({
              png: pngUrl,
              jpg: jpgUrl,
              gif: gifUrl,
            });
            setCropImage(false);
          };
        }
        setLoading(false);
      };

      reader.readAsDataURL(updateImage as File);
    },
    [
      flipHorizontal,
      flipVertical,
      rotation,
      setConvertedImages,
      setCropImage,
      setLoading,
      updateImage,
    ]
  );

  useEffect(() => {
    imgEnhancement(
      flipHorizontal,
      flipVertical,
      rotation,
      applyCrop,
      brightnessValue,
      contrastValue
    );
  }, [
    applyCrop,
    // brightnessValue,
    // contrastValue,
    flipHorizontal,
    flipVertical,
    imgEnhancement,
    rotation,
  ]);

  const handleCrop = () => {
    if (props) {
      setApplyCrop(true);
      imgEnhancement(
        flipHorizontal,
        flipVertical,
        rotation,
        true,
        brightnessValue,
        contrastValue
      );
    }
  };

  const handleFlipHorizontal = () => {
    if (props) {
      setIconIndex(0);
      setFlipHorizontal((prev) => !prev);
    }
  };

  const handleFlipVertical = () => {
    if (props) {
      setIconIndex(1);
      setFlipVertical((prev) => !prev);
    }
  };

  // const handleRotate = () => {
  //   if (props) {
  //     // Rotate by 90 degrees
  //     setRotation((prevRotation) => (prevRotation + 90) % 360);
  //   }
  // };

  const handleBrightness = () => {
    if (props) {
      imgEnhancement(
        flipHorizontal,
        flipVertical,
        rotation,
        applyCrop,
        brightnessValue,
        contrastValue
      );
      setBrightness(false);
      setContrast(false);
    }
  };

  const handleConfirm = () => {
    if (props) {
      setSaveConfirm((prev) => !prev);
      setOnHover && setOnHover(false);
    }
  };

  const handleRevert = () => {
    if (props) {
      setConvertedImages({
        png: "",
        jpg: "",
        gif: "",
      });
      setSaveConfirm(false);
      setApplyCrop(false);
      setBrightnessValue(10);
      setContrastValue(10);
    }
  };

  const handleCancel = () => {
    if (props) {
      setOnHover && setOnHover(false);
      setCropImage(false);
      setConvertedImages({
        png: "",
        jpg: "",
        gif: "",
      });
    }
  };

  const cancelCrop = () => {
    if (props) {
      setCropImage(false);
      setConvertedImages({
        png: "",
        jpg: "",
        gif: "",
      });
    }
  };

  const cancelBrightness = () => {
    if (props) {
      if (contrast) {
        setContrast(false);
        setContrastValue((prev) => prev);
      }
      if (brightness) {
        setBrightness(false);
        setBrightnessValue((prev) => prev);
      }
    }
  };

  return (
    <>
      <div className="setting-container">
        <span
          className="arrow"
          onClick={()=>setImgSetting(false)}
        >
          <ArrowBackIcon fontSize="large" />
        </span>
        <div style={{width:"65%"}}><h1 className="img-setting-txt">Image Settings</h1></div>
      </div>
      <Box p={3}>
      <h1 className="sub-setting-txt">Basic Tools:</h1>
      {cropImage || brightness || contrast ? (
        <Box display={"flex"} gap={2}>
          {brightness || contrast ? (
            <>
              <Box pl={2} width={"90%"} pt={1}>
                {brightness ? (
                  <CustomSlider
                    setNumber={setBrightnessValue}
                    number={brightnessValue}
                    sliderKey="sliderA"
                  />
                ) : (
                  <CustomSlider
                    setNumber={setContrastValue}
                    number={contrastValue}
                    sliderKey="sliderB"
                  />
                )}
              </Box>
              <Button
                className="exposureCancelbtn"
                sx={muiStyle.exposureCancelbtn}
                variant="outlined"
                onClick={cancelBrightness}
              >
                Cancel
              </Button>
              <Button
                className="exposureSavebtn"
                sx={muiStyle.exposureSavebtn}
                variant="contained"
                onClick={handleBrightness}
              >
                Apply
              </Button>
            </>
          ) : (
            <>
              <Button
                className="exposureCancelbtn"
                sx={muiStyle.exposureCancelbtn}
                variant="outlined"
                onClick={cancelCrop}
              >
                Cancel
              </Button>
              <Button
                className="exposureSavebtn"
                sx={muiStyle.exposureSavebtn}
                variant="contained"
                onClick={handleCrop}
              >
                Apply
              </Button>
            </>
          )}
        </Box>
      ) : (
        <Grid gap={{ lg: 2, xl: 2, md: 2, sm: 1, xs: 2 }} container mt={2}>
          {/* <Grid
              sx={{ cursor: "pointer" }}
              textAlign={"center"}
              onClick={() => setCropImage(true)}
            >
              <CropIcon />
              <p className="ratio-txt">Crop</p>
            </Grid> */}
          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={handleFlipHorizontal}
          >
            <FlipBack iconIndex={iconIndex} index={0} />
            <p className="ratio-txt">Horizontal Flip</p>
          </Grid>
          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={handleFlipVertical}
          >
            <FlipFront iconIndex={iconIndex} index={1} />
            <p className="ratio-txt">Vertical Flip</p>
          </Grid>
          {/* <Grid
              sx={{ cursor: "pointer" }}
              textAlign={"center"}
              onClick={handleRotate}
            >
              <Rotate />
              <p className="ratio-txt">Rotate</p>
            </Grid> */}
          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={() => {
              props && setBrightness(true);
              setIconIndex(2);
            }}
          >
            <Brightness iconIndex={iconIndex} index={2} />
            <p className="ratio-txt">Brightness</p>
          </Grid>
          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={() => {
              props && setContrast(true);
              setIconIndex(3);
            }}
          >
            <Contrast iconIndex={iconIndex} index={3} />
            <p className="ratio-txt">Contrast</p>
          </Grid>
        </Grid>
      )}
      {/* <h1 className="sub-setting-txt">Filters</h1>
        <Box
          width={"100%"}
          display={"flex"}
          flexWrap={"wrap"}
          gap={{ xl: 2, lg: 1, md: 1 }}
        >
          <div className="filter-container">Basic</div>
          <div className="filter-container">Natural</div>
          <div className="filter-container">Dramatic</div>
          <div className="filter-container">Natural</div>
          <div className="filter-container">Dramatic</div>
          <div className="filter-container">Vivid</div>
          <div className="filter-container">Basic</div>
        </Box> */}
      <h1 className="sub-setting-txt">Target format</h1>
      <p className="save-target-txt">Save image as</p>
      <FormControl sx={{ minWidth: "50%", height: "5%" }}>
        <Select
          value={imageFormate}
          onChange={(e) => setImgFormat(e.target.value)}
          displayEmpty
          inputProps={{ "aria-label": "Without label" }}
          IconComponent={KeyboardArrowDownRoundedIcon}
          disabled={props ? false : true}
        >
          <MenuItem value={"png"}>PNG</MenuItem>
          <MenuItem value={"jpg"}>JPG</MenuItem>
          <MenuItem value={"jpeg"}>JPEG</MenuItem>
          <MenuItem value={"gif"}>GIF</MenuItem>
        </Select>
      </FormControl>
      <div className="resize-btn-wrapper">
        <button className="resize-cancel-btn" onClick={handleRevert}>
          Revert
        </button>
        <button className="resize-cancel-btn" onClick={handleCancel}>
          Cancel
        </button>
        {saveConfirm ? (
          <button className="resize-review-btn" onClick={handleConfirm}>
            Confirm
          </button>
        ) : (
          <button
            className="resize-review-btn"
            onClick={() => setSaveConfirm((prev) => !prev)}
          >
            Save
          </button>
        )}
      </div>
      </Box>
    </>
  );
};

export default BWMobileFeature;
