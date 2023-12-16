import React, { useState, useCallback, useContext, useEffect } from "react";
import { CompactPicker, ColorResult } from "react-color";
import {
  Box,
  FormControl,
  MenuItem,
  Select,
  Tooltip,
  Typography,
} from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { muiStyle } from "../../../theme/MuiStyle";
import CustomSlider from "../../CustomSlider";
import { CreateContext } from "../../../App";

interface IProps {
  setOnHover?: (isHover: boolean) => void;
  setImgFormat: (formate: string) => void;
  imageFormate: string;
  updateImage: File | undefined;
  setConvertedImages: (convertedImages: string | ArrayBuffer | null) => void;
  convertedImages: string | ArrayBuffer | null;
  props?: boolean;
  setLoading: (loading: boolean) => void;
  loading: boolean;
  backgroundBoxIndex: number | null;
  setBackgroundBoxIndex: (backgroundBoxIndex: number | null) => void;
  shadowBoxIndex: number | null;
  setshadowBoxIndex: (backgroundBoxIndex: number | null) => void;
  credits: number | undefined;
  setEnableIcons: (enableIcon: boolean) => void;
  enableIcons: boolean;
  setHideSidebar: (hideSidebar: boolean) => void;
  hideSidebar: boolean;
  formatedImg: string | ArrayBuffer | null;
}

