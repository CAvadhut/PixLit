import React, { useEffect, useState, useCallback, useContext } from "react";
import { Box, FormControl, Grid, MenuItem, Select } from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import FlipBack from "../../../svg/FlipBack";
import FlipFront from "../../../svg/FlipFront";
import Brightness from "../../../svg/Brightness";
import Contrast from "../../../svg/Contrast";
import CustomSlider from "../../CustomSlider";
import { CreateContext } from "../../../App";
import SaturationIcon from "../../../svg/SaturationIcon";

interface IProps {
  setOnHover?: (isHover: boolean) => void;
  setImgFormat: (formate: string) => void;
  imageFormate: string;
  updateImage: File | undefined;
  setConvertedImages: (convertedImages: string | ArrayBuffer | null) => void;
  convertedImages: string | ArrayBuffer | null;
  props?: boolean;
  setCropImage: (cropImage: boolean) => void;
  cropImage: boolean;
  setIconIndex: (iconIndex: number | null) => void;
  iconIndex: number | null;
  setLoading: (loading: boolean) => void;
  loading: boolean;
  credits: number | undefined;
  setEnableIcons: (enableIcon: boolean) => void;
  enableIcons: boolean;
  setHideSidebar: (hideSidebar: boolean) => void;
  hideSidebar: boolean;
  formatedImg: string | ArrayBuffer | null;
}

