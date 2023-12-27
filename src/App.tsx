import React, { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { theme } from "./theme";
import Navbar from "./components/navbar/Navbar";
import Loading from "./components/Loading";
import Captioning from "./pages/imageCaptioning";
import CaptioningDetails from "./pages/imageCaptioning/CaptioningDetails";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import VerifyOTP from "./pages/VerifyOTP";
import "./App.css";
// import { MyContextValue } from "./interfaces/Interfaces";
import ContextProvider from "./components/Context/intex";

const BlackWhite = React.lazy(() => import("./pages/blackAndWhite"));
const Resize = React.lazy(() => import("./pages/resizeImage"));
const EnhancementImage = React.lazy(() => import("./pages/imageEnhancement"));
const Background = React.lazy(() => import("./pages/backgroundRemover"));
const Home = React.lazy(() => import("./pages/home/Home"));
const BasicTools = React.lazy(() => import("./pages/BosicTools"));
const BasicToolDetails = React.lazy(
  () => import("./pages/BosicTools/BasicToolDetails")
);
const BackgroundRemoverDetails = React.lazy(
  () => import("./pages/backgroundRemover/BackgroundRemoverDetails")
);
const ImageEnhancementDetails = React.lazy(
  () => import("./pages/imageEnhancement/ImageEnhancementDetails")
);
const BlackWhiteImageDetails = React.lazy(
  () => import("./pages/blackAndWhite/BlackWhiteImageDetails")
);
const ResizeImage = React.lazy(() => import("./pages/resizeImage/ResizeImage"));
const ContactUs = React.lazy(() => import("./pages/ContactUs"));
const PrivacyAndPolicy = React.lazy(
  () => import("./components/PrivacyAndPolicy")
);
const TermsAndConditions = React.lazy(
  () => import("./components/TermsAndCondition")
);

// export const CreateContext = createContext<MyContextValue | undefined>(
//   undefined
// );

function App() {
  // const [value, setValue] = useState<boolean>(false);
  // const [openDropDown, setOpenDropDown] = useState<boolean>(false);
  // const [creditsVal, setCreditsVal] = useState<string | null>(
  //   localStorage.getItem("credits")
  // );

  // const contextValue: MyContextValue = {
  //   value,
  //   setValue,
  //   openDropDown,
  //   setOpenDropDown,
  //   creditsVal,
  //   setCreditsVal,
  // };

  return (
    <ThemeProvider theme={theme}>
      <ContextProvider>
        <BrowserRouter>
          <>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/sign-up" element={<SignUp />} />
              <Route path="/verify-otp" element={<VerifyOTP />} />
              <Route
                path="/privacy-and-policy"
                element={
                  <Suspense fallback={<Loading />}>
                    <PrivacyAndPolicy />
                  </Suspense>
                }
              />
              <Route
                path="/terms-and-conditions"
                element={
                  <Suspense fallback={<Loading />}>
                    <TermsAndConditions />
                  </Suspense>
                }
              />
              <Route path="/" element={<Navbar />}>
                <Route
                  path="/"
                  element={
                    <Suspense fallback={<Loading />}>
                      <Home />
                    </Suspense>
                  }
                />
                <Route
                  path="/"
                  element={
                    <Suspense fallback={<Loading />}>
                      <Home />
                    </Suspense>
                  }
                />
                <Route
                  path="/contact-us"
                  element={
                    <Suspense fallback={<Loading />}>
                      <ContactUs />
                    </Suspense>
                  }
                />

                <Route
                  path="/resize-image"
                  element={
                    <Suspense fallback={<Loading />}>
                      <Resize />
                    </Suspense>
                  }
                />
                <Route
                  path="/resize-image/resize-image-details"
                  element={
                    <Suspense fallback={<Loading />}>
                      <ResizeImage />
                    </Suspense>
                  }
                />
                <Route
                  path="/b/w-color"
                  element={
                    <Suspense fallback={<Loading />}>
                      <BlackWhite />
                    </Suspense>
                  }
                />
                <Route
                  path="/b/w-color/b/w-image-details"
                  element={
                    <Suspense fallback={<Loading />}>
                      <BlackWhiteImageDetails />
                    </Suspense>
                  }
                />
                <Route
                  path="/image-enhancement"
                  element={
                    <Suspense fallback={<Loading />}>
                      <EnhancementImage />
                    </Suspense>
                  }
                />
                <Route
                  path="/image-enhancement/enhancement-details"
                  element={
                    <Suspense fallback={<Loading />}>
                      <ImageEnhancementDetails />
                    </Suspense>
                  }
                />
                <Route
                  path="/background-remover"
                  element={
                    <Suspense fallback={<Loading />}>
                      <Background />
                    </Suspense>
                  }
                />
                <Route
                  path="/basictools"
                  element={
                    <Suspense fallback={<Loading />}>
                      <BasicTools />
                    </Suspense>
                  }
                />
                <Route
                  path="/basictools/basic-tool-details"
                  element={
                    <Suspense fallback={<Loading />}>
                      <BasicToolDetails />
                    </Suspense>
                  }
                />
                <Route
                  path="/background-remover/background-remover-details"
                  element={
                    <Suspense fallback={<Loading />}>
                      <BackgroundRemoverDetails />{" "}
                    </Suspense>
                  }
                />
                <Route path="/image-captioning" element={<Captioning />} />
                <Route
                  path="/image-captioning/captioning-details"
                  element={<CaptioningDetails />}
                />
              </Route>
            </Routes>
          </>
        </BrowserRouter>
      </ContextProvider>
    </ThemeProvider>
  );
}

export default App;
