import React, { useEffect, useRef, useState, useContext } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Drawer,
  Grid,
  IconButton,
  Menu,
  Toolbar,
  Tooltip,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import MenuIcon from "@mui/icons-material/Menu";
import Logo from "../../assets/images/Navbar-logo.png";
import UserLogo from "../../assets/images/user-logo.png";
import Sidebar from "../Sidebar/Sidebar";
import { logoutUser } from "../../Services/imageApi";
import { CreateContext } from "../Context/intex";
import { handleServer } from "../../utils";
import { baseUrlA, baseUrlB } from "../../config/config";

const Navbar = () => {
  const navigate = useNavigate();
  const { value, setValue, openDropDown, setOpenDropDown, creditsVal } =
    useContext(CreateContext);
  const dropdownRef = useRef<HTMLDetailsElement>(null);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [user, setUser] = useState("");
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null
  );

  const handleDrawerToggle = () => {
    setMobileOpen((prevState: boolean) => !prevState);
  };

  const closeDropdown = () => {
    const dropdown = document.querySelector(
      ".dropdown"
    ) as HTMLDetailsElement | null;
    if (dropdown) {
      dropdown.open = false;
    }
  };

  const openDrop = () => {
    const dropdown = document.querySelector(
      ".dropdown"
    ) as HTMLDetailsElement | null;
    if (dropdown) {
      dropdown.open = true;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        if (openDropDown) {
          openDrop();
        } else {
          closeDropdown();
        }
      }
    };

    window.addEventListener("click", handleClickOutside);

    return () => {
      window.removeEventListener("click", handleClickOutside);
    };
  }, [openDropDown]);

  useEffect(() => {
    const localUser = localStorage.getItem("first_name");
    if (localUser) {
      setUser(localUser);
    } else {
      setUser("");
    }
  }, []);

  const handleAgainLogin = async (baseUrl: string) => {
    try {
      const resp = await logoutUser(localStorage.getItem("token"), baseUrl);
      if (resp.status === 200) {
        localStorage.clear();
        navigate("/");
      }
    } catch (error) {
      console.error(error);
    }
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };

  const logout = async () => {
    try {
      const serverResp = await handleServer();
      if (serverResp.status === 200) {
        handleAgainLogin(baseUrlA);
      } else {
        handleAgainLogin(baseUrlB);
      }
    } catch (error) {
      handleAgainLogin(baseUrlB);
    }
  };

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  useEffect(()=>{
    if(value){
      handleCloseUserMenu()
    }
  },[value]);

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar
          position="static"
          sx={{ backgroundColor: "white", boxShadow: "none" }}
        >
          <Toolbar sx={{ color: "#5F5F5F", userSelect: "none" }}>
            <Grid
              container
              display={"flex"}
              justifyContent={"center"}
              pt={{
                xl:
                  window.innerWidth > 1440 && window.innerWidth < 1740 ? 2 : 3,
                lg: 1.5,
              }}
              pb={{
                xl:
                  window.innerWidth > 1440 && window.innerWidth < 1740 ? 2 : 3,
                lg: 1.5,
              }}
            >
              <Grid item xs={11.5}>
                <Grid container>
                  <Grid item xs={6} pl={{ xl: 7, lg: 2 }}>
                    <NavLink to="/" onClick={() => setValue && setValue(false)}>
                      <img className="img-logo" src={Logo} />
                    </NavLink>
                  </Grid>
                  {(!value ||
                    (value &&
                      (window.location.pathname === "/b/w-color" ||
                        window.location.pathname === "/resize-image" ||
                        window.location.pathname === "/image-enhancement" ||
                        window.location.pathname ===
                          "/background-remover"))) && (
                    <Grid
                      item
                      xs={6}
                      display={{ xs: "none", sm: "flex" }}
                      justifyContent={"end"}
                      alignItems={"center"}
                      gap={{ sm: 2, md: 4, lg: 6 }}
                    >
                      {window.location.pathname !== "/" &&
                        window.location.pathname !== "/home" && (
                          <NavLink to="/" onClick={() => setValue && setValue(false)}>
                            <p className="navbar-item">Home</p>
                          </NavLink>
                        )}
                      <div className="drop">
                        <details
                          className="dropdown"
                          ref={dropdownRef}
                          onClick={() => setOpenDropDown && setOpenDropDown(false)}
                        >
                          <summary role="button">
                            <p className="navbar-item">Features</p>
                            <span className="button">
                              <ArrowDropDownIcon fontSize="large" />
                            </span>
                          </summary>
                          <Box className="list">
                            <ul>
                              <li>
                                <NavLink
                                  className="nav"
                                  to="/background-remover"
                                  style={({ isActive }) => {
                                    return {
                                      color: isActive ? "#C23373" : "#5F5F5F",
                                    };
                                  }}
                                  onClick={closeDropdown}
                                >
                                  <p style={{ fontWeight: "600" }}>
                                    Background remover
                                  </p>
                                </NavLink>
                              </li>
                              <li>
                                <NavLink
                                  className="nav"
                                  to="/b/w-color"
                                  style={({ isActive }) => {
                                    return {
                                      color: isActive ? "#C23373" : "#5F5F5F",
                                    };
                                  }}
                                  onClick={closeDropdown}
                                >
                                  <p style={{ fontWeight: "600" }}>
                                    B/W to Color feature
                                  </p>
                                </NavLink>
                              </li>
                              <li>
                                <NavLink
                                  className="nav"
                                  to="/resize-image"
                                  style={({ isActive }) => {
                                    return {
                                      color: isActive ? "#C23373" : "#5F5F5F",
                                    };
                                  }}
                                  onClick={closeDropdown}
                                >
                                  <p style={{ fontWeight: "600" }}>
                                    Resizing Image
                                  </p>
                                </NavLink>
                              </li>
                              <li>
                                <NavLink
                                  className="nav"
                                  to="/image-enhancement"
                                  style={({ isActive }) => {
                                    return {
                                      color: isActive ? "#C23373" : "#5F5F5F",
                                    };
                                  }}
                                  onClick={closeDropdown}
                                >
                                  <p style={{ fontWeight: "600" }}>
                                    Image Enhancement
                                  </p>
                                </NavLink>
                              </li>

                              <li>
                                <NavLink
                                  className="nav"
                                  to="/basictools"
                                  style={({ isActive }) => {
                                    return {
                                      color: isActive ? "#C23373" : "#5F5F5F",
                                    };
                                  }}
                                  onClick={closeDropdown}
                                >
                                  <p style={{ fontWeight: "600" }}>
                                    Basic Features
                                  </p>
                                </NavLink>
                              </li>
                            </ul>
                          </Box>
                        </details>
                      </div>
                      <NavLink
                        to={"/contact-us"}
                        onClick={() => setOpenDropDown && setOpenDropDown(false)}
                      >
                        <p className="navbar-item">Contact Us</p>
                      </NavLink>
                      <Box
                        display={"flex"}
                        justifyContent={"center"}
                        alignItems={"center"}
                        gap={2}
                      >
                        {user ? (
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <p className="navbar-user">{user}</p>
                          </div>
                        ) : (
                          <>
                            <button
                              className="login-btn"
                              onClick={() => {
                                navigate("./login");
                                setOpenDropDown && setOpenDropDown(false);
                              }}
                            >
                              Sign In
                            </button>
                            <button
                              className="signup-btn"
                              onClick={() => {
                                navigate("/sign-up");
                                setOpenDropDown && setOpenDropDown(false);
                              }}
                            >
                              Sign Up
                            </button>
                          </>
                        )}
                        {user && (
                          <Box sx={{ flexGrow: 0 }}>
                            <Tooltip title="">
                              <IconButton
                                onClick={handleOpenUserMenu}
                                sx={{ p: 0 }}
                              >
                                <img className="user-logo" src={UserLogo} />
                              </IconButton>
                            </Tooltip>
                            <Menu
                              sx={{
                                mt: { sm: "2%", md: "3%", lg: "3%", xl: "3%" },
                              }}
                              id="menu-appbar"
                              anchorEl={anchorElUser}
                              anchorOrigin={{
                                vertical: "top",
                                horizontal: "right",
                              }}
                              keepMounted
                              transformOrigin={{
                                vertical: "top",
                                horizontal: "right",
                              }}
                              open={Boolean(anchorElUser)}
                              onClose={handleCloseUserMenu}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  margin: "10px",
                                }}
                              >
                                <p className="reset-text">
                                  Your Credits: {creditsVal}
                                </p>
                                <button className="login-btn" onClick={logout}>
                                  Logout
                                </button>
                              </div>
                            </Menu>
                          </Box>
                        )}
                      </Box>
                    </Grid>
                  )}
                  <Grid
                    item
                    xs={6}
                    display={{ xs: "flex", sm: "none" }}
                    justifyContent={"flex-end"}
                  >
                    <IconButton
                      color="inherit"
                      aria-label="open drawer"
                      edge="start"
                      onClick={handleDrawerToggle}
                      sx={{ mr: 2, display: { sm: "none" } }}
                    >
                      <MenuIcon />
                    </IconButton>

                    <nav>
                      <Drawer
                        anchor="right"
                        variant="temporary"
                        open={mobileOpen}
                        onClose={handleDrawerToggle}
                        ModalProps={{
                          keepMounted: true, // Better open performance on mobile.
                        }}
                        sx={{
                          display: { xs: "block", sm: "none" },
                          "& .MuiDrawer-paper": {
                            boxSizing: "border-box",
                            width: 240,
                            backgroundColor: "black",
                            color: "white",
                            padding: "20px 10px",
                          },
                        }}
                      >
                        <Sidebar handleDrawerToggle={handleDrawerToggle} />
                      </Drawer>
                    </nav>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Toolbar>
        </AppBar>
      </Box>
      <Outlet />
    </>
  );
};

export default Navbar;
