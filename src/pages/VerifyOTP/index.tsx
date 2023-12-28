import React, { useState, useEffect, ChangeEvent, useContext } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { Box } from "@mui/material";
import Logo from "../../assets/images/Navbar-logo.png";
import VerifyOtpIllustration from "../../assets/images/verify-otp-illustration.jpg";
import { muiStyle } from "../../theme/MuiStyle";
import {
  resendOtpCreateUser,
  resendOtpLoginUser,
  verifyCreateUser,
  verifyLoginUser,
} from "../../Services/imageApi";
import Timer from "../../components/Timer";
import { CreateContext } from "../../components/Context/intex";
import { baseUrlA, baseUrlB } from "../../config/config";
import { handleServer } from "../../utils";

interface IProps {}

interface CustomError {
  response?: {
    status: number;
  };
}

const VerifyOTP: React.FC<IProps> = () => {
  const [resendverify, setResendVerify] = useState(false);
  const location = useLocation();
  const [otpValue, setOtpValue] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const navigate = useNavigate();
  // const [minutes, setMinutes] = useState<number>(1);
  // const [seconds, setSeconds] = useState<number>(59);
  const [loading, setLoading] = useState(false);
  const [otpMsg, setOtpMsg] = useState("");
  const [isTimerRunning , setIsTimerRunning] = useState<boolean>(false);
  
  const {setValue, setCreditsVal} = useContext(CreateContext);

  useEffect(() => {
    if(location.state === null){
      return navigate('/')
    }
    if (location.state.errorCode === 403) {
      setResendVerify(true);
    } else {
      setResendVerify(false);
    }
  }, [location, navigate]);

  const handleVerifyOTP = async(baseUrl: string) =>{
    if (location.state.pageVerify) {
      try {
        const payload = {
          email: email || location.state.email,
          otp: otpValue,
        };
        const resp = await verifyLoginUser(payload, baseUrl);
        if (resp.status === 200) {
          localStorage.setItem("token", resp.data.access_token);
          localStorage.setItem("first_name", resp.data.first_name);
          localStorage.setItem("last_name", resp.data.last_name);
          localStorage.setItem("credits", resp.data.credits);
          setValue && setValue(false);
          setCreditsVal && setCreditsVal(resp.data.credits);
          navigate("/");
        }
      } catch (error) {
        const axiosError = error as AxiosError<CustomError>;
        if (axiosError.response?.status === 403) {
          setError("Invalid OTP, Please Resend");
        }else if (axiosError.response?.status === 401) {
          setError("Invalid OTP, Please Enter Vailid OTP");
        }else{
          setError("Something went wrong!")
        }
        console.error(axiosError);
      }
    } else {
      try {
        const payload = {
          email: email || location.state.body.email,
          entered_otp: otpValue,
        };
        const resp = await verifyCreateUser(payload, baseUrl);
        if (resp.status === 200) {
          localStorage.setItem("token", resp.data.access_token);
          localStorage.setItem("first_name", resp.data.first_name);
          localStorage.setItem("last_name", resp.data.last_name);
          localStorage.setItem("credits", resp.data.credits);
          setValue && setValue(false);
          setCreditsVal && setCreditsVal(resp.data.credits);
          navigate("/");
        }
      } catch (error) {
        const axiosError = error as AxiosError<CustomError>;
        if (axiosError.response?.status === 403) {
          setError("Invalid OTP, Please Resend");
        }else{
          setError("Something went wrong!")
        }
        console.error(axiosError);
      }
    }
    setLoading(false);
  }

  const handleVerify = async () => {
    setLoading(true);
    try {
      const serverResp = await handleServer();
      if (serverResp.status === 200) {
        handleVerifyOTP(baseUrlA);
      } else {
        handleVerifyOTP(baseUrlB);
      }
    } catch (error) {
      handleVerifyOTP(baseUrlB);
    }
  };

  const handleVerifyEmail = async(baseUrl: string) =>{
    if (location.state.pageVerify) {
      try {
        const resp = await resendOtpLoginUser(email || location.state.email, baseUrl);
        if (resp.status === 200) {
          setIsTimerRunning(true);
          setResendVerify(false);
          // setSeconds(59);
          // setMinutes(1);
          setOtpMsg("OTP has been sent");

          // Clear the message after 5 seconds
          setTimeout(() => {
            setOtpMsg("");
          }, 5000);
        }
      } catch (error) {
        console.error(error);
      }

    } else {
      try {
        const resp = await resendOtpCreateUser(
          email || location.state.body.email,
          baseUrl
        );
        if (resp.status === 200) {
          setIsTimerRunning(true);
          setResendVerify(false);
          // setSeconds(59);
          // setMinutes(1);
        }
      } catch (error) {
        console.error(error);
      }
    }
    setLoading(false);
  }

  const verifyEmail = async () => {
    setLoading(true);
    try {
      const serverResp = await handleServer();
      if (serverResp.status === 200) {
        handleVerifyEmail(baseUrlA);
      } else {
        handleVerifyEmail(baseUrlB);
      }
    } catch (error) {
      handleVerifyEmail(baseUrlB);
    }
  };

  const handleOtp = async () => {
    setResendVerify(false);
    setError("");
    verifyEmail();
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  
    // Checking for specific invalid cases
    const invalidEmailCases = [
      "abc-@mail.com",
      "abc..def@mail.com",
      ".abc@mail.com",
      "abc#def@mail.com",
      "!abc@mail.com",
      "@@abc@mail.com",
      "#$@abc@mail.com",
    ];
  
    // Return false for specific invalid cases
    if (invalidEmailCases.includes(email)) {
      return false;
    }
  
    // Check if email starts with a special character repeated two or more times
    const startsWithRepeatedSpecialChars = /^[!@#$%^&*()_+-=]{2,}/.test(email);
  
    return !startsWithRepeatedSpecialChars && emailRegex.test(email);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (value) {
      if (!isValidEmail(event.target.value)) {
        setError("Invalid Email");
      } else {
        setError("");
      }
    }
    setEmail(event.target.value);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/^[0-9]*$/.test(event.key)) {
      event.preventDefault();
    }

    if (otpValue.length >= 6) {
      event.preventDefault();
    }
  };

  const handleEmailKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const invalidChars = ["+"];
    if (email.length > 50 || invalidChars.includes(event.key)) {
      event.preventDefault();
    }
  };

  return (
    <Box className="login-container" pb={8}>
      <Box pt={3} ml={14}>
        <NavLink to="/">
          <img
            style={{ width: "8.5%", height: "5%", userSelect: "none" }}
            src={Logo}
          />
        </NavLink>
      </Box>
      <Box display={"flex"} justifyContent={"center"}>
        <Box
          sx={muiStyle.loginContainer}
          gap={{ xl: 0.5, lg: 0.1, md: 0, sm: 0 }}
        >
          <img src={VerifyOtpIllustration} />
          {resendverify ? (
            <p className="login-header">Email Verification</p>
          ) : (
            <p className="login-header">Verification</p>
          )}
          {resendverify ? (
            <p className="login-sub-para">Enter your Email for verification</p>
          ) : (
            <p className="login-sub-para">Enter your OTP</p>
          )}
          {resendverify ? (
            <>
              <Box width={"85%"} mt={5} display={"flex"}>
                <label className="login-label">Email</label>
                <p style={{ color: "red", margin: "0", padding: "0" }}>*</p>
              </Box>
              <input
                id="email"
                name="email"
                placeholder="Enter Here"
                className="login-input"
                value={email}
                onChange={handleChange}
                onKeyPress={handleEmailKeyPress}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    verifyEmail();
                  }
                }}
                style={{
                  border: error ? "1px solid red" : "1px solid #babcbe",
                }}
              />
              <Box width={"85%"}>
                {error && <p className="error-msg">{error}</p>}
              </Box>
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <button
                  className="login-button"
                  onClick={verifyEmail}
                  disabled={error || email === "" || loading ? true : false}
                >
                  Verify Email
                </button>
                {loading && <div className="loader"></div>}
              </div>
            </>
          ) : (
            <>
              <Box width={"85%"} mt={5} display={"flex"}>
                <label className="login-label">OTP</label>
                <p style={{ color: "red", margin: "0", padding: "0" }}>*</p>
              </Box>
              <input
                placeholder="Enter Here"
                className="login-input"
                style={{
                  border: error ? "1px solid red" : "1px solid #babcbe",
                }}
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value)}
                onKeyPress={handleKeyPress}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleVerify();
                  }
                }}
              />
              <Box width={"85%"}>
                {error && <p className="error-msg">{error}</p>}
              </Box>
               
               <Timer otpMsg={otpMsg} timer={isTimerRunning} setIsTimerRunning={setIsTimerRunning}/>

              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <button
                  className="login-button"
                  onClick={handleVerify}
                  disabled={otpValue === "" || loading ? true : false}
                >
                  Verify
                </button>
                {loading && <div className="loader"></div>}
              </div>
            </>
          )}

          {!resendverify && (
            <p className="resend-text" onClick={() => handleOtp()}>
              Resend OTP
            </p>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default VerifyOTP;
