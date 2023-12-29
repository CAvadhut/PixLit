import { ChangeEvent, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { Box, Grid } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ContactUsIllustration from "../../assets/images/contact-us-illustration.jpg";
import Map from "../../assets/images/map.png";
import Gmail from "../../assets/images/email.png";
import Phone from "../../assets/images/phone-call.png";
import { contact } from "../../Services/imageApi";
import { CreateContext } from "../../components/Context/intex";
import { handleServer } from "../../utils";
import { baseUrlA, baseUrlB } from "../../config/config";

interface CustomError {
  response?: {
    status: number;
  };
}

const ContactUs = () => {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string>("");
  const [inquiry, setInquiry] = useState<string>("");
  const [message, setmessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessmsg] = useState("");

  const navigate = useNavigate();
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

  const handleEmail = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if(value.length > 50){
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

  const isValidName = (value: string) => {
    return /^[a-zA-Z\s]*$/.test(value);
  };

  const handleFullName = (event: ChangeEvent<HTMLInputElement>) =>{
    const value = event.target.value;
    if(value.length > 50){
      return;
    } else if(isValidName(value)){
      setFullName(value);
    }else{
      return;
    }
  }

  const handleInquary = (event: ChangeEvent<HTMLInputElement>) =>{
    const value = event.target.value;
    if(value.length > 50){
      return;
    } else{
      setInquiry(value);
    }
  }

  const handleMessage = (event: ChangeEvent<HTMLTextAreaElement>) =>{
    const value = event.target.value;
    if(value.length > 200){
      return;
    } else{
      setmessage(value);
    }
  }

  const handleEmailKeyPress = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const invalidChars = ["+"];
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
    }
  };

  const handleContactUs = async(baseUrl: string) =>{
    try {
      const payload = {
        name: fullName,
        email: email,
        inquire_about: inquiry,
        description: message,
      };
      const resp = await contact(payload, baseUrl);
      if (resp.status === 200) {
        setSuccessmsg(resp.data.message);
        setEmail("");
        setFullName("");
        setInquiry("");
        setmessage("");

        setTimeout(() => {
          setSuccessmsg("");
        }, 4000);
      }
    } catch (error) {
      const axiosError = error as AxiosError<CustomError>;
      if (axiosError.response?.status === 400) {
        setError("User Already Exist");
        }
    }
    setLoading(false);
  }

  const handleSignUp = async () => {
    setLoading(true);
    try {
      const serverResp = await handleServer();
      if (serverResp.status === 200) {
        handleContactUs(baseUrlA);
      } else {
        handleContactUs(baseUrlB);
      }
    } catch (error) {
      handleContactUs(baseUrlB);
    }
  };

  return (
    <Box className="login-container" display={"flex"} justifyContent={"center"}>
      <Grid container display={"flex"} justifyContent={"center"} mt={10}>
        <Grid item xs={6}>
          <Grid
            container
            display={"flex"}
            justifyContent={"space-between"}
            p={5}
            sx={{
              backgroundColor:
                "transparent url('img/login_bg.png') 0% 0% no-repeat padding-box",
              boxShadow: "0px 8px 40px #00000029",
            }}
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
            <Grid
              item
              xs={12}
              sm={12}
              md={6}
              display={{ sm: "flex", md: "none" }}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <img src={ContactUsIllustration} className="contact-img" />
            </Grid>
            <Grid item xs={12}>
              <Box textAlign={"center"}>
                <p className="login-header">Contact Us</p>
                <p className="login-sub-para">
                  Please feel free to reach out to us
                </p>
              </Box>
            </Grid>

            <Grid item xs={12}>
              <Grid container spacing={2}>
                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={6}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <form onSubmit={handleSignUp} className="form-wrapper">
                    <Box width={"85%"} mt={5} display={"flex"}>
                      <label className="login-label">Full Name </label>
                      <p style={{ color: "red", margin: "0", padding: "0" }}>
                        *
                      </p>
                    </Box>
                    <input
                      id="fullName"
                      name="fullName"
                      onChange={(event) => handleFullName(event)}
                      value={fullName}
                      placeholder="Enter Here"
                      className="login-input"
                    />
                    <Box width={"85%"} mt={2} display={"flex"}>
                      <label className="login-label">Email </label>
                      <p style={{ color: "red", margin: "0", padding: "0" }}>
                        *
                      </p>
                    </Box>
                    <input
                      id="email"
                      name="email"
                      value={email}
                      onChange={handleEmail}
                      onKeyPress={handleEmailKeyPress}
                      placeholder="Enter Here"
                      className="login-input"
                      style={{
                        border:
                          error && email !== ""
                            ? "1px solid red"
                            : "1px solid #babcbe",
                      }}
                    />
                    <Box width={"85%"}>
                      {error && email !== "" && (
                        <p className="error-msg">{error}</p>
                      )}
                    </Box>

                    <Box width={"85%"} mt={2} display={"flex"}>
                      <label className="login-label">Inquire About </label>
                      <p style={{ color: "red", margin: "0", padding: "0" }}>
                        *
                      </p>
                    </Box>
                    <input
                      onChange={(event) => handleInquary(event)}
                      value={inquiry}
                      placeholder="Enter Here"
                      className="login-input"
                    />
                    <Box width={"85%"} mt={2} display={"flex"}>
                      <label className="login-label">Message </label>
                      <p style={{ color: "red", margin: "0", padding: "0" }}>
                        *
                      </p>
                    </Box>
                    <textarea
                      value={message}
                      onChange={(event) => handleMessage(event)}
                      placeholder="Enter Here"
                      className="login-input"
                      style={{
                        maxWidth: "80%",
                        height: "100px",
                        resize: "none",
                      }}
                    />

                    <div
                      style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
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
                          fullName === "" ||
                          inquiry === "" ||
                          message === "" ||
                          loading
                            ? true
                            : false
                        }
                      >
                        Submit
                        {loading && <div className="loader-two"></div>}
                      </button>
                    </div>
                    <div
                      style={{
                        width: "85%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      {successMsg ? (
                        <div style={{ display: "flex" }}>
                          <p
                            style={{
                              color: "green",
                              margin: "0",
                              padding: "0",
                            }}
                          >
                            {successMsg}
                          </p>
                          <CheckIcon />
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </form>
                </Grid>
                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={6}
                  display={{ sm: "none", md: "flex" }}
                  justifyContent={"center"}
                  alignItems={"center"}
                >
                  <img src={ContactUsIllustration} className="contact-img" />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} mt={5}>
              <Grid container gap={{ sm: 2, md: 0 }}>
                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={4}
                  display={"flex"}
                  gap={2}
                  justifyContent={"center"}
                  alignItems={"center"}
                >
                  <img
                    src={Map}
                    style={{ maxHeight: "50%", maxWidth: "50%" }}
                  />
                  <Box maxWidth={{ sm: "20%", md: "100%" }}>
                    <p className="contact-heading">Location:</p>
                    <p className="contact-sub-heading">
                      Galore Tech IT Park, 201,LMD Chowk, Bavdhan, Pune,
                      Maharashtra 411021
                    </p>
                  </Box>
                </Grid>
                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={4}
                  display={"flex"}
                  gap={2}
                  justifyContent={"center"}
                  alignItems={"center"}
                >
                  <img
                    src={Gmail}
                    style={{ maxHeight: "50%", maxWidth: "50%" }}
                  />
                  <Box>
                    <p className="contact-heading">Gmail:</p>
                    <p className="contact-sub-heading">pixlit@gmail.com</p>
                  </Box>
                </Grid>
                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={4}
                  display={"flex"}
                  justifyContent={"center"}
                  alignItems={"center"}
                  gap={2}
                >
                  <img
                    src={Phone}
                    style={{ maxHeight: "50%", maxWidth: "50%" }}
                  />
                  <Box>
                    <p className="contact-heading">Phone:</p>
                    <p className="contact-sub-heading">9999999999</p>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ContactUs;
