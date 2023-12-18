import React, { useContext, useEffect, useState } from "react";
import { Box, Dialog } from "@mui/material";
import ImageProcess from "../../components/ImageProcess";
import ImageEnhancementFeature from "../../components/ImageEditFeature/EnhancementFeature.tsx";
import { ImageEnhanceHeading, ImageEnhancePara } from "../../constants/constants.ts";
import { CreateContext } from "../../App.tsx";

interface IProps {}

const ImageEnhancementDetails: React.FC<IProps> = () => {
  const [image, setImage] = useState<string | ArrayBuffer | null>(null);
  const [onHover, setOnHover] = useState<boolean>(false);
  const [imgFormat, setImageFormat] = useState<string>("png");
  const [updateImage, setUpdateImage] = useState<File | undefined>();
  const [formatedImg, setFormatedImg] = useState<string | ArrayBuffer | null>(
    ""
  );
  const [convertedImages, setConvertedImages] = useState<string | ArrayBuffer | null>("");
  const [cropImage, setCropImage] = useState<boolean>(false);
  const [iconIndex, setIconIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [credits, setCredits] = useState<number | undefined>(undefined);
  const [enableIcons, setEnableIcons] = useState<boolean>(false);
  const [hideSidebar, setHideSidebar] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [updatedFileName, setUpdatedFileName] = useState<string>("");

  const contextValue = useContext(CreateContext);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setValue = contextValue ? contextValue.setValue : () => {};

  useEffect(() => {
    if (formatedImg) {
      setValue(true);
    } else {
      setValue(false);
    }
  }, [formatedImg, setValue]);

  return (
    <>
      <Box display={"flex"}>
        {hideSidebar ? (
          <Box width={"100%"}>
            <ImageProcess
              image={image}
              setImage={setImage}
              heading={ImageEnhanceHeading}
              paragraph={ImageEnhancePara}
              onHover={onHover}
              imageFormat={imgFormat}
              setUpdateImage={setUpdateImage}
              formatedImg={formatedImg}
              setFormatedImg={setFormatedImg}
              setConvertedImages={setConvertedImages}
              convertedImages={convertedImages}
              enhancement
              setIconIndex={setIconIndex}
              setCredits={setCredits}
              setHideSidebar={setHideSidebar}
              hideSidebar={hideSidebar}
              setImageFormat={setImageFormat}
              setFileName={setFileName}
              fileName={fileName}
              setUpdatedFileName={setUpdatedFileName}
              updatedFileName={updatedFileName}
            />
          </Box>
        ) : (
          <>
            <Box width={formatedImg ? "70%" : "100%"}>
              <ImageProcess
                image={image}
                setImage={setImage}
                heading={ImageEnhanceHeading}
                paragraph={ImageEnhancePara}
                onHover={onHover}
                imageFormat={imgFormat}
                setUpdateImage={setUpdateImage}
                formatedImg={formatedImg}
                setFormatedImg={setFormatedImg}
                setConvertedImages={setConvertedImages}
                convertedImages={convertedImages}
                enhancement
                setIconIndex={setIconIndex}
                setCredits={setCredits}
                setHideSidebar={setHideSidebar}
                hideSidebar={hideSidebar}
                setImageFormat={setImageFormat}
                setFileName={setFileName}
                fileName={fileName}
                setUpdatedFileName={setUpdatedFileName}
                updatedFileName={updatedFileName}
              />
            </Box>
            {formatedImg && (
              <>
                <div className="sidebar-drawer">
                  {!onHover && (
                    <div className="transparent-screen">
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
                  <ImageEnhancementFeature
                    setImgFormat={setImageFormat}
                    imageFormate={imgFormat}
                    updateImage={updateImage}
                    setConvertedImages={setConvertedImages}
                    convertedImages={convertedImages}
                    setCropImage={setCropImage}
                    cropImage={cropImage}
                    setIconIndex={setIconIndex}
                    iconIndex={iconIndex}
                    setLoading={setLoading}
                    loading={loading}
                    credits={credits}
                    setEnableIcons={setEnableIcons}
                    enableIcons={enableIcons}
                    setHideSidebar={setHideSidebar}
                    hideSidebar={hideSidebar}
                    formatedImg={formatedImg}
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
                  src={
                    convertedImages?.toString()
                      ? convertedImages.toString()
                      : image?.toString()
                  }
                  alt="Preview"
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "fill",
                  }}
                />
              </div>
            )}
          </Box>
          <Box width={"30%"}>
            <div className="sidebar-drawer">
              <ImageEnhancementFeature
                setOnHover={setOnHover}
                setImgFormat={setImageFormat}
                imageFormate={imgFormat}
                updateImage={updateImage}
                setConvertedImages={setConvertedImages}
                convertedImages={convertedImages}
                setCropImage={setCropImage}
                cropImage={cropImage}
                props
                setIconIndex={setIconIndex}
                iconIndex={iconIndex}
                setLoading={setLoading}
                loading={loading}
                credits={credits}
                setEnableIcons={setEnableIcons}
                enableIcons={enableIcons}
                setHideSidebar={setHideSidebar}
                hideSidebar={hideSidebar}
                formatedImg={formatedImg}
              />
            </div>
          </Box>
        </Dialog>
      </Box>
    </>
  );
};

export default ImageEnhancementDetails;