const ImageEnhancementFeature: React.FC<IProps> = ({
  setImgFormat,
  imageFormate,
  setOnHover,
  setConvertedImages,
  props,
  updateImage,
  setIconIndex,
  iconIndex,
  setLoading,
  credits,
  setEnableIcons,
  enableIcons,
  setHideSidebar,
  convertedImages,
  formatedImg,
}) => {
  const [saveConfirm, setSaveConfirm] = useState(false);
  const [flipHorizontal, setFlipHorizontal] = useState<boolean>(false);
  const [flipVertical, setFlipVertical] = useState<boolean>(false);
  const [saturation, setSaturation] = useState<boolean>(false);
  const [rotation] = useState(0);
  const [brightness, setBrightness] = useState(false);
  const [brightnessValue, setBrightnessValue] = useState<number>(100);
  const [contrast, setContrast] = useState(false);
  const [contrastValue, setContrastValue] = useState(100);
  const [saturationValue, setSaturationValue] = useState<number>(100);
  const [downlodLoading, setDownlodLoading] = useState(false);

  const contextValue = useContext(CreateContext);
  const setValue = contextValue ? contextValue.setValue : () => {};

  const imgEnhancement = useCallback(
    (
      horizontal: boolean,
      vertical: boolean,
      rotate: number,
      bright: number,
      contra: number,
      saturation: number
    ) => {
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
              console.log(bright, contra, "aaaaaaaa");
              if (horizontal || vertical || bright || contra || saturation) {
                let filter = "";
                if (bright) {
                  filter += `brightness(${bright}%) `;
                }

                if (contra) {
                  filter += `contrast(${contra}%)`;
                }

                if (saturation) {
                  filter += `saturate(${saturation}%)`;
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

            const pngUrl = transformedCanvas.toDataURL("image/png", 0.5);

            setConvertedImages(pngUrl);
          };
        }
        setLoading(false);
      };

      reader.readAsDataURL(updateImage as File);
    },
    [flipHorizontal, flipVertical, rotation, setConvertedImages, updateImage]
  );

  useEffect(() => {
    if (props && enableIcons) {
      imgEnhancement(
        flipHorizontal,
        flipVertical,
        rotation,
        brightnessValue,
        contrastValue,
        saturationValue
      );
    }
  }, [
    brightnessValue,
    contrastValue,
    flipHorizontal,
    flipVertical,
    imgEnhancement,
    rotation,
    saturationValue,
    enableIcons,
    props,
  ]);

  const handleCrop = () => {
    if (props) {
      imgEnhancement(
        flipHorizontal,
        flipVertical,
        rotation,
        brightnessValue,
        contrastValue,
        saturationValue
      );
    }
  };

  const handleFlipHorizontal = () => {
    if (props && !saveConfirm) {
      setLoading(true);
      setIconIndex(0);
      setFlipHorizontal((prev) => !prev);
      setEnableIcons(true);
    }
  };

  const handleFlipVertical = () => {
    if (props && !saveConfirm) {
      setLoading(true);
      setIconIndex(1);
      setFlipVertical((prev) => !prev);
      setEnableIcons(true);
    }
  };

  const handleConfirm = () => {
    if (props) {
      if (convertedImages) {
        setDownlodLoading(true);
        const img: any = new Image();
        img.onload = function () {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;

          const ctx = canvas.getContext("2d");
          ctx && ctx.drawImage(img, 0, 0);

          // Convert canvas content to PNG
          const pngData = canvas.toDataURL(
            imageFormate === "png"
              ? "image/png"
              : imageFormate === "jpg"
              ? "image/jpeg"
              : "image/jpeg",
            1
          );
          setConvertedImages(pngData);
          setDownlodLoading(false);
          setSaveConfirm((prev) => !prev);
          setOnHover && setOnHover(false);
          setEnableIcons(false);
          setHideSidebar(true);
          setValue(false);
        };

        img.src = convertedImages;
      }
    }
  };

  const handleRevert = () => {
    if (props) {
      setConvertedImages(formatedImg);
      setSaveConfirm(false);
      setBrightnessValue(100);
      setContrastValue(100);
      setIconIndex(null);
      setBrightness(false);
      setContrast(false);
      setFlipHorizontal(false);
      setFlipVertical(false);
      setEnableIcons(false);
      setSaturationValue(100);
      setImgFormat("png");
    }
  };

  const handleCancel = () => {
    if (props) {
      setOnHover && setOnHover(false);
      setConvertedImages(formatedImg)
      setIconIndex(null);
      setEnableIcons(false);
      setImgFormat("png");
    }
  };

  const cancelCrop = () => {
    if (props) {
      setConvertedImages("");
    }
  };

  const handleBrightness = () => {
    if (props && !saveConfirm) {
      imgEnhancement(
        flipHorizontal,
        flipVertical,
        rotation,
        brightnessValue,
        contrastValue,
        saturationValue
      );
      setBrightness(false);
      setContrast(false);
      setSaturation(false);
      setEnableIcons(true);
    }
  };

  const cancelBrightness = () => {
    if (props) {
      if (contrast) {
        setContrast(false);
        setContrastValue(100);
      }
      if (brightness) {
        setBrightness(false);
        setBrightnessValue(100);
      }
      if (saturation) {
        setSaturation(false);
        setSaturationValue(100);
      }
    }
  };

  const handleTarget = (e: any) => {
    setImgFormat(e.target.value);
    if (e.target.value !== "png") {
      setEnableIcons(true);
    }
  };

  return (
    <>
      <p className="resend-text">Remaining Credits: {credits}</p>
      <h1 className="img-setting-txt">Image Settings</h1>
      <h1 className="sub-setting-txt">Basic Tools:</h1>
      {brightness || contrast || saturation ? (
        <Box display={"flex"} gap={2} mt={2} mb={2}>
          {brightness || contrast || saturation ? (
            <>
              <Box pl={2} width={"90%"} pt={1}>
                {brightness ? (
                  <>
                    <p className="save-target-txt">Brightness</p>
                    <CustomSlider
                      setNumber={setBrightnessValue}
                      number={brightnessValue}
                      sliderKey="sliderA"
                    />
                  </>
                ) : (
                  <>
                    {saturation ? (
                      <>
                        <p className="save-target-txt">Saturation</p>
                        <CustomSlider
                          setNumber={setSaturationValue}
                          number={saturationValue}
                          sliderKey="sliderB"
                        />
                      </>
                    ) : (
                      <>
                        <p className="save-target-txt">Contrast</p>
                        <CustomSlider
                          setNumber={setContrastValue}
                          number={contrastValue}
                          sliderKey="sliderC"
                        />
                      </>
                    )}
                  </>
                )}
              </Box>
              <button className="exposureCancelbtn" onClick={cancelBrightness}>
                Cancel
              </button>
              <button className="exposureSavebtn" onClick={handleBrightness}>
                Apply
              </button>
            </>
          ) : (
            <>
              <button className="exposureCancelbtn" onClick={cancelCrop}>
                Cancel
              </button>
              <button className="handleCrop" onClick={handleCrop}>
                Apply
              </button>
            </>
          )}
        </Box>
      ) : (
        <Grid gap={{ lg: 2, xl: 2, md: 2, sm: 1 }} container mt={2}>
          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={handleFlipHorizontal}
          >
            <FlipBack
              iconIndex={iconIndex}
              index={0}
              saveConfirm={saveConfirm}
            />
            <p className="ratio-txt">Horizontal Flip</p>
          </Grid>
          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={handleFlipVertical}
          >
            <FlipFront
              iconIndex={iconIndex}
              index={1}
              saveConfirm={saveConfirm}
            />
            <p className="ratio-txt">Vertical Flip</p>
          </Grid>

          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={() => {
              props && !saveConfirm && setBrightness(true);
              props && !saveConfirm && setIconIndex(2);
              props && !saveConfirm && setEnableIcons(true);
            }}
          >
            <Brightness
              iconIndex={iconIndex}
              index={2}
              saveConfirm={saveConfirm}
            />
            <p className="ratio-txt">Brightness</p>
          </Grid>
          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={() => {
              props && !saveConfirm && setContrast(true);
              props && !saveConfirm && setIconIndex(3);
              props && !saveConfirm && setEnableIcons(true);
            }}
          >
            <Contrast
              iconIndex={iconIndex}
              index={3}
              saveConfirm={saveConfirm}
            />
            <p className="ratio-txt">Contrast</p>
          </Grid>
          <Grid
            sx={{ cursor: "pointer" }}
            textAlign={"center"}
            onClick={() => {
              props && !saveConfirm && setSaturation(true);
              props && !saveConfirm && setIconIndex(4);
              props && !saveConfirm && setEnableIcons(true);
            }}
          >
            <SaturationIcon
              iconIndex={iconIndex}
              index={4}
              saveConfirm={saveConfirm}
            />
            <p className="ratio-txt">Saturation</p>
          </Grid>
        </Grid>
      )}

      {brightness || contrast || saturation ? (
        ""
      ) : (
        <>
          <h1 className="sub-setting-txt">Target format</h1>
          <p className="save-target-txt">Save image as</p>
          <FormControl sx={{ minWidth: "50%", height: "5%" }}>
            <Select
              value={imageFormate}
              onChange={(e) => {
                handleTarget(e);
                setEnableIcons(true);
              }}
              onOpen={() => {
                setBrightness(false);
                setContrast(false);
              }}
              displayEmpty
              inputProps={{ "aria-label": "Without label" }}
              IconComponent={KeyboardArrowDownRoundedIcon}
              disabled={props && !saveConfirm ? false : true}
            >
              <MenuItem value={"png"}>PNG</MenuItem>
              <MenuItem value={"jpg"}>JPG</MenuItem>
              <MenuItem value={"jpeg"}>JPEG</MenuItem>
            </Select>
          </FormControl>
        </>
      )}
      {brightness || contrast || saturation || !props ? (
        ""
      ) : (
        <div className="resize-btn-wrapper">
          {enableIcons && saveConfirm && (
            <button
              className="resize-cancel-btn"
              onClick={handleRevert}
              disabled={downlodLoading}
            >
              Revert
            </button>
          )}
          {!saveConfirm && (
            <button
              className="resize-cancel-btn"
              onClick={handleCancel}
              disabled={saveConfirm || !props ? true : false}
            >
              Cancel
            </button>
          )}
          {saveConfirm ? (
            <button
              className="resize-review-btn"
              onClick={handleConfirm}
              disabled={downlodLoading}
            >
              Confirm
            </button>
          ) : (
            <>
              {(enableIcons ||
                imageFormate !== "png" ||
                contrastValue !== 100 ||
                brightnessValue !== 100 ||
                saturationValue !== 100) && (
                <button
                  className="resize-review-btn"
                  onClick={() => setSaveConfirm((prev) => !prev)}
                  disabled={brightness || contrast || !props ? true : false}
                >
                  Save
                </button>
              )}
            </>
          )}
          {downlodLoading && <div className="loader"></div>}
        </div>
      )}
    </>
  );
};

export default ImageEnhancementFeature;
