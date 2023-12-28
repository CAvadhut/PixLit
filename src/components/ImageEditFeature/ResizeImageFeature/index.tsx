import React, { useState, ChangeEvent, useContext } from "react";
import {
  Alert,
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
  Stack,
  Tooltip,
} from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import {
  facebookRatio,
  instagramRatio,
  linkedInRatio,
  twitterRatio,
} from "../../../data/data";
import {
  ConvertedImages,
  ImageDimension,
} from "../../../interfaces/Interfaces";
import CloseLock from "../../../svg/CloseLock";
import OpenLock from "../../../svg/OpenLock";
import ResponsiveDialog from "../../ErrorDialog";
import { baseUrlA, baseUrlB } from "../../../config/config";
import { resize } from "../../../utils/api.routes";
import { muiStyle } from "../../../theme/MuiStyle";
import { CreateContext } from "../../Context/intex";
import { handleServer } from "../../../utils";

interface IProps {
  setOnHover?: (isHover: boolean) => void;
  setImgFormat: (formate: string) => void;
  imageFormate: string;
  updateImage: File | undefined;
  setConvertedImages: (convertedImages: ConvertedImages) => void;
  convertedImages: ConvertedImages;
  props?: boolean;
  imageDimensions: ImageDimension;
  setUpdatedFileName: (updateFilename: string) => void;
  fileName: string;
  selectSize: string;
  setSelectedSize: (selectSize: string) => void;
  setSelectAuto: (selectAuto: string) => void;
  selectAuto: string;
  setSelectUnit: (selectUnit: string) => void;
  selectUnit: string;
  setSelectDPI: (selectDPI: string) => void;
  selectDPI: string;
  setSelectWidth: (selectWidth: string) => void;
  selectWidth: string;
  setSelectHeight: (selectHeight: string) => void;
  selectHeight: string;
  setActiveItemIndex: (activeItemIndex: number) => void;
  activeItemIndex: number;
  setInstagramWidth: (instagramWidth: number | undefined) => void;
  instagramWidth: number | undefined;
  setInstagramHeight: (instagramHeight: number | undefined) => void;
  instagramHeight: number | undefined;
  activeLinkedInIndex: number;
  setActiveLinkedInIndex: (activeLinkedInIndex: number) => void;
  activeFacebookIndex: number;
  setActiveFacebookIndex: (activeFacebookIndex: number) => void;
  activeInstagramIndex: number;
  setActiveInstagramIndex: (activeInstagramIndex: number) => void;
  setHideSidebar: (hideSidebar: boolean) => void;
  setLoading: (loading: boolean) => void;
  loading: boolean;
}

