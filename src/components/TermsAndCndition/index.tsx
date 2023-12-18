import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Logo from "../../assets/images/Navbar-logo.png";
import { CreateContext } from "../../App";
import { termsValues } from "../../data/data";

const TermsAndConditions = () => {
  const navigate = useNavigate();
  const contextValue = useContext(CreateContext);
  const setValue = contextValue ? contextValue.setValue : () => {};

  return (
    <Box className="login-container" pb={8}>
      <Box p={3} ml={14}>
        <NavLink to="/">
          <img style={{ width: "8.5%", height: "5%" }} src={Logo} />
        </NavLink>
      </Box>
      <Box display={"flex"} justifyContent={"center"} alignItems={"center"}>
        <div className="privacy-wrapper">
          <div className="form-arrow">
            <span
              className="form-arrow-icon"
              onClick={() => {
                navigate("/sign-up");
                setValue(false);
                window.location.reload();
              }}
            >
              <ArrowBackIcon fontSize="medium" />
            </span>
            <p className="back-txt">Back</p>
          </div>
          <p className="privacy-header">Terms And Conditions</p>
          {termsValues.map((item) => {
            return (
              <div style={{margin:"20px"}} key={item.index}>
                <p className="demo-heading">{`${item.index}. ${item.heading}:`}</p>

                <p className="demo-sub-heading">{item.paragraph}</p>
              </div>
            );
          })}
        </div>
      </Box>
    </Box>
  );
};

export default TermsAndConditions;
