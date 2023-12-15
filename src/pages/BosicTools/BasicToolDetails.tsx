import React, { useContext, useEffect, useState, useRef } from "react";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import { Box, Dialog } from "@mui/material";
import { BasicFeatureHeading, BasicFeaturePara } from "../../Constants";
import { ConvertedImages } from "../../interfaces/Interfaces.ts";
import { CreateContext } from "../../App.tsx";
import BasicToolProcess from "../../components/ImageProcess/BasicToolProcess.tsx";
import BasicToolFeature from "../../components/ImageEditFeature/BasicToolFeature/index.tsx";

interface IProps {}

const BasicToolDetails: React.FC<IProps> = () => {
  const [image, setImage] = useState<string | ArrayBuffer | null>(null);
  const [updatedImage, setUpdatedImage] = useState<string | ArrayBuffer | null>(
    null
  );
  const [onHover, setOnHover] = useState<boolean>(false);
  const [uploadImgFormat, setUploadImgFormat] = useState<string>("");
  const [imgFormat, setImageFormat] = useState<string>(uploadImgFormat);
  const [updateImage, setUpdateImage] = useState<File | undefined>();
  const [convertedImages, setConvertedImages] = useState<ConvertedImages>({
    png: "",
    jpg: "",
    gif: "",
    jpeg: "",
  });
  const cropperRef = useRef<any>(null);
  const [cropImage, setCropImage] = useState<boolean>(false);
  const [iconIndex, setIconIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [hideSidebar, setHideSidebar] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [updatedFileName, setUpdatedFileName] = useState<string>("");
  const [enableIcons, setEnableIcons] = useState<boolean>(false);

  const contextValue = useContext(CreateContext);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setValue = contextValue ? contextValue.setValue : () => {};

  useEffect(() => {
    if (image) {
      setValue(true);
    } else {
      setValue(false);
    }
  }, [image, setValue]);

  return (
    <>
      <Box display={"flex"}>
        {hideSidebar ? (
          <Box width={"100%"}>
            <BasicToolProcess
              image={image}
              setImage={setImage}
              heading={BasicFeatureHeading}
              paragraph={BasicFeaturePara}
              onHover={onHover}
              imageFormat={imgFormat}
              setUpdateImage={setUpdateImage}
              convertedImages={convertedImages}
              setConvertedImages={setConvertedImages}
              setIconIndex={setIconIndex}
              setHideSidebar={setHideSidebar}
              hideSidebar={hideSidebar}
              setEnableIcons={setEnableIcons}
              setImageFormat={setImageFormat}
              setFileName={setFileName}
              fileName={fileName}
              setUpdatedFileName={setUpdatedFileName}
              updatedFileName={updatedFileName}
              setUpdatedImage={setUpdatedImage}
              updatedImage={updatedImage}
              setUploadImgFormat={setUploadImgFormat}
              uploadImgFormat={uploadImgFormat}
            />
          </Box>
        ) : (
          <>
            <Box width={image ? "70%" : "100%"}>
              <BasicToolProcess
                image={image}
                setImage={setImage}
                heading={BasicFeatureHeading}
                paragraph={BasicFeaturePara}
                onHover={onHover}
                imageFormat={imgFormat}
                setUpdateImage={setUpdateImage}
                convertedImages={convertedImages}
                setConvertedImages={setConvertedImages}
                setIconIndex={setIconIndex}
                setHideSidebar={setHideSidebar}
                hideSidebar={hideSidebar}
                setEnableIcons={setEnableIcons}
                setImageFormat={setImageFormat}
                setFileName={setFileName}
                fileName={fileName}
                setUpdatedFileName={setUpdatedFileName}
                updatedFileName={updatedFileName}
                setUpdatedImage={setUpdatedImage}
                updatedImage={updatedImage}
                setUploadImgFormat={setUploadImgFormat}
                uploadImgFormat={uploadImgFormat}
              />
            </Box>
            {image && (
              <>
                <div className="sidebar-drawer">
                  {!onHover && (
                    <div className="transparent-screen">
                      <button
                        className="transparent-btn"
                        onClick={() => {
                          setOnHover(true);
                          setValue(true);
                          setCropImage(false);
                        }}
                      >
                        Click to Activate
                      </button>
                    </div>
                  )}
                  <BasicToolFeature
                    setImgFormat={setImageFormat}
                    imageFormate={imgFormat}
                    updateImage={updateImage}
                    setConvertedImages={setConvertedImages}
                    convertedImages={convertedImages}
                    cropperRef={cropperRef}
                    setCropImage={setCropImage}
                    cropImage={cropImage}
                    setIconIndex={setIconIndex}
                    iconIndex={iconIndex}
                    setLoading={setLoading}
                    loading={loading}
                    setHideSidebar={setHideSidebar}
                    hideSidebar={hideSidebar}
                    setEnableIcons={setEnableIcons}
                    enableIcons={enableIcons}
                    setUpdatedImage={setUpdatedImage}
                    setUploadImgFormat={setUploadImgFormat}
                    uploadImgFormat={uploadImgFormat}
                    updatedImage={updatedImage}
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
            sx={{ userSelect: "none" }}
            pt={15}
          >
            {cropImage ? (
              <>
                {loading ? (
                  <div className="loader"></div>
                ) : (
                  <Cropper
                    src={
                      updatedImage?.toString()
                        ? updatedImage.toString()
                        : image?.toString()
                    }
                    style={{
                      maxHeight: "50vh",
                      maxWidth: "50%",
                      objectFit: "cover",
                    }}
                    onInitialized={(instance) => {
                      cropperRef.current = instance;
                    }}
                    ref={cropperRef}
                    initialAspectRatio={1}
                    preview=".img-preview"
                    viewMode={1}
                    minCropBoxHeight={10}
                    minCropBoxWidth={10}
                    responsive={true}
                    autoCropArea={1}
                    checkOrientation={false}
                    guides={true}
                  />
                )}
              </>
            ) : (
              <>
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
                        updatedImage?.toString()
                          ? updatedImage.toString()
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
              </>
            )}
          </Box>
          <Box width={"30%"}>
            <div className="sidebar-drawer">
              <BasicToolFeature
                setOnHover={setOnHover}
                setImgFormat={setImageFormat}
                imageFormate={imgFormat}
                updateImage={updateImage}
                setConvertedImages={setConvertedImages}
                convertedImages={convertedImages}
                cropperRef={cropperRef}
                setCropImage={setCropImage}
                cropImage={cropImage}
                props
                setIconIndex={setIconIndex}
                iconIndex={iconIndex}
                setLoading={setLoading}
                loading={loading}
                setHideSidebar={setHideSidebar}
                hideSidebar={hideSidebar}
                setEnableIcons={setEnableIcons}
                enableIcons={enableIcons}
                setUpdatedImage={setUpdatedImage}
                setUploadImgFormat={setUploadImgFormat}
                uploadImgFormat={uploadImgFormat}
                updatedImage={updatedImage}
              />
            </div>
          </Box>
        </Dialog>
      </Box>
    </>
  );
};

export default BasicToolDetails;
