import React, { useState, ChangeEvent, DragEvent, useContext } from "react";
import { useNavigate } from "react-router-dom";
import heic2any from "heic2any";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import WbIncandescentIcon from "@mui/icons-material/WbIncandescent";
import ImageIcon from "../../svg/ImageIcon";
import CustomHandle from "../CompareImage";
import LoadingLogo from "../../assets/images/Logo_v2.gif";
import ResponsiveDialog from "../ErrorDialog";
import { baseUrlA, baseUrlB } from "../../config/config";
import { background, colouring, enhancer } from "../../utils/api.routes";
import { CreateContext } from "../Context/intex";
import { handleServer } from "../../utils";

interface IProp {
  setImage: (image: string | ArrayBuffer | null) => void;
  image: string | ArrayBuffer | null;
  heading: string;
  paragraph: string;
  onHover?: boolean;
  imageFormat: string;
  setUpdateImage: (updatedImg: File | undefined) => void;
  formatedImg: string | ArrayBuffer | null;
  setFormatedImg: (formatedImg: string | ArrayBuffer | null) => void;
  setConvertedImages: (convertedImages: string | ArrayBuffer | null) => void;
  convertedImages: string | ArrayBuffer | null;
  backgroundRemover?: boolean;
  enhancement?: boolean;
  blackWhiteImg?: boolean;
  setIconIndex?: (iconIndex: number | null) => void;
  setshadowBoxIndex?: (iconIndex: number | null) => void;
  setBackgroundBoxIndex?: (iconIndex: number | null) => void;
  setCredits?: (iconIndex: number | undefined) => void;
  setHideSidebar?: (hideSidebar: boolean) => void;
  hideSidebar?: boolean;
  setEnableIcons?: (enableIcons: boolean) => void;
  setImageFormat?: (imageFormate: string) => void;
  setFileName?: (fileName: string) => void;
  fileName?: string;
  setUpdatedFileName?: (updatedFileName: string) => void;
  updatedFileName?: string;
}