const BackgroundFeature: React.FC<IProps> = ({
  setImgFormat,
  imageFormate,
  updateImage,
  setConvertedImages,
  setOnHover,
  props,
  setLoading,
  setBackgroundBoxIndex,
  backgroundBoxIndex,
  setshadowBoxIndex,
  shadowBoxIndex,
  credits,
  setEnableIcons,
  enableIcons,
  setHideSidebar,
  convertedImages,
  formatedImg,
}) => {
  const [backgroundColor, setBackgroundColor] = useState<string>("");
  const [shadowColor, setShadowColor] = useState<string>("");
  const [blurCount, setBlurCount] = useState<number>(100);
  const [verticalShadow, setVerticalShadow] = useState<number>(100);
  const [horizontalShadow, setHorizontalShadow] = useState<number>(100);
  const [imageOpacity, setImageOpacity] = useState<number>(200);
  const [saveConfirm, setSaveConfirm] = useState(false);
  const [openClose, setOpenClose] = useState(false);
  const [bgColorPicker, setBgColorPicker] = useState(false);
  const [shadowColorPicker, setShadowColorPicker] = useState(false);
  const [downlodLoading, setDownlodLoading] = useState(false);

  const contextValue = useContext(CreateContext);
  const setValue = contextValue ? contextValue.setValue : () => {};

  const imageEnhancement = useCallback(
    (
      backgroundcolor: string,
      shadow: string,
      horizontalShadow: number,
      verticalShadow: number,
      blurCount: number,
      imageOpacity: number
    ) => {
      const reader = new FileReader();
      reader.onload = (event: ProgressEvent<FileReader>) => {
        const image = new Image();
        if (event.target?.result) {
          image.src = event.target.result as string;

          image.onload = () => {
            const canvas = document.createElement("canvas");

            canvas.width = image.width;
            canvas.height = image.height;

            const ctx: CanvasRenderingContext2D | null =
              canvas.getContext("2d");

            if (ctx) {
              ctx.shadowBlur = blurCount;
              ctx.shadowOffsetX = ((horizontalShadow - 1) / 199) * 400 - 200;
              ctx.shadowOffsetY = ((verticalShadow - 1) / 199) * 400 - 200;
              ctx.globalAlpha = (imageOpacity / 200) * 0.99 + 0.01;

              if (shadow) {
                ctx.shadowColor = shadow;
              }
              if (backgroundcolor) {
                ctx.fillStyle = backgroundcolor;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
              }

              ctx.drawImage(image, 0, 0);

              const pngUrl = canvas.toDataURL("image/png");

              setConvertedImages(pngUrl);
            }
          };
        }
        setLoading(false);
      };

      reader.readAsDataURL(updateImage as File);
    },
    [setConvertedImages, setLoading, updateImage]
  );

  const applyShadow = () => {
    if (props && !saveConfirm) {
      setOpenClose(false);
      // setApply(true);
      imageEnhancement(
        backgroundColor,
        shadowColor,
        horizontalShadow,
        verticalShadow,
        blurCount,
        imageOpacity
      );
      setEnableIcons(true);
    }
  };

  useEffect(() => {
    if (
      props &&
      !saveConfirm &&
      (shadowBoxIndex !== null || backgroundBoxIndex !== null)
    ) {
      imageEnhancement(
        backgroundColor,
        shadowColor,
        horizontalShadow,
        verticalShadow,
        blurCount,
        imageOpacity
      );
    }
  }, [
    backgroundColor,
    blurCount,
    horizontalShadow,
    imageEnhancement,
    imageOpacity,
    props,
    saveConfirm,
    shadowColor,
    verticalShadow,
    shadowBoxIndex,
    backgroundBoxIndex,
  ]);

  const handleShadow = (color: string, index: number) => {
    if (props && !saveConfirm) {
      setLoading(true);
      setshadowBoxIndex(index);
      setShadowColor(color);
      // setApply(false);
      imageEnhancement(
        backgroundColor,
        color,
        horizontalShadow,
        verticalShadow,
        blurCount,
        imageOpacity
      );
      setEnableIcons(true);
    }
  };

  const handleBackgroundColor = (color: string, boxIndex: number) => {
    if (props && !saveConfirm) {
      setLoading(true);
      setBackgroundBoxIndex(boxIndex);
      setBackgroundColor(color);
      // setApply(false);
      imageEnhancement(
        color,
        shadowColor,
        horizontalShadow,
        verticalShadow,
        blurCount,
        imageOpacity
      );
      setEnableIcons(true);
    }
  };

  const handleCancel = () => {
    setOnHover && setOnHover(false);
    setConvertedImages(formatedImg)
    setEnableIcons(false);
    setBgColorPicker(false);
    setShadowColorPicker(false);
    setBackgroundColor("");
    setShadowColor("");
    setHorizontalShadow(100);
    setVerticalShadow(100);
    setImageOpacity(200);
    setBlurCount(100);
    setshadowBoxIndex(null);
    setBackgroundBoxIndex(null);
    setImgFormat("png");
  };

  const handleRevert = () => {
    setConvertedImages(formatedImg);
    setBgColorPicker(false);
    setShadowColorPicker(false);
    setSaveConfirm(false);
    setBackgroundColor("");
    setShadowColor("");
    setHorizontalShadow(100);
    setVerticalShadow(100);
    setImageOpacity(200);
    setBlurCount(100);
    setshadowBoxIndex(null);
    setBackgroundBoxIndex(null);
    setEnableIcons(false);
    setImgFormat("png");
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
          setBgColorPicker(false);
          setShadowColorPicker(false);
          setHideSidebar(true);
          setValue(false);
        };

        img.src = convertedImages;
      }
    }
  };

  const handleBgColorPicker = (color: ColorResult) => {
    if (props && !saveConfirm) {
      setBackgroundColor(color.hex);
      // setApply(false);
      imageEnhancement(
        color.hex,
        shadowColor,
        horizontalShadow,
        verticalShadow,
        blurCount,
        imageOpacity
      );
      setEnableIcons(true);
    }
  };

  const handleShadowPicker = (color: ColorResult) => {
    if (props && !saveConfirm) {
      setShadowColor(color.hex);
      // setApply(false);
      imageEnhancement(
        backgroundColor,
        color.hex,
        horizontalShadow,
        verticalShadow,
        blurCount,
        imageOpacity
      );
      setEnableIcons(true);
    }
  };

  const handleReset = () => {
    if (props) {
      setHorizontalShadow(100);
      setVerticalShadow(100);
      setBlurCount(100);
      setImageOpacity(200);
      // setApply(false);
      setOpenClose(false);
    }
  };

  const closeShadowDrawer = () => {
    setOpenClose(false);
    // setApply(false);
    setHorizontalShadow(100);
    setVerticalShadow(100);
    setImageOpacity(200);
    setBlurCount(100);
  };

  useEffect(() => {
    console.log(
      enableIcons ||
        imageFormate !== "png" ||
        blurCount !== 100 ||
        verticalShadow !== 100 ||
        horizontalShadow !== 100 ||
        imageOpacity !== 200,
      "aaaaaaaaaaa",
      enableIcons,
      imageFormate,
      blurCount,
      verticalShadow,
      horizontalShadow,
      imageOpacity
    );
  }, [
    blurCount,
    enableIcons,
    horizontalShadow,
    imageFormate,
    imageOpacity,
    verticalShadow,
  ]);

  return (
    <>
      <p className="resend-text">Remaining Credits: {credits}</p>
      <h1 className="img-setting-txt">Image Settings</h1>

      <h1 className="sub-setting-txt">Background Color</h1>
      <Box display={"flex"} gap={1}>
        {bgColorPicker ? (
          <CompactPicker
            color={backgroundColor}
            onChangeComplete={handleBgColorPicker}
          />
        ) : (
          <>
            <Box
              sx={{
                ...muiStyle.colors1,
                border:
                  backgroundBoxIndex === 0
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow:
                  backgroundBoxIndex === 0 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleBackgroundColor("#D5D5D7", 0)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors2,
                border:
                  backgroundBoxIndex === 1
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow:
                  backgroundBoxIndex === 1 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleBackgroundColor("#ED1B25", 1)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors3,
                border:
                  backgroundBoxIndex === 2
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow:
                  backgroundBoxIndex === 2 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleBackgroundColor("#30B7D9", 2)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors4,
                border:
                  backgroundBoxIndex === 3
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow:
                  backgroundBoxIndex === 3 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleBackgroundColor("#30D952", 3)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors5,
                border:
                  backgroundBoxIndex === 4
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow:
                  backgroundBoxIndex === 4 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleBackgroundColor("#FABA1C", 4)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors6,
                border:
                  backgroundBoxIndex === 5
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow:
                  backgroundBoxIndex === 5 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleBackgroundColor("#F6635C", 5)}
            ></Box>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() =>
                props && !saveConfirm && setBgColorPicker((prev) => !prev)
              }
            >
              <ArrowForwardIosIcon />
            </div>
          </>
        )}
      </Box>

      <h1 className="sub-setting-txt">Shadow Color</h1>
      <Box display={"flex"} gap={1}>
        {shadowColorPicker ? (
          <CompactPicker
            color={shadowColor}
            onChangeComplete={handleShadowPicker}
          />
        ) : (
          <>
            <Box
              sx={{
                ...muiStyle.colors1,
                border:
                  shadowBoxIndex === 0
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow: shadowBoxIndex === 0 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleShadow("#D5D5D7", 0)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors2,
                border:
                  shadowBoxIndex === 1
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow: shadowBoxIndex === 1 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleShadow("#ED1B25", 1)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors3,
                border:
                  shadowBoxIndex === 2
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow: shadowBoxIndex === 2 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleShadow("#30B7D9", 2)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors4,
                border:
                  shadowBoxIndex === 3
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow: shadowBoxIndex === 3 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleShadow("#30D952", 3)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors5,
                border:
                  shadowBoxIndex === 4
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow: shadowBoxIndex === 4 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleShadow("#FABA1C", 4)}
            ></Box>
            <Box
              sx={{
                ...muiStyle.colors6,
                border:
                  shadowBoxIndex === 5
                    ? "2px solid #c23373"
                    : "2px solid transparent",
                boxShadow: shadowBoxIndex === 5 ? "0 0 15px #c23373" : "none",
              }}
              onClick={() => handleShadow("#F6635C", 5)}
            ></Box>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() =>
                props && !saveConfirm && setShadowColorPicker((prev) => !prev)
              }
            >
              <ArrowForwardIosIcon />
            </div>
          </>
        )}
      </Box>
      <h1 className="sub-setting-txt">Shadow</h1>
      <FormControl sx={{ minWidth: "70%", mt: 1, mb: 2, height: "5%" }}>
        <Tooltip
          title={
            shadowColor === ""
              ? "Please select shadow color before applying shadow."
              : ""
          }
        >
          <Select
            value={""}
            displayEmpty
            IconComponent={KeyboardArrowDownRoundedIcon}
            onOpen={() => setOpenClose(true)}
            open={openClose}
            onClose={() => closeShadowDrawer()}
            disabled={
              props && !saveConfirm && shadowColor !== "" ? false : true
            }
          >
            <MenuItem
              sx={{ display: "none", fontSize: "1rem" }}
              className="abcd"
              value=""
            >
              Apply Here
            </MenuItem>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                margin: "10px 10px",
                gap: "10px",
              }}
            >
              <button className="exposureResetbtn" onClick={handleReset}>
                Reset
              </button>
              <button className="exposureSavebtn" onClick={applyShadow}>
                Apply
              </button>
            </div>
            <Tooltip
              title={
                horizontalShadow === 1
                  ? "This is the most lateral left shift"
                  : horizontalShadow === 200
                  ? "This is the most lateral right shift"
                  : ""
              }
            >
              <Box pl={2} width={"90%"}>
                <Typography>Horizontal</Typography>
                <CustomSlider
                  setNumber={setHorizontalShadow}
                  number={horizontalShadow}
                  sliderKey="sliderA"
                />
              </Box>
            </Tooltip>
            <Tooltip
              title={
                verticalShadow === 1
                  ? "This is the most lateral up shift"
                  : verticalShadow === 200
                  ? "This is the most lateral down shift"
                  : ""
              }
            >
              <Box pl={2} width={"90%"}>
                <Typography>Vertical</Typography>
                <CustomSlider
                  setNumber={setVerticalShadow}
                  number={verticalShadow}
                  sliderKey="sliderB"
                />
              </Box>
            </Tooltip>
            <Box pl={2} width={"90%"}>
              <Typography>Blur</Typography>
              <CustomSlider
                setNumber={setBlurCount}
                number={blurCount}
                sliderKey="sliderC"
              />
            </Box>
            <Box pl={2} width={"90%"}>
              <Typography>Opacity</Typography>
              <CustomSlider
                setNumber={setImageOpacity}
                number={imageOpacity}
                sliderKey="sliderD"
              />
            </Box>
          </Select>
        </Tooltip>
      </FormControl>
      <h1 className="sub-setting-txt">Target format</h1>
      <p className="save-target-txt">Save image as</p>
      <FormControl sx={{ minWidth: "50%", height: "5%" }}>
        <Select
          value={imageFormate}
          onChange={(e) => {
            setImgFormat(e.target.value);
            setEnableIcons(true);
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
      {props && (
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
            <button className="resize-review-btn" onClick={handleConfirm} disabled={downlodLoading}>
              Confirm
            </button>
          ) : (
            <>
              {(enableIcons ||
                imageFormate !== "png" ||
                blurCount !== 100 ||
                verticalShadow !== 100 ||
                horizontalShadow !== 100 ||
                imageOpacity !== 200) && (
                <button
                  className="resize-review-btn"
                  onClick={() => props && setSaveConfirm((prev) => !prev)}
                  disabled={!props ? true : false}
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

export default BackgroundFeature;
