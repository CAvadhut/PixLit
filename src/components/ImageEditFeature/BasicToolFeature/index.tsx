import React, { useState, useEffect, useCallback, useContext } from "react";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { Box, FormControl, Grid, MenuItem, Select } from "@mui/material";
import CropIcon from "../../../svg/CropIcon";
import FlipBack from "../../../svg/FlipBack";
import FlipFront from "../../../svg/FlipFront";
import Rotate from "../../../svg/Rotate";
import Brightness from "../../../svg/Brightness";
import Contrast from "../../../svg/Contrast";
import CustomSlider from "../../CustomSlider";
import { ConvertedImages } from "../../../interfaces/Interfaces";
import { CreateContext } from "../../../App";

interface IProps {
  setOnHover?: (isHover: boolean) => void;
  setImgFormat: (formate: string) => void;
  imageFormate: string;
  updateImage: File | undefined;
  setConvertedImages: (convertedImages: ConvertedImages) => void;
  convertedImages: ConvertedImages;
  props?: boolean;
  cropperRef: any | null;
  setCropImage: (cropImage: boolean) => void;
  cropImage: boolean;
  setIconIndex: (iconIndex: number | null) => void;
  iconIndex: number | null;
  setLoading: (loading: boolean) => void;
  loading: boolean;
  setHideSidebar: (hideSidebar: boolean) => void;
  hideSidebar: boolean;
  setEnableIcons: (enableIcon: boolean) => void;
  enableIcons: boolean;
  setUpdatedImage: (image: string | ArrayBuffer | null) => void;
  updatedImage: string | ArrayBuffer | null;
  setUploadImgFormat: (uploadImgFormat: string) => void;
  uploadImgFormat: string;
}

