import React, { ChangeEvent, DragEvent, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import heic2any from "heic2any";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import WbIncandescentIcon from "@mui/icons-material/WbIncandescent";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import ImageIcon from "../../svg/ImageIcon";
import { ConvertedImages } from "../../interfaces/Interfaces";
import ResponsiveDialog from "../ErrorDialog";
import { CreateContext } from "../Context/intex";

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
  setFileName: (filename: string) => void;
  updatedFileName: string;
  setSelectedSize: (selectSize: string) => void;
  setActiveItemIndex: (activeItemIndex: number) => void;
  setActiveLinkedInIndex: (activeLinkedInIndex: number) => void;
  setActiveFacebookIndex: (activeFacebookIndex: number) => void;
  setActiveInstagramIndex: (activeInstagramIndex: number) => void;
  setHideSidebar: (hideSidebar: boolean) => void;
  hideSidebar: boolean;
  setImageFormat?: (imageFormate: string) => void;
}

const ResizeImgEdit: React.FC<IProp> = ({
  setImage,
  image,
  heading,
  paragraph,
  onHover,
  imageFormat,
  setUpdateImage,
  convertedImages,
  setConvertedImages,
  setFileName,
  updatedFileName,
  setSelectedSize,
  setActiveItemIndex,
  setActiveLinkedInIndex,
  setActiveFacebookIndex,
  setActiveInstagramIndex,
  setHideSidebar,
  hideSidebar,
  setImageFormat,
}) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [errorCode, setErrorCode] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState(false);

  const navigate = useNavigate();
  const {setValue} = useContext(CreateContext);

  const uploadImage = (file: File) =>{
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

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    const file = (e.dataTransfer.files[0] as File) || null;
    if (file) {
      if (file.size / 1024 / 1024 > 15) {
        setOpenDialog(true);
        setErrorCode(102);
      } else if (file.size / 1024 / 1024 >= 10) {
        setErrorMsg(true);
        uploadImage(file);
        setTimeout(() => {
          setErrorMsg(false);
        }, 8000);
      } else {
        uploadImage(file);
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = (e.target.files && e.target.files[0]) || null;
    if (file) {
      if (file.size / 1024 / 1024 > 15) {
        setOpenDialog(true);
        setErrorCode(102);
      } else if (file.size / 1024 / 1024 >= 10) {
        setErrorMsg(true);
        uploadImage(file);
        setTimeout(() => {
          setErrorMsg(false);
        }, 8000);
      } else {
        uploadImage(file);
      }
    }
  };

  const handleImageUpload = (file: File) => {
    setFileName(file.name.split(".")[0]);
    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const downloadImage = () => {
    const convertedUrl =
      imageFormat === "png"
        ? convertedImages.png?.toString()
        : imageFormat === "jpg"
        ? convertedImages.jpg?.toString()
        : convertedImages.gif?.toString();
    if (convertedUrl) {
      const a = document.createElement("a");
      a.href = convertedUrl;
      a.download = `${updatedFileName}.${imageFormat}`;
      a.click();
    }
  };

  const confirmChanges = () => {
    setHideSidebar(false);
    setConvertedImages({
      png: "",
      jpg: "",
      gif: "",
      jpeg: ""
    });
    setSelectedSize("Instagram");
    setActiveItemIndex && setActiveItemIndex(-1);
    setActiveFacebookIndex && setActiveFacebookIndex(-1);
    setActiveInstagramIndex && setActiveInstagramIndex(-1);
    setActiveLinkedInIndex && setActiveLinkedInIndex(-1);
    setValue && setValue(true);
    setImageFormat && setImageFormat("png");
  };

  const revertAllChanges = () => {
    setErrorCode(101);
    setOpenDialog(true);
  };

  const closeImage = () => {
    setConvertedImages({
      png: "",
      jpg: "",
      gif: "",
      jpeg: ""
    });
    setImage("");
    setSelectedSize("Instagram");
    setActiveItemIndex && setActiveItemIndex(-1);
    setActiveFacebookIndex && setActiveFacebookIndex(-1);
    setActiveInstagramIndex && setActiveInstagramIndex(-1);
    setActiveLinkedInIndex && setActiveLinkedInIndex(-1);
    setHideSidebar(false);
    setValue && setValue(false);
    setImageFormat && setImageFormat("png");
  };

  return (
    <Box width={"100%"} pt={5} className="image-process">
      <Box
        p={2}
        display={"flex"}
        flexDirection={{ xs: "column", sm: "row" }}
        gap={{xs: 2, sm: 4, md: 4, lg:7}} 
        ml={{xs: 3, sm: 5, md: 5, lg: 10}}
      >
        <span
          className="arrow"
          onClick={() => {
            navigate(-1);
            setValue && setValue(false);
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
            <Box width={{ xs: "90%", sm: "50%" }}>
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
                {errorMsg ? <div
                    style={{
                      display: "flex",
                      gap:"10px",
                      alignItems:"center",
                      justifyContent:"center",
                      borderRadius:"10px",
                      cursor: "pointer",
                      width: "70%",
                      backgroundColor: "rgb(246, 204, 204)",
                    }}
                  >
                    <WbIncandescentIcon />
                    <p>
                      For swift processing, please upload images of up to 10 MB
                      in size
                    </p>
                  </div> : ""}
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
                        convertedImages.gif !== "" ||
                        convertedImages.jpg !== "" ||
                        convertedImages.png !== ""
                          ? imageFormat === "png"
                            ? convertedImages.png?.toString()
                            : imageFormat === "jpg"
                            ? convertedImages.jpg?.toString()
                            : convertedImages.png?.toString()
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
          <Box display={"flex"} justifyContent={"center"} gap={5} width={"30%"}>
            {hideSidebar && (
              <>
                {convertedImages.png !== "" && (
                  <button
                    className="download-file"
                    onClick={downloadImage}
                    disabled={convertedImages.png === ""}
                  >
                    Download
                  </button>
                )}
                {hideSidebar && (
                  <button
                    className="download-file"
                    onClick={revertAllChanges}
                    disabled={convertedImages.png === ""}
                  >
                    Revert All Changes
                  </button>
                )}
              </>
            )}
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

export default ResizeImgEdit;