const ResizeImageFeature: React.FC<IProps> = ({
  setOnHover,
  setImgFormat,
  imageFormate,
  updateImage,
  setConvertedImages,
  imageDimensions,
  props,
  setUpdatedFileName,
  fileName,
  setSelectedSize,
  selectSize,
  setSelectAuto,
  selectAuto,
  setSelectUnit,
  selectUnit,
  setSelectDPI,
  selectDPI,
  setSelectWidth,
  selectWidth,
  setSelectHeight,
  selectHeight,
  setActiveItemIndex,
  activeItemIndex,
  setInstagramWidth,
  instagramWidth,
  setInstagramHeight,
  instagramHeight,
  activeLinkedInIndex,
  setActiveLinkedInIndex,
  activeFacebookIndex,
  setActiveFacebookIndex,
  activeInstagramIndex,
  setActiveInstagramIndex,
  setHideSidebar,
  setLoading,
  loading,
}) => {
  const [saveConfirm, setSaveConfirm] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  const [errorCode, setErrorCode] = useState<number>(0);

  const {setCreditsVal, creditsVal, setValue} = useContext(CreateContext);

  const fetchProcessImage = (baseUrl: string) =>{
    let queryParams: string = ""; // Provide a default value

    if (updateImage) {
      if (selectSize === "Custom") {
        if (selectUnit === "px") {
          queryParams = `height=${parseInt(selectHeight)}&width=${parseInt(
            selectWidth
          )}&dpi=${selectDPI}&aspect_ratio=false`;
        }

        if (selectUnit === "cm") {
          queryParams = `height_cm=${parseFloat(
            selectHeight
          )}&width_cm=${parseFloat(
            selectWidth
          )}&dpi=${selectDPI}&aspect_ratio=false`;
        }

        if (selectUnit === "in") {
          queryParams = `height_inch=${parseFloat(
            selectHeight
          )}&width_inch=${parseFloat(
            selectWidth
          )}&dpi=${selectDPI}&aspect_ratio=false`;
        }

        if (selectUnit === "%") {
          queryParams = `dpi=${selectDPI}&aspect_ratio=false&percent=${parseInt(
            selectWidth
          )}`;
        }
      }

      if (
        selectSize === "Instagram" ||
        selectSize === "LinkedIn" ||
        selectSize === "Facebook" ||
        selectSize === "Twitter"
      ) {
        queryParams = `insta_height=${instagramHeight}&insta_width=${instagramWidth}`;
      }
      const auth: any = localStorage.getItem("token");
      const data: FormData = new FormData();
      data.append("imageFile", updateImage);
      fetch(baseUrl + resize + "?" + queryParams, {
        method: "POST",
        body: data,
        headers: {
          authorization: auth || null,
        },
        // Add any necessary headers and request data here
      })
        .then((response) => {
          // Check the response content type
          const contentType = response.headers.get("content-type");
          const authHeader = response.headers.get("x-auth");
          const creditsValus = response.headers.get("credits");

          if (response.status !== 0) {
            setErrorCode(response.status);
          }else{
            setSaveConfirm(true)
            setOpenDialog(true);
            setErrorCode(500)
          }

          if (creditsValus) {
            localStorage.setItem("credits", creditsValus);
            setCreditsVal && setCreditsVal(creditsValus);
          }

          if (authHeader) {
            localStorage.setItem("token", authHeader);
          }

          if (contentType?.includes("application/json")) {
            // Handle JSON response
            return response.json();
          } else if (contentType?.includes("image/png")) {
            // Handle image response
            return response.blob();
          } else if (contentType?.includes("image/jpeg")) {
            // Handle image response
            return response.blob();
          } else {
            // Handle other content types if needed
            setSaveConfirm(true)
            setOpenDialog(true);
            setErrorCode(500)
            throw new Error("Unsupported content type: " + contentType);
          }
        })
        .then((data) => {
          setLoading(true);
          if (data instanceof Blob) {
            // Handle the image
            const reader = new FileReader();
            reader.readAsDataURL(data);
            reader.onload = () => {
              const base64: string = reader.result as string;
              setConvertedImages({
                png: base64,
                jpg: base64,
                gif: base64,
                jpeg: base64
              });
            };
            setUpdatedFileName(`processed_${fileName}`);
          } else {
            // Handle the JSON response
            setSaveConfirm(true)
            setOpenDialog(true);
            if (data.code) {
              setErrorCode(data.code);
            }
            // You can update your React state or component with the JSON data
          }
        })
        .catch((error) => {
          setSaveConfirm(true)
          setOpenDialog(true);
          setErrorCode(500);
          console.error("Error fetching data:", error);
        })
        .finally(() => {
          setLoading(false); // Set loading to false after the API request is completed
          setSaveConfirm((prev) => !prev);
        });
    }
  }

  const handlePreview = async () => {
    setLoading(true);
    try {
      const serverResp = await handleServer();
      if(serverResp.status === 200){
        fetchProcessImage(baseUrlA);
      }else{
        fetchProcessImage(baseUrlB);
      }
    } catch (error) {
      fetchProcessImage(baseUrlB);
    }
  };

  const handleWidth = (event: ChangeEvent<HTMLInputElement>) => {
    const value: string = event.target.value;
    if (value === "") {
      if (selectAuto === "Auto" && value === "") {
        setSelectHeight("");
        setSelectWidth("");
      } else {
        setSelectWidth("");
      }
    } else {
      const newWidth = value;
      // const width = parseFloat(value)
      if (selectAuto === "Auto" && selectUnit === "px") {
        const newHeight =
          (imageDimensions.height * parseInt(newWidth)) / imageDimensions.width;
        if (parseInt(value) <= 9999) {
          setSelectWidth(newWidth);
          setSelectHeight(parseInt(newHeight.toFixed(3)).toString());
        } else {
          return;
        }
      } else if (selectAuto === "Auto" && selectUnit === "cm") {
        const imgHeightCM =
          (imageDimensions.height * 2.54) / parseInt(selectDPI);
        const imgWidthCM = (imageDimensions.width * 2.54) / parseInt(selectDPI);
        const newHeight = (imgHeightCM * parseFloat(newWidth)) / imgWidthCM;
        if (parseInt(value) <= 100) {
          setSelectWidth(value);
          setSelectHeight(newHeight.toFixed(3));
        } else {
          return;
        }
      } else if (selectAuto === "Auto" && selectUnit === "in") {
        const imgHeightCM = imageDimensions.height / parseInt(selectDPI);
        const imgWidthCM = imageDimensions.width / parseInt(selectDPI);
        const newHeight = (imgHeightCM * parseFloat(newWidth)) / imgWidthCM;
        if (parseInt(value) <= 50) {
          setSelectWidth(value);
          setSelectHeight(newHeight.toFixed(3));
        } else {
          return;
        }
      } else if (selectUnit === "%") {
        if (parseInt(value) <= 100) {
          setSelectHeight(parseInt(value).toString());
          setSelectWidth(parseInt(value).toString());
        } else {
          return;
        }
      } else {
        if (selectUnit === "%") {
          if (parseInt(value) <= 100) {
            setSelectWidth(newWidth);
          } else {
            return;
          }
        } else if (selectUnit === "in") {
          if (parseInt(value) <= 50) {
            setSelectWidth(newWidth);
          } else {
            return;
          }
        } else if (selectUnit === "px") {
          if (parseInt(value) <= 9999) {
            setSelectWidth(newWidth);
          } else {
            return;
          }
        } else if (selectUnit === "cm") {
          if (parseInt(value) <= 100) {
            setSelectWidth(newWidth);
          } else {
            return;
          }
        }
      }
    }
    setInstagramHeight(undefined);
    setInstagramWidth(undefined);
    setActiveItemIndex && setActiveItemIndex(-1);
    setActiveFacebookIndex && setActiveFacebookIndex(-1);
    setActiveInstagramIndex && setActiveInstagramIndex(-1);
    setActiveLinkedInIndex && setActiveLinkedInIndex(-1);
  };

  const handleheight = (event: ChangeEvent<HTMLInputElement>) => {
    const value: string = event.target.value;
    if (value === "") {
      if (selectAuto === "Auto" && value === "") {
        setSelectHeight("");
        setSelectWidth("");
      } else {
        setSelectHeight("");
      }
    } else {
      const newHeight = value;
      if (selectAuto === "Auto" && selectUnit === "px") {
        const newWidth =
          (imageDimensions.width * parseInt(newHeight)) /
          imageDimensions.height;
        if (parseInt(value) <= 9999) {
          setSelectHeight(newHeight);
          setSelectWidth(parseInt(newWidth.toFixed(3)).toString());
        } else {
          return;
        }
      } else if (selectAuto === "Auto" && selectUnit === "cm") {
        const imgHeightCM =
          (imageDimensions.height * 2.54) / parseInt(selectDPI);
        const imgWidthCM = (imageDimensions.width * 2.54) / parseInt(selectDPI);
        const newWidth = (imgWidthCM * parseInt(newHeight)) / imgHeightCM;
        if (parseInt(value) <= 100) {
          setSelectHeight(value);
          setSelectWidth(newWidth.toFixed(3));
        } else {
          return;
        }
      } else if (selectAuto === "Auto" && selectUnit === "in") {
        const imgHeightCM = imageDimensions.height / parseInt(selectDPI);
        const imgWidthCM = imageDimensions.width / parseInt(selectDPI);
        const newWidth = (imgWidthCM * parseInt(newHeight)) / imgHeightCM;
        if (parseInt(value) <= 50) {
          setSelectHeight(newHeight);
          setSelectWidth(newWidth.toFixed(3));
        } else {
          return;
        }
      } else if (selectUnit === "%") {
        if (parseInt(value) <= 100) {
          setSelectHeight(parseInt(value).toString());
          setSelectWidth(parseInt(value).toString());
        } else {
          return;
        }
      } else {
        if (selectUnit === "%") {
          if (parseInt(value) <= 100) {
            setSelectHeight(newHeight);
          } else {
            return;
          }
        } else if (selectUnit === "in") {
          if (parseInt(value) <= 50) {
            setSelectHeight(newHeight);
          } else {
            return;
          }
        } else if (selectUnit === "px") {
          if (parseInt(value) <= 9999) {
            setSelectHeight(newHeight);
          } else {
            return;
          }
        } else if (selectUnit === "cm") {
          if (parseInt(value) <= 100) {
            setSelectHeight(newHeight);
          } else {
            return;
          }
        }
      }
    }
    setInstagramHeight(undefined);
    setInstagramWidth(undefined);
    setActiveItemIndex && setActiveItemIndex(-1);
    setActiveFacebookIndex && setActiveFacebookIndex(-1);
    setActiveInstagramIndex && setActiveInstagramIndex(-1);
    setActiveLinkedInIndex && setActiveLinkedInIndex(-1);
  };

  const handleInstaSize = (
    instaWidth: number,
    instaHeight: number,
    index: number
  ) => {
    if (props) {
      setInstagramWidth(instaWidth);
      setInstagramHeight(instaHeight);

      // Set the clicked item to active
      setActiveInstagramIndex(index);
      setSelectHeight("");
      setSelectWidth("");
    }
  };

  const handleLinkedInSize = (
    instaWidth: number,
    instaHeight: number,
    index: number
  ) => {
    if (props) {
      setInstagramWidth(instaWidth);
      setInstagramHeight(instaHeight);

      // Set the clicked item to active
      setActiveLinkedInIndex(index);
      setSelectHeight("");
      setSelectWidth("");
    }
  };

  const handleFacebookSize = (
    instaWidth: number,
    instaHeight: number,
    index: number
  ) => {
    if (props) {
      setInstagramWidth(instaWidth);
      setInstagramHeight(instaHeight);

      // Set the clicked item to active
      setActiveFacebookIndex(index);
      setSelectHeight("");
      setSelectWidth("");
    }
  };

  const handleTwiterSize = (
    instaWidth: number,
    instaHeight: number,
    index: number
  ) => {
    if (props) {
      setInstagramWidth(instaWidth);
      setInstagramHeight(instaHeight);

      // Set the clicked item to active
      setActiveItemIndex(index);
      setSelectHeight("");
      setSelectWidth("");
    }
  };

  const handleWidthKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const inputElement = event.target as HTMLInputElement;

    if (selectUnit === "px" || selectUnit === "%") {
      if (!/^[0-9]*$/.test(event.key)) {
        event.preventDefault();
      }
      if (event.key === "0" && inputElement.value.length == 0) {
        event.preventDefault();
      }
      if (selectUnit === "px") {
        if (selectWidth.length >= 4) {
          event.preventDefault();
        }
      }
      if (selectUnit === "%") {
        if (selectWidth.length >= 3) {
          event.preventDefault();
        }
      }
    } else {
      if (!/^[0-9.]*$/.test(event.key)) {
        event.preventDefault();
      }

      if (selectUnit === "cm") {
        if (selectWidth.length >= 3) {
          event.preventDefault();
        }
      }

      if (selectUnit === "in") {
        if (parseInt(selectWidth) >= 50) {
          event.preventDefault();
        }
      }
    }
  };

  const handleHeightKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const inputElement = event.target as HTMLInputElement;
    if (selectUnit === "px" || selectUnit === "%") {
      if (!/^[0-9]*$/.test(event.key)) {
        event.preventDefault();
      }
      if (event.key === "0" && inputElement.value.length == 0) {
        event.preventDefault();
      }
      if (selectUnit === "px") {
        if (selectHeight.length >= 4) {
          event.preventDefault();
        }
      }
      if (selectUnit === "%") {
        if (selectHeight.length >= 3) {
          event.preventDefault();
        }
      }
    } else {
      if (!/^[0-9.]*$/.test(event.key)) {
        event.preventDefault();
      }
      if (selectUnit === "cm") {
        if (selectHeight.length >= 3) {
          event.preventDefault();
        }
      }

      if (selectUnit === "in") {
        if (parseInt(selectHeight) >= 50) {
          event.preventDefault();
        }
      }
    }
  };

  const closeImage = () => {
    setConvertedImages({
      png: "",
      jpg: "",
      gif: "",
      jpeg: ""
    });
  };

  const handleCancel = () => {
    setOnHover && setOnHover(false);
    setActiveItemIndex && setActiveItemIndex(-1);
    setActiveFacebookIndex && setActiveFacebookIndex(-1);
    setActiveInstagramIndex && setActiveInstagramIndex(-1);
    setActiveLinkedInIndex && setActiveLinkedInIndex(-1);
    setInstagramWidth(undefined);
    setInstagramHeight(undefined);
    setSelectHeight("");
    setSelectWidth("");
    setSelectedSize("Instagram");
    setImgFormat("png");
  };

  const handleConfirm = () => {
    setInstagramHeight(undefined);
    setInstagramWidth(undefined);
    setSelectHeight("");
    setSelectWidth("");
    setOnHover && setOnHover(false);
    setHideSidebar(true);
    setValue && setValue(false);
  };

  const handleRevert = () => {
    if (props) {
      setConvertedImages({
        png: "",
        jpg: "",
        gif: "",
        jpeg: ""
      });
      setSaveConfirm(false);
      setInstagramHeight(undefined);
      setInstagramWidth(undefined);
      setSelectHeight("");
      setSelectWidth("");
      setImgFormat("png");
      setSelectedSize("Instagram");
      setActiveItemIndex && setActiveItemIndex(-1);
      setActiveFacebookIndex && setActiveFacebookIndex(-1);
      setActiveInstagramIndex && setActiveInstagramIndex(-1);
      setActiveLinkedInIndex && setActiveLinkedInIndex(-1);
    }
  };

  return (
    <>
      {creditsVal && (
        <p className="resend-text">Remaining Credits: {creditsVal}</p>
      )}
      <h1 className="img-setting-txt">Image Settings</h1>
      <h1 className="sub-setting-txt">Image resizing</h1>
      <p className="save-target-txt">Resizing for</p>
      <FormControl sx={{ minWidth: "50%" }}>
        <Select
          value={selectSize}
          onChange={(e) => {setSelectedSize(e.target.value); setInstagramHeight(undefined); setInstagramWidth(undefined); setSelectHeight(""); setSelectWidth("");setActiveItemIndex && setActiveItemIndex(-1);
          setActiveFacebookIndex && setActiveFacebookIndex(-1);
          setActiveInstagramIndex && setActiveInstagramIndex(-1);
          setActiveLinkedInIndex && setActiveLinkedInIndex(-1);}}
          displayEmpty
          inputProps={{ "aria-label": "Without label" }}
          IconComponent={KeyboardArrowDownRoundedIcon}
          disabled={!props || saveConfirm ? true : false}
        >
          <MenuItem value={"Instagram"}>Instagram</MenuItem>
          <MenuItem value={"LinkedIn"}>LinkedIn</MenuItem>
          <MenuItem value={"Facebook"}>Facebook</MenuItem>
          <MenuItem value={"Twitter"}>Twitter</MenuItem>
          <MenuItem value={"Custom"}>Custom</MenuItem>
        </Select>
      </FormControl>
      <Box mt={3}>
        {selectSize === "Instagram" ? (
          <>
            <h1 className="sub-setting-txt">Image ratio</h1>
            <Grid container gap={3}>
              {instagramRatio.map((item, index) => {
                return (
                  <Grid
                    key={index}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Button
                      sx={muiStyle.ratioBtn}
                      className={`ratio-container ${
                        activeInstagramIndex === index ? "active" : ""
                      }`}
                      onClick={() =>
                        handleInstaSize(item.width, item.height, index)
                      }
                      disabled={!props || saveConfirm}
                    >
                      {item.value}
                    </Button>
                    <p className="ratio-txt">{item.type}</p>
                    <p className="ratio-size">{item.range}</p>
                  </Grid>
                );
              })}
            </Grid>
          </>
        ) : selectSize === "Twitter" ? (
          <>
            <h1 className="sub-setting-txt">Image ratio</h1>
            <Grid container gap={3}>
              {twitterRatio.map((item, index) => {
                return (
                  <Grid
                    key={index}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Button
                      sx={muiStyle.ratioBtn}
                      className={`ratio-container ${
                        activeItemIndex === index ? "active" : ""
                      }`}
                      onClick={() =>
                        handleTwiterSize(item.width, item.height, index)
                      }
                      disabled={!props || saveConfirm}
                    >
                      {item.value}
                    </Button>
                    <p className="ratio-txt">{item.type}</p>
                    <p className="ratio-size">{item.range}</p>
                  </Grid>
                );
              })}
            </Grid>
          </>
        ) : selectSize === "LinkedIn" ? (
          <>
            <h1 className="sub-setting-txt">Image ratio</h1>
            <Grid
              container
              gap={3}
              sx={{ display: "flex", justifyContent: "flex-start" }}
            >
              {linkedInRatio.map((item, index) => {
                return (
                  <Grid
                    key={index}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      width: "25%",
                    }}
                  >
                    <Button
                      sx={muiStyle.ratioBtn}
                      className={`ratio-container ${
                        activeLinkedInIndex === index ? "active" : ""
                      }`}
                      onClick={() =>
                        handleLinkedInSize(item.width, item.height, index)
                      }
                      disabled={!props || saveConfirm}
                    >
                      {item.value}
                    </Button>
                    <p className="ratio-txt">{item.type}</p>
                    <p className="ratio-size">{item.range}</p>
                  </Grid>
                );
              })}
            </Grid>
          </>
        ) : selectSize === "Facebook" ? (
          <>
            <h1 className="sub-setting-txt">Image ratio</h1>
            <Grid container gap={3}>
              {facebookRatio.map((item, index) => {
                return (
                  <Grid
                    key={index}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Button
                      sx={muiStyle.ratioBtn}
                      className={`ratio-container ${
                        activeFacebookIndex === index ? "active" : ""
                      }`}
                      onClick={() =>
                        handleFacebookSize(item.width, item.height, index)
                      }
                      disabled={!props || saveConfirm}
                    >
                      {item.value}
                    </Button>
                    <p className="ratio-txt">{item.type}</p>
                    <p className="ratio-size">{item.range}</p>
                  </Grid>
                );
              })}
            </Grid>
          </>
        ) : (
          <>
            <h1 className="sub-setting-txt">Image size</h1>
            {/* <p className="resize-size-txt">Unit</p> */}
            <FormControl sx={{ minWidth: 200 }}>
              <Select
                value={selectAuto}
                onChange={(e) => {
                  setSelectAuto(e.target.value);
                  setSelectHeight("");
                  setSelectWidth("");
                }}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
                IconComponent={KeyboardArrowDownRoundedIcon}
                disabled={!props || saveConfirm ? true : false}
              >
                <MenuItem value={"Auto"}>Auto</MenuItem>
                <MenuItem value={"Define"}>Define</MenuItem>
              </Select>
            </FormControl>
            <Grid></Grid>
            <Grid container gap={2}>
              <Grid>
                <p className="resize-size-txt">
                  {selectUnit === "%" ? "Percent" : "Width"}
                </p>
                <input
                  onChange={handleWidth}
                  value={selectWidth || ""}
                  type="text"
                  placeholder="Enter Here"
                  className="login-input"
                  onKeyPress={handleWidthKeyPress}
                  disabled={saveConfirm}
                />
              </Grid>
              {selectUnit !== "%" && (
                <Grid
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mt: 6,
                    cursor: "pointer",
                  }}
                >
                  {selectAuto === "Auto" ? <CloseLock /> : <OpenLock />}
                </Grid>
              )}
              {selectUnit !== "%" && (
                <Grid>
                  <p className="resize-size-txt">Height</p>
                  <input
                    onChange={handleheight}
                    value={selectHeight || ""}
                    type="text"
                    placeholder="Enter Here"
                    className="login-input"
                    onKeyPress={handleHeightKeyPress}
                    disabled={saveConfirm}
                  />
                </Grid>
              )}
              <Grid>
                <p className="resize-size-txt">Unit</p>
                <FormControl sx={{ minWidth: 150 }}>
                  <Select
                    value={selectUnit}
                    onChange={(e) => {
                      setSelectUnit(e.target.value);
                      setSelectHeight("");
                      setSelectWidth("");
                    }}
                    displayEmpty
                    inputProps={{ "aria-label": "Without label" }}
                    IconComponent={KeyboardArrowDownRoundedIcon}
                    disabled={!props || saveConfirm ? true : false}
                  >
                    <MenuItem value={"px"}>Pixel</MenuItem>
                    <MenuItem value={"%"}>Percent</MenuItem>
                    <MenuItem value={"cm"}>Centimeters</MenuItem>
                    <MenuItem value={"in"}>Inches</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid>
                <p className="resize-size-txt">DPI</p>
                <FormControl sx={{ minWidth: 150 }}>
                  <Select
                    value={selectDPI}
                    onChange={(e) => setSelectDPI(e.target.value)}
                    displayEmpty
                    inputProps={{ "aria-label": "Without label" }}
                    IconComponent={KeyboardArrowDownRoundedIcon}
                    disabled={!props || saveConfirm ? true : false}
                  >
                    <MenuItem value={"72"}>72</MenuItem>
                    <MenuItem value={"96"}>96</MenuItem>
                    <MenuItem value={"144"}>144</MenuItem>
                    <MenuItem value={"300"}>300</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </>
        )}
      </Box>
      <h1 className="sub-setting-txt">Target format</h1>
      <p className="save-target-txt">Save image as</p>
      <FormControl sx={{ minWidth: "50%" }}>
        <Tooltip
          title={
            (selectWidth === "" &&
              selectHeight === "" &&
              instagramWidth === undefined &&
              instagramHeight === undefined) ||
            (selectHeight === "" && selectWidth !== "") ||
            (selectHeight !== "" && selectWidth === "") ||
            (parseFloat(selectHeight) === 0 && parseFloat(selectWidth) === 0)
              ? "Please select Image Ratio or Image Resize before applying target format."
              : ""
          }
        >
          <Select
            value={imageFormate}
            onChange={(e) => setImgFormat(e.target.value)}
            displayEmpty
            inputProps={{ "aria-label": "Without label" }}
            IconComponent={KeyboardArrowDownRoundedIcon}
            disabled={
              !props ||
              saveConfirm ||
              (selectWidth === "" &&
                selectHeight === "" &&
                instagramWidth === undefined &&
                instagramHeight === undefined) ||
              (selectHeight === "" && selectWidth !== "") ||
              (selectHeight !== "" && selectWidth === "") ||
              (parseFloat(selectHeight) === 0 && parseFloat(selectWidth) === 0)
                ? true
                : false
            }
          >
            <MenuItem value={"png"}>PNG</MenuItem>
            <MenuItem value={"jpg"}>JPG</MenuItem>
            <MenuItem value={"jpeg"}>JPEG</MenuItem>
          </Select>
        </Tooltip>
      </FormControl>
      {selectSize !== "Custom" &&
      ((selectWidth === "" &&
        selectHeight === "" &&
        instagramWidth === undefined &&
        instagramHeight === undefined) ||
        (selectHeight === "" && selectWidth !== "") ||
        (selectHeight !== "" && selectWidth === "") ||
        (parseFloat(selectHeight) === 0 && parseFloat(selectWidth) === 0)) ? (
        <Stack sx={{ width: "100%", mt: 2 }} spacing={2}>
          <Alert severity="error">Please select Image ratio</Alert>
        </Stack>
      ) : selectSize === "Custom" &&
        ((selectWidth === "" &&
          selectHeight === "" &&
          instagramWidth === undefined &&
          instagramHeight === undefined) ||
          (selectHeight === "" && selectWidth !== "") ||
          (selectHeight !== "" && selectWidth === "") ||
          (parseFloat(selectHeight) === 0 && parseFloat(selectWidth) === 0)) ? (
        <Stack sx={{ width: "100%", mt: 2 }} spacing={2}>
          <Alert severity="error">Please enter Image dimensions</Alert>
        </Stack>
      ) : (
        ""
      )}
      <div className="resize-btn-wrapper">
        {saveConfirm ||
          (props && (
            <button
              className="resize-cancel-btn"
              onClick={() => {
                handleCancel();
              }}
              disabled={saveConfirm || !props ? true : false}
            >
              Cancel
            </button>
          ))}
        {saveConfirm && (
          <button
            className="resize-cancel-btn"
            onClick={handleRevert}
            disabled={saveConfirm ? false : true}
          >
            Revert
          </button>
        )}
        {saveConfirm ? (
          <button className="resize-review-btn" onClick={() => handleConfirm()}>
            Confirm
          </button>
        ) : (
          <>
            {((instagramWidth !== undefined && instagramHeight !== undefined) ||
              (selectHeight !== "" && selectWidth !== "") ||
              imageFormate !== "png") &&
              props && (
                <button
                  disabled={loading}
                  className="resize-review-btn"
                  onClick={handlePreview}
                >
                  Save
                </button>
              )}
            {loading && <div className="loader"></div>}
          </>
        )}
      </div>
      <ResponsiveDialog
        openDialog={openDialog}
        errorCode={errorCode}
        closeImage={closeImage}
        setOpenDialog={setOpenDialog}
      />
    </>
  );
};

export default ResizeImageFeature;
