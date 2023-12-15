import React, { ChangeEvent, DragEvent, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import heic2any from "heic2any";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import ImageIcon from "../../svg/ImageIcon";
import { ConvertedImages } from "../../interfaces/Interfaces";
import { CreateContext } from "../../App";
import ResponsiveDialog from "../ErrorDialog";

interface IProp {
  setImage: (image: string | ArrayBuffer | null) => void;
  image: string | ArrayBuffer | null;
  heading: string;
  paragraph: string;
  onHover?: boolean;
  imageFormat: string;
  setUpdateImage: (updatedImg: File | undefined) => void;
  convertedImages: ConvertedImages;
  setConvertedImages: (convertedImages: ConvertedImages) => void;
  setIconIndex?: (iconIndex: number | null) => void;
  setHideSidebar?: (hideSidebar: boolean) => void;
  hideSidebar?: boolean;
  setEnableIcons?: (enableIcons: boolean) => void;
  setImageFormat?: (imageFormate: string) => void;
  setFileName?: (fileName: string) => void;
  fileName?: string;
  setUpdatedFileName?: (updatedFileName: string) => void;
  updatedFileName?: string;
  updatedImage: string | ArrayBuffer | null;
  setUploadImgFormat: (uploadImgFormat: string) => void;
  uploadImgFormat: string;
  setUpdatedImage: (image: string | ArrayBuffer | null) => void;
}

const BasicToolProcess: React.FC<IProp> = ({
  setImage,
  image,
  heading,
  paragraph,
  onHover,
  imageFormat,
  setUpdateImage,
  // convertedImages,
  setConvertedImages,
  setIconIndex,
  setHideSidebar,
  hideSidebar,
  setEnableIcons,
  setImageFormat,
  setFileName,
  fileName,
  updatedImage,
  setUploadImgFormat,
  setUpdatedImage,
  uploadImgFormat
  // setUpdatedFileName,
  // updatedFileName,
}) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [errorCode, setErrorCode] = useState<number>(0);
  const [downlodLoading , setDownlodLoading] = useState(false);

  const navigate = useNavigate();
  const contextValue = useContext(CreateContext);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setValue = contextValue ? contextValue.setValue : () => {};

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    const file = (e.dataTransfer.files[0] as File) || null;
    if (file) {
      handleImageUpload(file);
      setUpdateImage(file);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = (e.target.files && e.target.files[0]) || null;
    setUpdateImage(undefined);
    if (file) {
      const heicType = file.name.split(".")[1];
      if (
        (file.type && file.type.startsWith("image/png")) ||
        (file.type && file.type.startsWith("image/jpg")) ||
        (file.type && file.type.startsWith("image/jpeg")) ||
        (file.type && file.type.startsWith("image/webp"))
      ) {
        handleImageUpload(file);
        setUpdateImage(file);
      } else if (
        (file.type && file.type.startsWith("image/heif")) ||
        heicType === "heic" ||
        heicType === "HEIC" ||
        (file.type && file.type.startsWith("image/heic"))
      ) {
        heic2any({
          blob: file,
          toType: "image/jpeg",
          quality: 0.9, // Adjust the quality if needed
        })
          .then((convertedBlob: Blob | Blob[]) => {
            if (Array.isArray(convertedBlob)) {
              // Handle multiple Blobs if received
              convertedBlob.forEach((blob: Blob, index: number) => {
                const convertedFile = new File(
                  [blob],
                  `${file.name}_${index}`,
                  {
                    type: "image/jpeg",
                  }
                );
                handleImageUpload(convertedFile);
                // Handle other operations with individual blobs
                if (index === 0) {
                  // Example: setting only the first blob as the update image
                  setUpdateImage(convertedFile);
                }
              });
            } else {
              // Handle single Blob
              const convertedFile = new File([convertedBlob], file.name, {
                type: "image/jpeg",
              });
              handleImageUpload(convertedFile);
              setUpdateImage(convertedFile);
            }
          })
          .catch((error) => {
            if (error.code === 1) {
              handleImageUpload(file);
              setUpdateImage(file);
            }

            console.error("Error converting HEIC to JPEG:", error);
            // Handle conversion errors
          });
      } else {
        setOpenDialog(true);
        setErrorCode(415);
        // You can add an error message or perform any other necessary action here
      }
    }
  };

  const handleImageUpload = (file: File) => {
    setFileName && setFileName(file.name.split(".")[0]);
    setUploadImgFormat && setUploadImgFormat(file.name.split(".")[1].toLocaleLowerCase())
    setImageFormat && setImageFormat(file.name.split(".")[1].toLocaleLowerCase())
    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const downloadImage = () => {
    // const convertedUrl =
    //   imageFormat === "png"
    //     ? convertedImages.png?.toString()
    //     : imageFormat === "jpg"
    //     ? convertedImages.jpg?.toString()
    //     : convertedImages.gif?.toString();
    // if (convertedUrl) {
    //   const a = document.createElement("a");
    //   a.href = convertedUrl;
    //   a.download = `processed_${fileName}.${imageFormat}`;
    //   a.click();
    // }
    // Convert base64 JPEG to Blob
    
    if(updatedImage){
      setDownlodLoading(true);
      const img: any = new Image();
      img.onload = function () {
        const startTime = performance.now();
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
  
        const ctx = canvas.getContext('2d');
        ctx && ctx.drawImage(img, 0, 0);
  
        // Convert canvas content to PNG
        const pngData = canvas.toDataURL(imageFormat === 'png' ? 'image/png' : imageFormat === 'jpg' ? 'image/jpeg' : 'image/jpeg', 0.5);
        console.log(pngData,'pngData');
  
        // Create a temporary anchor element
        const anchor = document.createElement('a');
        anchor.href = pngData;
        anchor.download = `processed_${fileName}.${imageFormat}`;
  
        // Trigger download
        anchor.click();
        const endTime = performance.now(); // Record end time
      const downloadTime = endTime - startTime; // Calculate download time
      console.log(`Image download time: ${downloadTime} milliseconds`);
      setDownlodLoading(false);
      };
  
      img.src = updatedImage;
    }
    
  };

  const closeImage = () => {
    setConvertedImages({
      png: "",
      jpg: "",
      gif: "",
      jpeg: ""
    });
    setUpdatedImage && setUpdatedImage("")
    setImage("");
    setIconIndex && setIconIndex(null);
    setHideSidebar && setHideSidebar(false);
    setEnableIcons && setEnableIcons(false);
    setValue(false);
    setImageFormat && setImageFormat(uploadImgFormat);
  };

  const revertAllChanges = () => {
    setErrorCode(101);
    setOpenDialog(true);
  };

  const confirmChanges = () => {
    setHideSidebar && setHideSidebar(false);
    setIconIndex && setIconIndex(null);
    setImageFormat && setImageFormat(uploadImgFormat);
    setValue(true);
    setConvertedImages({
      png: "",
      jpg: "",
      gif: "",
      jpeg: ""
    });
    setUpdatedImage("")
    setEnableIcons && setEnableIcons(false);
  };

  return (
    <Box width={"100%"} pt={5} className="image-process">
      <Box display={"flex"} gap={7} ml={10}>
        <span
          className="arrow"
          onClick={() => {
            navigate(-1);
            setValue(false);
          }}
        >
          <ArrowBackIcon fontSize="large" />
        </span>
        <Box>
          <h1 className="img-upload-heading">{heading}</h1>
          <p className="img-upload-sub-heading">{paragraph}</p>
        </Box>
      </Box>

      {!image ? (
        <Box
          display={"flex"}
          flexDirection={"column"}
          alignItems={"center"}
          justifyContent={"center"}
          mt={3}
        >
          <Box className="image-uploader">
            <Box width={"50%"}>
              <label className="upload-enter-img">Upload Image</label>
              <div
                className="drop-area"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <Box mb={"20px"}>
                  <ImageIcon />
                </Box>
                <p className="drag-drop-txt">Drag and Drop to upload</p>
                <p className="small-or-text">or</p>
                <input
                  className="choose-image"
                  type="file"
                  accept="image/*"
                  id="choose"
                  onChange={handleFileChange}
                />
                <label htmlFor="choose">
                  <span className="choose-file">Choose file</span>
                </label>
              </div>
            </Box>
          </Box>
        </Box>
      ) : (
        <Box
          display={"flex"}
          flexDirection={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          mt={4}
          sx={{ userSelect: "none" }}
        >
          {image && (
            <Box
              width={"60%"}
              maxHeight={"20%"}
              position={"relative"}
              display={"flex"}
              flexDirection={"column"}
              alignItems={"center"}
            >
              {!onHover && (
                <>
                  <Box
                    sx={{ cursor: "pointer", width: "100%", textAlign: "end" }}
                    onClick={closeImage}
                  >
                    <HighlightOffIcon fontSize="large" />
                  </Box>
                  <Box
                    sx={{ border: "2px dashed #a8a8a8" }}
                    width={"100%"}
                    height={{
                      xs: "10vh",
                      sm: "50vh",
                      md: "30vh",
                      lg: "50vh",
                      xl: "60vh",
                    }}
                    display={"flex"}
                    justifyContent={"center"}
                    alignItems={"center"}
                  >
                    <img
                      src={
                        updatedImage?.toString() ? updatedImage.toString() 
                        : image?.toString()
                      }
                      alt="Preview"
                      style={{
                        maxHeight: "100%",
                        maxWidth: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                </>
              )}
            </Box>
          )}
          <Box
            display={"flex"}
            justifyContent={"center"}
            gap={5}
            width={hideSidebar ? "30%" : "15%"}
          >
            <>
              {!onHover && hideSidebar && (
                <div style={{display:"flex", justifyContent:"center", alignItems:"center"}}>
                <button className="download-file" onClick={downloadImage}>
                  Download
                </button>
                {downlodLoading && <div className="loader"></div>}
                </div>
              )}
              {hideSidebar && (
                <button className="download-file" onClick={revertAllChanges}>
                  Revert All Changes
                </button>
              )}
            </>
          </Box>
        </Box>
      )}
      <ResponsiveDialog
        openDialog={openDialog}
        errorCode={errorCode}
        closeImage={closeImage}
        setOpenDialog={setOpenDialog}
        confirmChanges={confirmChanges}
      />
    </Box>
  );
};

export default BasicToolProcess;
