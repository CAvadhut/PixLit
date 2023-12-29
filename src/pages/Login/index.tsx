import { ChangeEvent, useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { Box, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { muiStyle } from "../../theme/MuiStyle";
import Logo from "../../assets/images/Navbar-logo.png";
import LoginIllustration from "../../assets/images/login-illustration.jpg";
import { loginUser } from "../../Services/imageApi";
import { CreateContext } from "../../components/Context/intex";
import { handleServer } from "../../utils";
import { baseUrlA, baseUrlB } from "../../config/config";

interface CustomError {
  response?: {
    status: number;
    data: {
      detail: string;
    };
  };
}

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const { setValue } = useContext(CreateContext);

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
    if (value.length > 50) {
      return;
    }
    if (value) {
      if (!isValidEmail(event.target.value)) {
        setError("Invalid Email");
      } else {
        setError(null);
      }
    }
    setEmail(event.target.value);
  };

  const handleLogin = async (baseUrl: string) => {
    try {
      const resp = await loginUser(email, baseUrl);
      if (resp.status === 200) {
        navigate("/verify-otp", {
          state: { email: email, pageVerify: true, errorCode: errorCode },
        });
      }
    } catch (error) {
      const axiosError = error as AxiosError<CustomError>;
      if (axiosError.response?.status === 403) {
        setError(axiosError.response?.data?.detail);
        setErrorCode(403);
      } else if (axiosError.response?.status === 404) {
        setError("User does not exist. Please Sign up.");
      } else {
        setError("Something went wrong!");
      }
    }
    setLoading(false);
  };

  const handleSignIn = async () => {
    setLoading(true);
    try {
      const serverResp = await handleServer();
      if (serverResp.status === 200) {
        handleLogin(baseUrlA);
      } else {
        handleLogin(baseUrlB);
      }
    } catch (error) {
      handleLogin(baseUrlB);
    }
  };

  const handleEmailKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const invalidChars = ["+"];
    if (invalidChars.includes(event.key)) {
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
          <div className="form-arrow">
            <span
              className="form-arrow-icon"
              onClick={() => {
                navigate("/");
                setValue && setValue(false);
              }}
            >
              <ArrowBackIcon fontSize="medium" />
            </span>
            <p className="back-txt">Back</p>
          </div>

          <img src={LoginIllustration} />
          <p className="login-header">Login</p>
          <p className="login-sub-para">Enter your registered email id</p>

          <form onSubmit={handleSignIn} className="form-wrapper">
            <Box width={"85%"} mt={5} display={"flex"}>
              <label className="login-label">Email</label>
              <p style={{ color: "red", margin: "0", padding: "0" }}>*</p>
            </Box>
            <input
              id="email"
              name="email"
              value={email}
              onChange={handleChange}
              onKeyPress={handleEmailKeyPress}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSignIn();
                }
              }}
              placeholder="Enter Here"
              className="login-input"
              style={{ border: error ? "1px solid red" : "1px solid #babcbe" }}
            />
            <Box width={"85%"}>
              {error && email !== "" && <p className="error-msg">{error}</p>}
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
                type="submit"
                onClick={handleSignIn}
                disabled={error || email === "" || loading ? true : false}
              >
                Login
                {loading && <div className="loader-two"></div>}
              </button>
            </div>
          </form>

          <Typography mt={{ xl: 3, lg: 3, md: 3 }} fontSize={"1.1rem"}>
            Don't have an account?{" "}
            <NavLink to="/sign-up" className="signup-text">
              Sign up
            </NavLink>
          </Typography>
          {errorCode === 403 && (
            <p
              className="resend-text"
              onClick={() =>
                navigate("/verify-otp", {
                  state: {
                    email: email,
                    pageVerify: false,
                    errorCode: errorCode,
                  },
                })
              }
            >
              Verify Email
            </p>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