const BasicToolFeature: React.FC<IProps> = ({
  setImgFormat,
  imageFormate,
  setOnHover,
  setConvertedImages,
  props,
  updateImage,
  setCropImage,
  cropImage,
  cropperRef,
  setIconIndex,
  iconIndex,
  setLoading,
  setHideSidebar,
  setEnableIcons,
  enableIcons,
  setUpdatedImage,
  uploadImgFormat,
  updatedImage,
  // setUploadImgFormat,
}) => {
  const [saveConfirm, setSaveConfirm] = useState(false);
  const [flipHorizontal, setFlipHorizontal] = useState<boolean>(false);
  const [flipVertical, setFlipVertical] = useState<boolean>(false);
  const [rotation, setRotation] = useState(0);
  const [applyCrop, setApplyCrop] = useState<boolean>(false);
  const [brightness, setBrightness] = useState(false);
  const [brightnessValue, setBrightnessValue] = useState<number>(100);
  const [contrast, setContrast] = useState(false);
  const [contrastValue, setContrastValue] = useState(100);
  const [prevCropImg, setPrevCropImg] = useState<any>("");
  const [downlodLoading, setDownlodLoading] = useState(false);
  const contextValue = useContext(CreateContext);
  const setValue = contextValue ? contextValue.setValue : () => {};

  const imgEnhancement = useCallback(
    (
      horizontal: boolean,
      vertical: boolean,
      rotate: number,
      crop: boolean,
      bright: number,
      contra: number
    ) => {
      if (crop) {
        if (
          cropperRef &&
          cropperRef.current &&
          typeof cropperRef.current.getCroppedCanvas === "function"
        ) {
          const canvas = cropperRef.current.getCroppedCanvas();

          let transformedCanvas = canvas;
          setPrevCropImg(cropperRef.current);
          if (horizontal || vertical || bright || contra) {
            transformedCanvas = document.createElement("canvas");
            const ctx = transformedCanvas.getContext("2d");
            transformedCanvas.width = canvas.width;
            transformedCanvas.height = canvas.height;

            let filter = "";
            if (bright) {
              filter += `brightness(${bright}%) `;
            }

            if (contra) {
              filter += `contrast(${contra}%)`;
            }

            ctx.filter = filter;

            // if (flipHorizontal) {
            //   ctx.translate(canvas.width, 0);
            //   ctx.scale(-1, 1);
            // }

            // if (flipVertical) {
            //   ctx.translate(0, canvas.height);
            //   ctx.scale(1, -1);
            // }

            if (flipHorizontal) {
              if (rotation === 90 || rotation === 270) {
                ctx.translate(0, canvas.height);
                ctx.scale(1, -1);
              } else {
                ctx.translate(canvas.width, 0);
                ctx.scale(-1, 1);
              }
            }

            if (flipVertical) {
              if (rotation === 0 || rotation === 180 || rotation === 360) {
                ctx.translate(0, canvas.height);
                ctx.scale(1, -1);
              } else {
                ctx.translate(canvas.width, 0);
                ctx.scale(-1, 1);
              }
            }

            ctx.drawImage(canvas, 0, 0, canvas.width, canvas.height);
          }

          if (rotate !== 0) {
            const tempCanvas = document.createElement("canvas");
            const tempCtx = tempCanvas.getContext("2d");

            const rotatedWidth =
              Math.abs(canvas.height * Math.sin((rotation * Math.PI) / 180)) +
              Math.abs(canvas.width * Math.cos((rotation * Math.PI) / 180));
            const rotatedHeight =
              Math.abs(canvas.height * Math.cos((rotation * Math.PI) / 180)) +
              Math.abs(canvas.width * Math.sin((rotation * Math.PI) / 180));

            tempCanvas.width = rotatedWidth;
            tempCanvas.height = rotatedHeight;

            tempCtx!.translate(rotatedWidth / 2, rotatedHeight / 2);
            tempCtx!.rotate((rotation * Math.PI) / 180);
            tempCtx!.drawImage(
              transformedCanvas,
              -canvas.width / 2,
              -canvas.height / 2
            );

            transformedCanvas = tempCanvas;
          }

          // const pngUrl = transformedCanvas.toDataURL("image/png");
          // const jpgUrl = transformedCanvas.toDataURL("image/jpg");
          const jpegUrl = transformedCanvas.toDataURL(
            uploadImgFormat === "png"
              ? "image/png"
              : uploadImgFormat === "jpeg"
              ? "image/jpeg"
              : uploadImgFormat === "jpg"
              ? "image/jpeg"
              : "image/jpeg"
          );
          // const gifUrl = transformedCanvas.toDataURL("image/gif");

          // setConvertedImages({
          //   png: pngUrl,
          //   jpg: jpgUrl,
          //   gif: gifUrl,
          //   jpeg: jpegUrl
          // });
          setUpdatedImage(jpegUrl);
          setCropImage(false);
          setLoading(false);
        }
      } else {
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
                    filter += `brightness(${bright}%) `;
                  }

                  if (contra) {
                    filter += `contrast(${contra}%)`;
                  }

                  ctx.filter = filter;

                  if (flipHorizontal) {
                    setLoading(true);
                    if (rotation === 90 || rotation === 270) {
                      ctx.translate(0, image.height);
                      ctx.scale(1, -1);
                    } else {
                      ctx.translate(image.width, 0);
                      ctx.scale(-1, 1);
                    }
                  }

                  if (flipVertical) {
                    setLoading(true);
                    if (
                      rotation === 0 ||
                      rotation === 180 ||
                      rotation === 360
                    ) {
                      ctx.translate(0, image.height);
                      ctx.scale(1, -1);
                    } else {
                      ctx.translate(image.width, 0);
                      ctx.scale(-1, 1);
                    }
                  }
                  setLoading(false);

                  ctx.drawImage(image, 0, 0, image.width, image.height);
                }
              }

              if (rotate !== 0) {
                const tempCanvas = document.createElement("canvas");
                const tempCtx = tempCanvas.getContext("2d");

                // Calculate the rotated dimensions
                const rotatedWidth =
                  Math.abs(image.width * Math.cos((rotation * Math.PI) / 180)) +
                  Math.abs(image.height * Math.sin((rotation * Math.PI) / 180));
                const rotatedHeight =
                  Math.abs(image.width * Math.sin((rotation * Math.PI) / 180)) +
                  Math.abs(image.height * Math.cos((rotation * Math.PI) / 180));

                tempCanvas.width = rotatedWidth;
                tempCanvas.height = rotatedHeight;

                // Translate and rotate to draw the rotated image
                tempCtx!.translate(rotatedWidth / 2, rotatedHeight / 2);
                tempCtx!.rotate((rotation * Math.PI) / 180);
                tempCtx!.drawImage(
                  transformedCanvas,
                  -image.width / 2,
                  -image.height / 2
                );

                transformedCanvas = tempCanvas;
              }

              // const pngUrl = transformedCanvas.toDataURL("image/png");
              // const jpgUrl = transformedCanvas.toDataURL("image/jpeg");
              const jpegUrl = transformedCanvas.toDataURL(
                uploadImgFormat === "png"
                  ? "image/png"
                  : uploadImgFormat === "jpeg"
                  ? "image/jpeg"
                  : uploadImgFormat === "jpg"
                  ? "image/jpeg"
                  : "image/jpeg",
                0.7
              );
              // const gifUrl = transformedCanvas.toDataURL("image/gif");

              // setConvertedImages({
              //   png: pngUrl,
              //   jpg: jpgUrl,
              //   gif: gifUrl,
              //   jpeg: jpegUrl
              // });
              setUpdatedImage(jpegUrl);
              setCropImage(false);
            };
          }
          // setLoading(false);
        };

        reader.readAsDataURL(updateImage as File);
      }
    },
    [
      cropperRef,
      flipHorizontal,
      flipVertical,
      rotation,
      // setConvertedImages,
      setCropImage,
      updateImage,
      setUpdatedImage,
      uploadImgFormat,
    ]
  );

  useEffect(() => {
    if (props && enableIcons) {
      imgEnhancement(
        flipHorizontal,
        flipVertical,
        rotation,
        applyCrop,
        brightnessValue,
        contrastValue
      );
    }
  }, [
    brightnessValue,
    contrastValue,
    flipHorizontal,
    flipVertical,
    imgEnhancement,
    rotation,
    props,
    enableIcons,
  ]);

  const handleCrop = () => {
    if (props) {
      setApplyCrop(true);
      setCropImage(false);
      setFlipHorizontal(false);
      setFlipVertical(false);
      setRotation(0);
      setEnableIcons(true);
      setBrightnessValue(100);
      setContrastValue(100);
      if (cropperRef) {
        imgEnhancement(false, false, 0, true, 100, 100);
      }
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

  const handleRotate = () => {
    if (props && !saveConfirm) {
      setEnableIcons(true);
      setLoading(true);
      setIconIndex(5);
      setRotation((prevRotation) =>
        prevRotation === 360 ? 90 : prevRotation + 90
      );
    }
  };

  const handleBrightness = () => {
    if (props && !saveConfirm) {
      imgEnhancement(
        flipHorizontal,
        flipVertical,
        rotation,
        applyCrop,
        brightnessValue,
        contrastValue
      );
      setEnableIcons(true);
      setBrightness(false);
      setContrast(false);
    }
  };

  const handleConfirm = () => {
    if (props) {
      if (updatedImage) {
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
            0.5
          );
          setUpdatedImage(pngData);
          setDownlodLoading(false);
          setSaveConfirm((prev) => !prev);
          setOnHover && setOnHover(false);
          setHideSidebar(true);
          setEnableIcons(false);
          setValue(false);
        };

        img.src = updatedImage;
      }
    }
  };

  const handleRevert = () => {
    if (props) {
      setConvertedImages({
        png: "",
        jpg: "",
        gif: "",
        jpeg: "",
      });
      cropperRef!.current = null;
      setUpdatedImage && setUpdatedImage("");
      setSaveConfirm(false);
      setApplyCrop(false);
      setBrightnessValue(100);
      setContrastValue(100);
      setIconIndex(null);
      setBrightness(false);
      setContrast(false);
      setFlipHorizontal(false);
      setFlipVertical(false);
      setEnableIcons(false);
      setImgFormat(uploadImgFormat);
      setRotation(0);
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
        jpeg: "",
      });
      setUpdatedImage && setUpdatedImage("");
      setIconIndex(null);
      setEnableIcons(false);
      setImgFormat(uploadImgFormat);
    }
  };

  const cancelCrop = () => {
    if (props) {
      cropperRef!.current = prevCropImg;
      setCropImage(false);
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
    }
  };

  return (
    <>
      <h1 className="img-setting-txt">Image Settings</h1>
      <h1 className="sub-setting-txt">Basic Tools:</h1>
      <p className="save-target-txt">{cropImage && "Crop"}</p>
      {cropImage || brightness || contrast ? (
        <Box display={"flex"} gap={2} mt={2} mb={2}>
          {brightness || contrast ? (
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
                    <p className="save-target-txt">Contrast</p>
                    <CustomSlider
                      setNumber={setContrastValue}
                      number={contrastValue}
                      sliderKey="sliderB"
                    />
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
              <button className="exposureSavebtn" onClick={handleCrop}>
                Apply
              </button>
            </>
          )}
        </Box>
      ) : (
        <Grid gap={{ lg: 3, xl: 4, md: 2, sm: 1 }} container mt={2}>
          <Grid
            textAlign={"center"}
            sx={{ cursor: "pointer" }}
            onClick={() => {
              props && !saveConfirm && setCropImage(true);
              props && !saveConfirm && setIconIndex(4);
            }}
          >
            <CropIcon
              iconIndex={iconIndex}
              index={4}
              saveConfirm={saveConfirm}
            />
            <p className="ratio-txt">Crop</p>
          </Grid>
          <Grid
            textAlign={"center"}
            sx={{ cursor: "pointer" }}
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
            textAlign={"center"}
            sx={{ cursor: "pointer" }}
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
            textAlign={"center"}
            sx={{ cursor: "pointer" }}
            onClick={handleRotate}
          >
            <Rotate iconIndex={iconIndex} index={5} saveConfirm={saveConfirm} />
            <p className="ratio-txt">Rotate</p>
          </Grid>
          <Grid
            textAlign={"center"}
            sx={{ cursor: "pointer" }}
            onClick={() => {
              props && !saveConfirm && setBrightness(true);
              props && !saveConfirm && setIconIndex(2);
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
            textAlign={"center"}
            sx={{ cursor: "pointer" }}
            onClick={() => {
              props && !saveConfirm && setContrast(true);
              props && !saveConfirm && setIconIndex(3);
            }}
          >
            <Contrast
              iconIndex={iconIndex}
              index={3}
              saveConfirm={saveConfirm}
            />
            <p className="ratio-txt">Contrast</p>
          </Grid>
        </Grid>
      )}
      {brightness || contrast || cropImage ? (
        ""
      ) : (
        <>
          <h1 className="sub-setting-txt">Target format</h1>
          <p className="save-target-txt">Save image as</p>

          <FormControl sx={{ minWidth: "50%", height: "5%" }}>
            <Select
              value={imageFormate}
              onChange={(e) => {
                setImgFormat(e.target.value);
                setEnableIcons(true);
              }}
              disabled={props && !saveConfirm ? false : true}
              onOpen={() => {
                setCropImage(false);
                setBrightness(false);
                setContrast(false);
              }}
              displayEmpty
              inputProps={{ "aria-label": "Without label" }}
              IconComponent={KeyboardArrowDownRoundedIcon}
            >
              <MenuItem value={"png"}>PNG</MenuItem>
              <MenuItem value={"jpg"}>JPG</MenuItem>
              <MenuItem value={"jpeg"}>JPEG</MenuItem>
            </Select>
          </FormControl>
        </>
      )}
      {brightness || contrast || cropImage || !props ? (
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
            <button className="resize-cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          )}
          {saveConfirm ? (
            <button className="resize-review-btn" disabled={downlodLoading} onClick={handleConfirm}>
              Confirm
            </button>
          ) : (
            <>
              {(enableIcons || imageFormate !== uploadImgFormat) && (
                <button
                  className="resize-review-btn"
                  onClick={() => setSaveConfirm((prev) => !prev)}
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

export default BasicToolFeature;
