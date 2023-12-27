import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Grid, Typography } from "@mui/material";
import { muiStyle } from "../../theme/MuiStyle";
import Logo from "../../assets/images/logo.png";
import FaceBook from "../../svg/FaceBook";
import LinkedIn from "../../svg/LinkedIn";
import Calendar from "../../svg/Calendar";
import Youtube from "../../svg/Youtube";
import { CreateContext } from "../Context/intex";

interface IProps {}

const Footer: React.FC<IProps> = () => {
  const navigate = useNavigate();
  const { setOpenDropDown } = useContext(CreateContext);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
      /* you can also use 'auto' behaviour 
         in place of 'smooth' */
    });
    setOpenDropDown && setOpenDropDown((prev: boolean) => !prev);
  };

  const scrollToTopHome = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
      /* you can also use 'auto' behaviour 
         in place of 'smooth' */
    });
  };

  return (
    <Box>
      <Box className="first-footer-container" pt={10} pb={8}>
        <Grid container display={"flex"} justifyContent={"center"}>
          <Grid item xs={10.2}>
            <Grid
              container
              spacing={{ xl: 10, lg: 10, md: 5, sm: 5 }}
              display={"flex"}
            >
              <Grid item xs={12} sm={4} md={3.8}>
                <Box width={"75%"}>
                  <img onClick={() => scrollToTopHome()} style={{cursor:"pointer"}} src={Logo} />
                  <p className="footer-sub-heading">
                    PixLit is a state of the art photo or image processing
                    platform equipped with photo resizing, colorizing black and
                    white images, removing backgrounds from photos, and
                    enhancing photo features.
                  </p>
                  <Box display={"flex"} gap={2} mt={3}>
                    <FaceBook />
                    <LinkedIn />
                    <Calendar />
                    <Youtube />
                  </Box>
                </Box>
              </Grid>
              <Grid
                item
                xs={12}
                sm={2}
                md={2}
                sx={muiStyle.footerBoxContainer}
              >
                <p className="footer-heading">Quick links</p>
                <p className="footer-para" onClick={() => scrollToTopHome()}>
                  Home
                </p>
                <p className="footer-para" onClick={scrollToTop}>
                  Features
                </p>
                <p
                  className="footer-para"
                  onClick={() => {
                    navigate("/contact-us");
                    setOpenDropDown && setOpenDropDown(false);
                  }}
                >
                  Contact Us
                </p>
              </Grid>
              <Grid
                item
                xs={12}
                sm={2}
                md={2}
                xl={2}
                lg={2}
                sx={muiStyle.footerBoxContainer}
              >
                <p className="footer-heading">Features</p>
                <p
                  className="footer-para"
                  onClick={() => {navigate("/b/w-color"); setOpenDropDown && setOpenDropDown(false);}}
                >
                  B/W to Color feature
                </p>
                <p
                  className="footer-para"
                  onClick={() => {navigate("/resize-image"); setOpenDropDown && setOpenDropDown(false);}}
                >
                  Resizing Image
                </p>
                <p
                  className="footer-para"
                  onClick={() => {navigate("/image-enhancement"); setOpenDropDown && setOpenDropDown(false);}}
                >
                  Image Enhancement
                </p>
                <p
                  className="footer-para"
                  onClick={() => {navigate("/background-remover"); setOpenDropDown && setOpenDropDown(false);}}
                >
                  Background Remover
                </p>
                <p
                  className="footer-para"
                  onClick={() => {navigate("/basictools"); setOpenDropDown && setOpenDropDown(false);}}
                >
                  Basic Features
                </p>
              </Grid>
              <Grid
                item
                xs={12}
                sm={2}
                md={2}
                xl={2.3}
                lg={2}
                sx={muiStyle.footerBoxContainer}
              >
                <p className="footer-heading">Reach Out</p>
                <p className="footer-para-two">
                  Galore Tech IT Park, 201,LMD Chowk, Bavdhan, Pune, Maharashtra
                  411021
                </p>
                <p className="footer-para-two">pixlit@gmail.com</p>
                <p className="footer-para-two">9999999999</p>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
      <Box
        height={50}
        className="second-footer-container"
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Typography
          fontSize={"0.92rem"}
          fontWeight={100}
          color={"#FFFFFF"}
          letterSpacing={"0.64px"}
        >
          © 2023 PixLit photo editor all rights reserved
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
