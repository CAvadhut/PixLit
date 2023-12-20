import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Box, Button, Typography } from "@mui/material";
import React, { useState } from "react";
import Profile from "../../svg/Profile";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { NavLink, useNavigate } from "react-router-dom";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { muiStyle } from "../../theme/MuiStyle";

interface IProps {
  handleDrawerToggle: () => void;
}

const Sidebar: React.FC<IProps> = ({ handleDrawerToggle }) => {
  const [openClose, setOpenClose] = useState(false);
  const navigate = useNavigate();

  const closeDrawer = () => {
    setOpenClose((prev) => !prev);
    handleDrawerToggle();
  };

  return (
    <Box display={"flex"} flexDirection={"column"} gap={2}>
      <Box onClick={handleDrawerToggle}>
        <ArrowBackIcon fontSize="large" />
      </Box>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Profile />
        <ArrowForwardIosIcon />
      </Box>
      <NavLink className="nav" to="/" style={{ color: "#dddada" }}>
        <Typography fontSize={"2rem"} fontWeight={600}>
          Home
        </Typography>
      </NavLink>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        onClick={() => setOpenClose((prev) => !prev)}
      >
        <Typography fontSize={"2rem"} fontWeight={600}>
          Features
        </Typography>
        {openClose ? (
          <Box>
            <KeyboardArrowUpIcon fontSize="large" />
          </Box>
        ) : (
          <Box>
            <KeyboardArrowDownIcon fontSize="large" />
          </Box>
        )}
      </Box>
      {openClose ? (
        <Box display={"flex"} flexDirection={"column"} gap={2}>
          <NavLink
            className="nav"
            to="/b/w-color"
            // style={{ color: "#797979" }}
            onClick={closeDrawer}
            style={({ isActive }) => {
              return {
                color: isActive ? "#C23373" : "#5F5F5F",
              };
            }}
          >
            <Typography fontSize={"2rem"} fontWeight={600}>
              B/W to Color feature
            </Typography>
          </NavLink>
          <NavLink
            className="nav"
            to="/resize-image"
            // style={{ color: "#797979" }}
            onClick={closeDrawer}
            style={({ isActive }) => {
              return {
                color: isActive ? "#C23373" : "#5F5F5F",
              };
            }}
          >
            <Typography fontSize={"2rem"} fontWeight={600}>
              Resizing Image
            </Typography>
          </NavLink>
          <NavLink
            className="nav"
            to="/image-enhancement"
            // style={{ color: "#797979" }}
            onClick={closeDrawer}
            style={({ isActive }) => {
              return {
                color: isActive ? "#C23373" : "#5F5F5F",
              };
            }}
          >
            <Typography fontSize={"2rem"} fontWeight={600}>
              Image Enhancement
            </Typography>
          </NavLink>
          <NavLink
            className="nav"
            to="/background-remover"
            // style={{ color: "#797979" }}
            onClick={closeDrawer}
            style={({ isActive }) => {
              return {
                color: isActive ? "#C23373" : "#5F5F5F",
              };
            }}
          >
            <Typography fontSize={"2rem"} fontWeight={600}>
              Background remover
            </Typography>
          </NavLink>
          <NavLink
            className="nav"
            to="/basictools"
            onClick={closeDrawer}
            style={({ isActive }) => {
              return {
                color: isActive ? "#C23373" : "#5F5F5F",
              };
            }}
          >
            <Typography fontSize={"2rem"} fontWeight={600}>
              Basic Features
            </Typography>
          </NavLink>
        </Box>
      ) : (
        " "
      )}
      <NavLink className="nav" to="/" style={{ color: "#dddada" }}>
        <Typography fontSize={"2rem"} fontWeight={600}>
          Pricing
        </Typography>
      </NavLink>
      <button className="login-btn-two" onClick={() => navigate("./login")}>
        Login
      </button>
    </Box>
  );
};

export default Sidebar;
