import React, { useContext, useEffect, useState, useRef } from "react";
import { Box, Dialog } from "@mui/material";
import { ConvertedImages, ImageDimension } from "../../interfaces/Interfaces";
import { CreateContext } from "../../App";
import { ImageResizeHeading, ImageResizePara } from "../../constants/constants";
import ResizeImageFeature from "../../components/ImageEditFeature/ResizeImageFeature";
import ResizeImgEdit from "../../components/ImageProcess/ResizeImgEdit";

interface IProps {}

const ResizeImage: React.FC<IProps> = () => {
  const [image, setImage] = useState<string | ArrayBuffer | null>(null);
  const [onHover, setOnHover] = useState<boolean>(false);
  const [imgFormat, setImageFormat] = useState<string>("png");
  const [updateImage, setUpdateImage] = useState<File | undefined>();
  const [convertedImages, setConvertedImages] = useState<ConvertedImages>({
    png: "",
    jpg: "",
    gif: "",
    jpeg: "",
  });
  const [imageDimensions, setImageDimensions] = useState<ImageDimension>({
    width: 0,
    height: 0,
  });
  const imageRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [updatedFileName, setUpdatedFileName] = useState("");
  const [selectSize, setSelectedSize] = useState<string>("Instagram");
  const [selectAuto, setSelectAuto] = useState("Define");
  const [selectUnit, setSelectUnit] = useState("px");
  const [selectDPI, setSelectDPI] = useState("96");
  const [selectWidth, setSelectWidth] = useState<string>("");
  const [selectHeight, setSelectHeight] = useState<string>("");
  const [activeItemIndex, setActiveItemIndex] = useState(-1);
  const [activeLinkedInIndex, setActiveLinkedInIndex] = useState(-1);
  const [activeFacebookIndex, setActiveFacebookIndex] = useState(-1);
  const [activeInstagramIndex, setActiveInstagramIndex] = useState(-1);
  const [instagramWidth, setInstagramWidth] = useState<number | undefined>(
    undefined
  );
  const [instagramHeight, setInstagramHeight] = useState<number | undefined>(
    undefined
  );
  const [hideSidebar, setHideSidebar] = useState(false);

  const contextValue = useContext(CreateContext);
  const [loading, setLoading] = useState<boolean>(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setValue = contextValue ? contextValue.setValue : () => {};

  useEffect(() => {
    if (image) {
      setValue(true);
    } else {
      setValue(false);
    }
  }, [image, setValue]);

  const handleImageLoad = () => {
    if (imageRef.current) {
      const { naturalHeight, naturalWidth } = imageRef.current;
      setImageDimensions({ width: naturalWidth, height: naturalHeight });
    }
  };

  return (
    <>
      <Box display={"flex"}>
        {hideSidebar ? (
          <Box width={"100%"}>
            <ResizeImgEdit
              image={image}
              setImage={setImage}
              heading={ImageResizeHeading}
              paragraph={ImageResizePara}
              onHover={onHover}
              imageFormat={imgFormat}
              setUpdateImage={setUpdateImage}
              convertedImages={convertedImages}
              setConvertedImages={setConvertedImages}
              setFileName={setFileName}
              updatedFileName={updatedFileName}
              setSelectedSize={setSelectedSize}
              setActiveLinkedInIndex={setActiveLinkedInIndex}
              setActiveFacebookIndex={setActiveFacebookIndex}
              setActiveInstagramIndex={setActiveInstagramIndex}
              setActiveItemIndex={setActiveItemIndex}
              setHideSidebar={setHideSidebar}
              hideSidebar={hideSidebar}
              setImageFormat={setImageFormat}
            />
          </Box>
        ) : (
          <>
            <Box width={image ? "70%" : "100%"}>
              <ResizeImgEdit
                image={image}
                setImage={setImage}
                heading={ImageResizeHeading}
                paragraph={ImageResizePara}
                onHover={onHover}
                imageFormat={imgFormat}
                setUpdateImage={setUpdateImage}
                convertedImages={convertedImages}
                setConvertedImages={setConvertedImages}
                setFileName={setFileName}
                updatedFileName={updatedFileName}
                setSelectedSize={setSelectedSize}
                setActiveLinkedInIndex={setActiveLinkedInIndex}
                setActiveFacebookIndex={setActiveFacebookIndex}
                setActiveInstagramIndex={setActiveInstagramIndex}
                setActiveItemIndex={setActiveItemIndex}
                setHideSidebar={setHideSidebar}
                hideSidebar={hideSidebar}
                setImageFormat={setImageFormat}
              />
            </Box>

            {image && (
              <>
                <div className="sidebar-drawer">
                  {!onHover && (
                    <div className="resize-transparent-screen">
                      <button
                        className="transparent-btn"
                        onClick={() => {
                          setOnHover(true);
                          setValue(true);
                        }}
                      >
                        Start Editing Image
                      </button>
                    </div>
                  )}
                  <ResizeImageFeature
                    setImgFormat={setImageFormat}
                    imageFormate={imgFormat}
                    updateImage={updateImage}
                    setConvertedImages={setConvertedImages}
                    convertedImages={convertedImages}
                    imageDimensions={imageDimensions}
                    setUpdatedFileName={setUpdatedFileName}
                    fileName={fileName}
                    setSelectedSize={setSelectedSize}
                    selectSize={selectSize}
                    setSelectAuto={setSelectAuto}
                    selectAuto={selectAuto}
                    setSelectUnit={setSelectUnit}
                    selectUnit={selectUnit}
                    setSelectDPI={setSelectDPI}
                    selectDPI={selectDPI}
                    setSelectWidth={setSelectWidth}
                    selectWidth={selectWidth}
                    setSelectHeight={setSelectHeight}
                    selectHeight={selectHeight}
                    setActiveItemIndex={setActiveItemIndex}
                    activeItemIndex={activeItemIndex}
                    setInstagramWidth={setInstagramWidth}
                    instagramWidth={instagramWidth}
                    setInstagramHeight={setInstagramHeight}
                    instagramHeight={instagramHeight}
                    activeLinkedInIndex={activeLinkedInIndex}
                    setActiveLinkedInIndex={setActiveLinkedInIndex}
                    activeFacebookIndex={activeFacebookIndex}
                    setActiveFacebookIndex={setActiveFacebookIndex}
                    activeInstagramIndex={activeInstagramIndex}
                    setActiveInstagramIndex={setActiveInstagramIndex}
                    setHideSidebar={setHideSidebar}
                    setLoading={setLoading}
                    loading={loading}
                  />
                </div>
              </>
            )}
          </>
        )}

        <Dialog open={onHover}>
          <Box
            width={"70%"}
            height={"100vh"}
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            pt={15}
            sx={{userSelect:"none"}}
          >
            {loading ? (
              <div className="loader"></div>
            ) : (
              <div
                style={{
                  width: "50%",
                  height: "50%",
                  // border: "2px solid red",
                  objectFit: "fill",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <img
                  className="upload-image"
                  ref={imageRef}
                  onLoad={handleImageLoad}
                  src={
                    convertedImages.gif !== "" ||
                    convertedImages.jpg !== "" ||
                    convertedImages.png !== ""
                      ? imgFormat === "png"
                        ? convertedImages.png?.toString()
                        : imgFormat === "jpg"
                        ? convertedImages.jpg?.toString()
                        : imgFormat === "jpeg"
                        ? convertedImages.jpg?.toString()
                        : convertedImages.png?.toString()
                      : image?.toString()
                  }
                  alt="Preview"
                  style={{
                    maxHeight: "50vh",
                    maxWidth: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            )}
          </Box>
          <Box width={"30%"}>
            <div className="sidebar-drawer">
              <ResizeImageFeature
                setOnHover={setOnHover}
                setImgFormat={setImageFormat}
                imageFormate={imgFormat}
                updateImage={updateImage}
                setConvertedImages={setConvertedImages}
                convertedImages={convertedImages}
                props
                imageDimensions={imageDimensions}
                setUpdatedFileName={setUpdatedFileName}
                fileName={fileName}
                setSelectedSize={setSelectedSize}
                selectSize={selectSize}
                setSelectAuto={setSelectAuto}
                selectAuto={selectAuto}
                setSelectUnit={setSelectUnit}
                selectUnit={selectUnit}
                setSelectDPI={setSelectDPI}
                selectDPI={selectDPI}
                setSelectWidth={setSelectWidth}
                selectWidth={selectWidth}
                setSelectHeight={setSelectHeight}
                selectHeight={selectHeight}
                setActiveItemIndex={setActiveItemIndex}
                activeItemIndex={activeItemIndex}
                setInstagramWidth={setInstagramWidth}
                instagramWidth={instagramWidth}
                setInstagramHeight={setInstagramHeight}
                instagramHeight={instagramHeight}
                activeLinkedInIndex={activeLinkedInIndex}
                setActiveLinkedInIndex={setActiveLinkedInIndex}
                activeFacebookIndex={activeFacebookIndex}
                setActiveFacebookIndex={setActiveFacebookIndex}
                activeInstagramIndex={activeInstagramIndex}
                setActiveInstagramIndex={setActiveInstagramIndex}
                setHideSidebar={setHideSidebar}
                setLoading={setLoading}
                loading={loading}
              />
            </div>
          </Box>
        </Dialog>
      </Box>
    </>
  );
};

export default ResizeImage;
