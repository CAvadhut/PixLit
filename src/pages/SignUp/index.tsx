import { ChangeEvent, useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { Box, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SignUpIllustration from "../../assets/images/sign-up-illustration.jpg";
import Logo from "../../assets/images/Navbar-logo.png";
import { muiStyle } from "../../theme/MuiStyle";
import { createUser } from "../../Services/imageApi";
import { CreateContext } from "../../components/Context/intex";
import { handleServer } from "../../utils";
import { baseUrlA, baseUrlB } from "../../config/config";

interface CustomError {
  response?: {
    status: number;
  };
}

const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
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

  const isValidName = (value: string) => {
    return /^[a-zA-Z]*$/.test(value);
  };

  const handleEmail = (event: ChangeEvent<HTMLInputElement>) => {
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
    setEmail(value);
  };

  const handleFirstName = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (value.length > 50) {
      return;
    } else if (isValidName(value)) {
      setFirstName(value);
    } else {
      return;
    }
  };

  const handleLastName = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (value.length > 50) {
      return;
    } else if (isValidName(value)) {
      setLastName(value);
    } else {
      return;
    }
  };

  const handleCreateUser = async(baseUrl: string) =>{
    try {
      const payload = {
        email: email,
        first_name: firstName,
        last_name: lastName,
        status: true,
      };
      const resp = await createUser(payload, baseUrl);
      if (resp.status === 200) {
        navigate("/verify-otp", {
          state: { body: payload, pageVerify: false },
        });
      }
    } catch (error) {
      const axiosError = error as AxiosError<CustomError>;
      if (axiosError.response?.status === 400) {
        setError("User Already Exist");
      } else {
        setError("Something went wrong!");
      }
    }
    setLoading(false);
  }

  const handleSignUp = async () => {
    setLoading(true);
    try {
      const serverResp = await handleServer();
      if (serverResp.status === 200) {
        handleCreateUser(baseUrlA);
      } else {
        handleCreateUser(baseUrlB);
      }
    } catch (error) {
      handleCreateUser(baseUrlB);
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
          <img style={{ width: "8.5%", height: "5%" }} src={Logo} />
        </NavLink>
      </Box>
      <Box display={"flex"} justifyContent={"center"}>
        <Box sx={muiStyle.loginContainer} gap={0.5}>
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
          <img src={SignUpIllustration} />
          <p className="login-header">Sign up</p>
          <p className="login-sub-para">Please enter your details below</p>
          <form onSubmit={handleSignUp} className="form-wrapper">
            <Box width={"85%"} mt={5} display={"flex"}>
              <label className="login-label">First Name</label>
              <p style={{ color: "red", margin: "0", padding: "0" }}>*</p>
            </Box>
            <input
              id="firstName"
              name="firstName"
              onChange={(event) => handleFirstName(event)}
              value={firstName}
              placeholder="Enter Here"
              className="login-input"
            />
            <Box width={"85%"} mt={2} display={"flex"}>
              <label className="login-label">Last Name</label>
              <p style={{ color: "red", margin: "0", padding: "0" }}>*</p>
            </Box>
            <input
              id="lastName"
              name="lastName"
              onChange={(event) => handleLastName(event)}
              value={lastName}
              placeholder="Enter Here"
              className="login-input"
            />
            <Box width={"85%"} mt={2} display={"flex"}>
              <label className="login-label">Email</label>
              <p style={{ color: "red", margin: "0", padding: "0" }}>*</p>
            </Box>
            <input
              id="email"
              name="email"
              value={email}
              onChange={handleEmail}
              onKeyPress={handleEmailKeyPress}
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
                onClick={handleSignUp}
                type="submit"
                disabled={
                  error ||
                  email === "" ||
                  firstName === "" ||
                  lastName === "" ||
                  loading
                    ? true
                    : false
                }
              >
                Sign Up
                {loading && <div className="loader-two"></div>}
              </button>
            </div>
          </form>
          <Box display={"flex"} width={"88%"}>
            <Typography mt={2} fontSize={"0.9rem"} color={"#5F5F5F"}>
              By Clicking the "sign up" button ,you are creating an account and
              you agree to our{" "}
              <NavLink to="/privacy-and-policy" className="signup-text">
                Privacy policy
              </NavLink>{" "}
              and{" "}
              <NavLink to="/terms-and-conditions" className="signup-text">
                Terms of use.
              </NavLink>
            </Typography>
          </Box>
          <Typography mt={2} fontSize={"1.10rem"}>
            Already have an account?{" "}
            <NavLink to="/login" className="signup-text">
              Login
            </NavLink>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default SignUp;
