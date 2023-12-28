import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import ErrorImg from "../../assets/images/error-img.jpg";
import { logoutUser } from "../../Services/imageApi";
import { CreateContext } from "../Context/intex";
import { handleServer } from "../../utils";
import { baseUrlA, baseUrlB } from "../../config/config";

interface IProps {
  openDialog: boolean;
  errorCode: number;
  closeImage: () => void;
  setOpenDialog: (openDialog: boolean) => void;
  confirmChanges?: () => void;
}

const ResponsiveDialog: React.FC<IProps> = ({
  openDialog,
  errorCode,
  closeImage,
  setOpenDialog,
  confirmChanges,
}) => {
  const navigate = useNavigate();
  const {setValue} = useContext(CreateContext);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  // const setValue = contextValue ? contextValue.setValue : () => {};

  const logout = async(baseUrl: string) =>{
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const resp = await logoutUser(token, baseUrl);
        if (resp.status === 200) {
          localStorage.clear();
          navigate("/login");
          setValue && setValue(false);
        }
      } catch (error) {
        console.error(error);
        localStorage.clear();
        navigate("/login");
        setValue && setValue(false);
      }
      localStorage.clear();
      navigate("/login");
      setValue && setValue(false);
    } else {
      navigate("/login");
      setValue && setValue(false);
    }
  }

  const handleAgainLogin = async () => {
    try {
      const serverResp = await handleServer();
      if (serverResp.status === 200) {
        logout(baseUrlA);
      } else {
        logout(baseUrlB);
      }
    } catch (error) {
      logout(baseUrlB);
    }
  };

  return (
    <>
      <div className="section full-height">
        <input
          className="modal-btn"
          type="checkbox"
          id="modal-btn"
          name="modal-btn"
          checked={openDialog}
          readOnly
        />
        <div className="modal">
          <div
            className="modal-wrap"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {(errorCode === 401 || errorCode === 599) && (
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <span
                  style={{ marginBottom: "10px", cursor: "pointer" }}
                  onClick={() => setOpenDialog(false)}
                >
                  <HighlightOffIcon fontSize="large" />
                </span>
              </div>
            )}
            {errorCode === 415 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Oops! Sorry</h1>
                <p className="error-msg-tex">
                  Looks like we've got a file that's feeling a bit camera-shy,
                  it's not in the mood for the spotlight. But fret not, even the
                  quirkiest files need some love! If you're curious, check out
                  our approved file types: '.jpg', '.jpeg', '.png', '.heic', and
                  '.webp' – the coolest ones around!
                </p>
              </>
            ) : errorCode === 416 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Oops! Sorry</h1>
                <p className="error-msg-tex">
                  This File Not Supported For Windows.
                </p>
              </>
            ) : errorCode === 417 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Oops! Sorry</h1>
                <p className="error-msg-tex">
                  This File Not Supported For Linux.
                </p>
              </>
            ) : errorCode === 409 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Oops! Sorry</h1>
                <p className="error-msg-tex">
                  It looks like we've got a file that's more scrambled than a
                  Rubik's Cube on a rollercoaster, but we're on the case! Stay
                  tuned for a solution.
                </p>
              </>
            ) : errorCode === 422 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Oops! Sorry</h1>
                <p className="error-msg-tex">Could not validate credentials</p>
              </>
            ) : errorCode === 401 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Oops! Sorry</h1>
                <p className="error-msg-tex">
                  Session has Expired, Please Sign In again.
                </p>
              </>
            ) : errorCode === 402 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Oops! Sorry</h1>
                <p className="error-msg-tex">Credits have been expired</p>
              </>
            ) : errorCode === 400 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Well!</h1>
                <p className="error-msg-tex">
                  it seems we've stumbled into a hiccup in the digital cosmos,
                  and it's throwing us a general error 400 - a code even
                  computers use when they need a little nap!
                </p>
              </>
            ) : errorCode === 404 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Uh-oh!</h1>
                <p className="error-msg-tex">
                  It seems our file is playing hide and seek, but it's a bit too
                  good at hiding
                </p>
              </>
            ) : errorCode === 101 ? (
              <>
                <p className="error-msg-tex">
                  Are you sure? Do you want to revert all changes?
                </p>
              </>
            ) : errorCode === 102 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Oops! Sorry</h1>
                <p className="error-msg-tex">
                  We currently don't accept images larger than 15MB
                </p>
              </>
            ) : errorCode === 500 || errorCode === 502 || errorCode === 0 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Uh-oh!</h1>
                <p className="error-msg-tex">
                  we seem to have hit a server hiccup! 🛠️ It's like the digital
                  equivalent of a plot twist in a sitcom.
                </p>
              </>
            ) : errorCode === 599 ? (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Uh-oh!</h1>
                <p className="error-msg-tex">
                  You have not logged in, please login if you have an account.
                </p>
              </>
            ) : (
              <>
                <img
                  style={{ maxHeight: "70%", maxWidth: "70%" }}
                  src={ErrorImg}
                  alt=""
                />
                <h1 className="img-upload-heading">Uh-oh!</h1>
                <p className="error-msg-tex">
                  we seem to have hit a server hiccup! 🛠️ It's like the digital
                  equivalent of a plot twist in a sitcom.
                </p>
              </>
            )}

            {errorCode === 401 ? (
              <>
                <button onClick={handleAgainLogin} className="try-again">
                  Sign In
                </button>
              </>
            ) : errorCode === 101 ? (
              <div style={{ display: "flex", gap: "10px" }}>
                <span
                  style={{ cursor: "pointer" }}
                  className="after-container"
                  onClick={confirmChanges}
                >
                  <p className="before-after-text">Yes</p>
                </span>
                <span
                  style={{ cursor: "pointer" }}
                  className="before-container"
                  onClick={() => setOpenDialog(false)}
                >
                  <p className="before-after-text">No</p>
                </span>
              </div>
            ) : errorCode === 599 ? (
              <>
                <button onClick={handleAgainLogin} className="try-again">
                  Sign In
                </button>
                <p className="error-msg-tex">OR</p>
                <p style={{ fontSize: "1.1rem", margin: "0", padding: "0" }}>
                  Don't have an account?{" "}
                  <NavLink to="/sign-up" className="signup-text">
                    Sign up
                  </NavLink>
                </p>
              </>
            ) : (
              <button
                onClick={() => {
                  closeImage();
                  setOpenDialog(false);
                }}
                className="try-again"
              >
                TRY AGAIN
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ResponsiveDialog;