const ImageProcess: React.FC<IProp> = ({
  setImage,
  image,
  heading,
  paragraph,
  onHover,
  imageFormat,
  setUpdateImage,
  formatedImg,
  setFormatedImg,
  setConvertedImages,
  convertedImages,
  enhancement,
  blackWhiteImg,
  setIconIndex,
  setshadowBoxIndex,
  setBackgroundBoxIndex,
  setCredits,
  setHideSidebar,
  hideSidebar,
  setEnableIcons,
  setImageFormat,
  setFileName,
  fileName,
  setUpdatedFileName,
  updatedFileName,
}) => {
  const navigate = useNavigate();
  const {setValue, setCreditsVal} = useContext(CreateContext);
  const [loading, setLoading] = useState(false);
  const [uploadedImg, setUploadedImg] = useState<File | undefined>();
  const [openDialog, setOpenDialog] = useState(false);
  const [errorCode, setErrorCode] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState(false);

  const fetchProcessImage = async(baseUrl: string) =>{
    if(uploadedImg){
    const auth: any = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("imageFile", uploadedImg);
    fetch(
      blackWhiteImg
        ? baseUrl + colouring
        : enhancement
        ? baseUrl + enhancer
        : baseUrl + background,
      {
        method: "POST",
        body: formData,
        headers: {
          authorization: auth || null,
        },
      }
    )
      .then((response) => {
        
        if (response.status !== 0) {
          setErrorCode(response.status);
        }else{
          setOpenDialog(true);
          setErrorCode(500)
        }
        const contentType = response.headers.get("content-type");
        const authHeader = response.headers.get("x-auth");
        const creditsValus = response.headers.get("credits");

        if (creditsValus) {
          setCredits && setCredits(parseInt(creditsValus));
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
          setOpenDialog(true);
          setErrorCode(500)
          throw new Error("Unsupported content type: " + contentType);
        }
      })
      .then((data) => {
        setLoading(true);
        if (data instanceof Blob) {
          // Handle the image
          // const imageUrl = URL.createObjectURL(data);

          
          setUpdateImage(data as File);

          const reader = new FileReader();
          reader.readAsDataURL(data);
          reader.onload = () => {
            const base64 = reader.result;
            setConvertedImages(base64);
            setFormatedImg(base64);
          };
          if (blackWhiteImg) {
            setUpdatedFileName && setUpdatedFileName(`coloured_${fileName}`);
          } else {
            setUpdatedFileName && setUpdatedFileName(`processed_${fileName}`);
          }
        } else {
          // Handle the JSON response
          setOpenDialog(true);
          if (data.code) {
            setErrorCode(data.code);
          } 
          // You can update your React state or component with the JSON data
        }
      })
      .catch((error) => {
        setOpenDialog(true);
        setErrorCode(500);
        console.error("Error fetching data:", error);
      })
      .finally(() => {
        setLoading(false); // Set loading to false after the API request is completed
      });
    }
  }

  const removeBackground = async () => {
    if (uploadedImg) {
      
      setLoading(true); // Set loading to true before the API request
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
      
      
    }
  };

  const uploadImage = (file: File) => {
    const heicType = file.name.split(".")[1];
    if (
      (file.type && file.type.startsWith("image/png")) ||
      (file.type && file.type.startsWith("image/jpg")) ||
      (file.type && file.type.startsWith("image/jpeg")) ||
      (file.type && file.type.startsWith("image/webp"))
    ) {
      handleImageUpload(file);
      setUpdateImage(file);
      setUploadedImg(file);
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
              const convertedFile = new File([blob], `${file.name}_${index}`, {
                type: "image/jpeg",
              });
              handleImageUpload(convertedFile);
              // Handle other operations with individual blobs
              if (index === 0) {
                // Example: setting only the first blob as the update image
                setUpdateImage(convertedFile);
                setUploadedImg(convertedFile);
              }
            });
          } else {
            // Handle single Blob
            const convertedFile = new File([convertedBlob], file.name, {
              type: "image/jpeg",
            });
            handleImageUpload(convertedFile);
            setUpdateImage(convertedFile);
            setUploadedImg(convertedFile);
          }
        })
        .catch((error) => {
          if (error.code === 1) {
            handleImageUpload(file);
            setUpdateImage(file);
            setUploadedImg(file);
          }

          console.error("Error converting HEIC to JPEG:", error);
          // Handle conversion errors
        });
    } else {
      setOpenDialog(true);
      setErrorCode(415);
      // You can add an error message or perform any other necessary action here
    }
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    const file = (e.dataTransfer.files[0] as File) || null;
    setUploadedImg(undefined); // Reset uploadedImg variable
    setUpdateImage(undefined); // Reset updateImage variable
    setFormatedImg(null); // Reset formatedImg variable
    if (file) {
      if (file.size / 1024 / 1024 >= 15) {
        setOpenDialog(true);
        setErrorCode(102);
      } else if (file.size / 1024 / 1024 >= 11) {
        setErrorMsg(true);
        uploadImage(file);
      } else {
        uploadImage(file);
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = (e.target.files && e.target.files[0]) || null;
    setUploadedImg(undefined); // Reset uploadedImg variable
    setUpdateImage(undefined); // Reset updateImage variable
    setFormatedImg(null); // Reset formatedImg variable

    if (file) {
      if (file.size / 1024 / 1024 > 15) {
        setOpenDialog(true);
        setErrorCode(102);
      } else if (file.size / 1024 / 1024 >= 11) {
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
    setFileName && setFileName(file.name.split(".")[0]);
    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const downloadImage = () => {
    const imgUrl = convertedImages?.toString() ? convertedImages.toString() : formatedImg?.toString();
    if (imgUrl) {
      const anchor = document.createElement("a");
      anchor.href = imgUrl;
      anchor.download = `${updatedFileName}.${imageFormat}`;
      anchor.click();
    }
  };

  const closeImage = () => {
    setFormatedImg("");
    setConvertedImages("");
    setImage("");
    setIconIndex && setIconIndex(null);
    setshadowBoxIndex && setshadowBoxIndex(null);
    setBackgroundBoxIndex && setBackgroundBoxIndex(null);
    setHideSidebar && setHideSidebar(false);
    setEnableIcons && setEnableIcons(false);
    setValue && setValue(false);
    setImageFormat && setImageFormat("png");
  };

  const revertAllChanges = () => {
    setErrorCode(101);
    setOpenDialog(true);
  };

  const confirmChanges = () => {
    setHideSidebar && setHideSidebar(false);
    setIconIndex && setIconIndex(null);
    setImageFormat && setImageFormat("png");
    setValue && setValue(true);

    if (background) {
      setEnableIcons && setEnableIcons(false);
      setshadowBoxIndex && setshadowBoxIndex(null);
      setBackgroundBoxIndex && setBackgroundBoxIndex(null);
      setConvertedImages(formatedImg);
    }
  };

  return (
    <Box width={"100%"} pt={5} className="image-process">
      <Box display={"flex"} gap={{xs: 2, sm: 4, md: 4, lg:7}} ml={{xs: 3, sm: 5, md: 5, lg: 10}}>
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

      {!formatedImg ? (
        <>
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
                      onChange={(e) => handleFileChange(e)}
                    />
                    <label htmlFor="choose">
                      <span className="choose-file">Choose file</span>
                    </label>
                  </div>
                </Box>
              </Box>
            </Box>
          ) : (
            <>
              <Box
                display={"flex"}
                flexDirection={"column"}
                justifyContent={"center"}
                alignItems={"center"}
                mt={4}
                sx={{ userSelect: "none" }}
              >
                {loading ? (
                  <Box
                    width={"100%"}
                    height={"50vh"}
                    display={"flex"}
                    flexDirection={"column"}
                    alignItems={"center"}
                    justifyContent={"center"}
                  >
                    <img
                      style={{ maxHeight: "20%", maxWidth: "20%" }}
                      src={LoadingLogo}
                    />
                  </Box>
                ) : (
                  <>
                    <Box
                      display={"flex"}
                      flexDirection={"column"}
                      justifyContent={"center"}
                      alignItems={"center"}
                      sx={{ userSelect: "none" }}
                    >
                      {image && (
                        <Box
                          width={"100%"}
                          maxHeight={"20%"}
                          position={"relative"}
                          display={"flex"}
                          flexDirection={"column"}
                          alignItems={"center"}
                        >
                          {!onHover && (
                            <>
                              {errorMsg ? (
                                <div
                                  style={{
                                    display: "flex",
                                    gap: "10px",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: "10px",
                                    cursor: "pointer",
                                    width: "80%",
                                    backgroundColor: "rgb(246, 204, 204)",
                                  }}
                                >
                                  <WbIncandescentIcon />
                                  <p>
                                    For swift processing, please upload images
                                    of up to 10 MB in size
                                  </p>
                                </div>
                              ) : (
                                ""
                              )}
                              <Box
                                sx={{
                                  cursor: "pointer",
                                  width: "100%",
                                  textAlign: "end",
                                }}
                                onClick={closeImage}
                              >
                                <HighlightOffIcon fontSize="large" />
                              </Box>
                              <Box
                                sx={{ border: "2px dashed #a8a8a8" }}
                                width={{
                                  xl:
                                    window.innerWidth > 2200 &&
                                    window.innerWidth < 2600
                                      ? "900px"
                                      : window.innerWidth >= 2600
                                      ? "1100px"
                                      : "700px",
                                  lg: "500px",
                                  md: "500px",
                                  sm: "500px",
                                  xs: "200px",
                                }}
                                height={{
                                  xs: "20vh",
                                  sm: "50vh",
                                  md: "35vh",
                                  lg: "40vh",
                                  xl: "50vh",
                                }}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                              >
                                <img
                                  src={image.toString()}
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
                        width={"100%"}
                        textAlign={"center"}
                        maxHeight={"200px"}
                        mt={5}
                      >
                        {!onHover && (
                          <button
                            className="continue-btn"
                            onClick={removeBackground}
                          >
                            Continue
                          </button>
                        )}
                      </Box>
                    </Box>
                  </>
                )}
              </Box>
            </>
          )}
        </>
      ) : (
        <Box
          display={"flex"}
          flexDirection={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          mt={4}
          sx={{ userSelect: "none" }}
        >
          {formatedImg && (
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
                    onClick={() => {
                      closeImage();
                    }}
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
                    <div className="slider-Wrapper">
                      <CustomHandle
                        style={undefined}
                        imageSourceOne={image?.toString()}
                        imageSourceTwo={
                          convertedImages?.toString()
                        ? convertedImages.toString()
                        : formatedImg.toString()
                        }
                        grayScale={0}
                      />
                    </div>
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
              {!onHover && (
                <button className="download-file" onClick={downloadImage}>
                  Download
                </button>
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

export default ImageProcess;
