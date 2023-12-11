import React, { useContext, useEffect, useState } from "react";
import { CreateContext } from "../../App.tsx";
import { Box, Dialog } from "@mui/material";
import ImageProcess from "../../components/ImageProcess";
import BackgroundFeature from "../../components/ImageEditFeature/ImgBackgroundFeature/index.tsx";
import { ConvertedImages } from "../../interfaces/Interfaces.ts";
import {
  BackgeoundRemoverPara,
  BackgroundRemoverHeading,
} from "../../Constants";

interface IProps {}

const ImageEnhancementDetails: React.FC<IProps> = () => {
  const [image, setImage] = useState<string | ArrayBuffer | null>(null);
  const [onHover, setOnHover] = useState<boolean>(false);
  const [imgFormat, setImageFormat] = useState<string>("png");
  const [updateImage, setUpdateImage] = useState<File | undefined>();
  const [formatedImg, setFormatedImg] = useState<string | ArrayBuffer | null>(
    ""
  );
  const [convertedImages, setConvertedImages] = useState<ConvertedImages>({
    png: "",
    jpg: "",
    gif: "",
    jpeg: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [backgroundBoxIndex, setBackgroundBoxIndex] = useState<number | null>(
    null
  );
  const [shadowBoxIndex, setshadowBoxIndex] = useState<number | null>(null);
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
              heading={BackgroundRemoverHeading}
              paragraph={BackgeoundRemoverPara}
              onHover={onHover}
              imageFormat={imgFormat}
              setUpdateImage={setUpdateImage}
              formatedImg={formatedImg}
              setFormatedImg={setFormatedImg}
              setConvertedImages={setConvertedImages}
              convertedImages={convertedImages}
              backgroundRemover
              setshadowBoxIndex={setshadowBoxIndex}
              setBackgroundBoxIndex={setBackgroundBoxIndex}
              setCredits={setCredits}
              setHideSidebar={setHideSidebar}
              hideSidebar={hideSidebar}
              setEnableIcons={setEnableIcons}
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
                heading={BackgroundRemoverHeading}
                paragraph={BackgeoundRemoverPara}
                onHover={onHover}
                imageFormat={imgFormat}
                setUpdateImage={setUpdateImage}
                formatedImg={formatedImg}
                setFormatedImg={setFormatedImg}
                setConvertedImages={setConvertedImages}
                convertedImages={convertedImages}
                backgroundRemover
                setshadowBoxIndex={setshadowBoxIndex}
                setBackgroundBoxIndex={setBackgroundBoxIndex}
                setCredits={setCredits}
                setHideSidebar={setHideSidebar}
                hideSidebar={hideSidebar}
                setEnableIcons={setEnableIcons}
                setImageFormat={setImageFormat}
                setFileName={setFileName}
                fileName={fileName}
                setUpdatedFileName={setUpdatedFileName}
                updatedFileName={updatedFileName}
              />
            </Box>
            {formatedImg ? (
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
                        Click to Activate
                      </button>
                    </div>
                  )}
                  <BackgroundFeature
                    setImgFormat={setImageFormat}
                    imageFormate={imgFormat}
                    updateImage={updateImage}
                    setConvertedImages={setConvertedImages}
                    convertedImages={convertedImages}
                    setLoading={setLoading}
                    loading={loading}
                    backgroundBoxIndex={backgroundBoxIndex}
                    setBackgroundBoxIndex={setBackgroundBoxIndex}
                    shadowBoxIndex={shadowBoxIndex}
                    setshadowBoxIndex={setshadowBoxIndex}
                    credits={credits}
                    setEnableIcons={setEnableIcons}
                    enableIcons={enableIcons}
                    setHideSidebar={setHideSidebar}
                    hideSidebar={hideSidebar}
                  />
                </div>
              </>
            ) : (
              ""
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
          >
            {loading ? (
              <div className="loader"></div>
            ) : (
              <img
                className="upload-image"
                src={
                  convertedImages.gif?.toString() !== "" ||
                  convertedImages.jpg?.toString() !== "" ||
                  convertedImages.jpeg?.toString() !== "" ||
                  convertedImages.png?.toString() !== ""
                    ? imgFormat === "png"
                      ? convertedImages.png?.toString()
                      : imgFormat === "jpg"
                      ? convertedImages.jpg?.toString()
                      : imgFormat === "jpeg"
                      ? convertedImages.jpg?.toString()
                      : convertedImages.png?.toString()
                    : formatedImg?.toString()
                }
                alt="Preview"
                style={{
                  maxHeight: "50vh",
                  maxWidth: "100%",
                  objectFit: "cover",
                }}
              />
            )}
          </Box>
          <Box width={"30%"}>
            <div className="sidebar-drawer">
              <BackgroundFeature
                props
                setOnHover={setOnHover}
                setImgFormat={setImageFormat}
                imageFormate={imgFormat}
                updateImage={updateImage}
                setConvertedImages={setConvertedImages}
                convertedImages={convertedImages}
                setLoading={setLoading}
                loading={loading}
                backgroundBoxIndex={backgroundBoxIndex}
                setBackgroundBoxIndex={setBackgroundBoxIndex}
                shadowBoxIndex={shadowBoxIndex}
                setshadowBoxIndex={setshadowBoxIndex}
                credits={credits}
                setEnableIcons={setEnableIcons}
                enableIcons={enableIcons}
                setHideSidebar={setHideSidebar}
                hideSidebar={hideSidebar}
              />
            </div>
          </Box>
        </Dialog>
      </Box>
    </>
  );
};

export default ImageEnhancementDetails;
