import React from "react";
import {
  Box,
  Grid,
  Paper,
  styled,
  Link,
} from "@mui/material";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { plansArr, unlimitedplansArr } from "../../data/data";
import PlanCheckIcon from "../../svg/PlanCheckIcon";

interface IProps {}

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: window.innerWidth > 1540 &&  window.innerWidth < 2050  ? "48px" : window.innerWidth < 1500 && window.innerWidth > 1300 ? "40px" : window.innerWidth > 2050 ? "78px" :  "30px",
  color: theme.palette.text.secondary,
  display: "flex",
  flexDirection: "column",
    justifyContent: "space-between",
  alignItems: "center",
  cursor: "pointer",
  boxShadow: "0px 8px 40px #00000029",
  borderRadius: "10px",
  height: "90%",
}));

const Plans: React.FC<IProps> = () => {
  return (
    <>
      <Box pt={6}>
        <h1 className="heading">Choose Your Plan</h1>
        <p className="sub-heading">Choose the right plan for you.</p>
      </Box>
      <Grid container display={"flex"} justifyContent={"center"} pb={8} pt={5}>
        <Grid item xs={11} sm={10} md={10.7}>
          <Grid
            container
            spacing={{ xl: 4, lg: 2, md: 2, sm: 4, xs:4 }}
            display={"flex"}
            justifyContent={{ xs: "center", sm: "start" }}
          >
            <Grid item xs={10} sm={6} md={4} lg={4} xl={4}>
              <Item className="plans-paper">
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  alignItems={"center"}
                                  >
                  <h2 className="plan-heading">Free</h2>
                  <Box mb={5}>
                    <CurrencyRupeeIcon fontSize="small" />{" "}
                    <sub className="sub-container">0</sub>
                  </Box>
                  {plansArr.map((item: string, index: number) => {
                    return (
                      <Box
                        key={index}
                        display={"flex"}
                        gap={2}
                        mt={1.5}
                        width={"100%"}
                        color={"#22201E"}
                      >
                        <Box pt={{xl: window.innerWidth > 2500 ? 1 : 0.5, lg:0, md:0, sm:0, xs:0}}><PlanCheckIcon /></Box>
                        <p className="plans">{item}</p>
                      </Box>
                    );
                  })}
                </Box>
                <Box width={"100%"}>
                  <button className="subscribe-btn">Subscribe</button>
                </Box>
              </Item>
            </Grid>
            <Grid item xs={10} sm={6} md={4} lg={4} xl={4}>
              <Item className="plans-paper">
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  alignItems={"center"}
                                  >
                  <h2 className="plan-heading">Standard</h2>
                  <Box mb={5}>
                    <CurrencyRupeeIcon fontSize="small" />{" "}
                    <sub className="sub-container">
                      3,999<sub className="inner-sub-container">/year</sub>
                    </sub>
                  </Box>
                  {plansArr.map((item: string, index: number) => {
                    return (
                      <Box
                        key={index}
                        display={"flex"}
                        gap={2}
                        mt={1.5}
                        width={"100%"}
                        color={"#22201E"}
                      >
                        <Box pt={{xl: window.innerWidth > 2500 ? 1 : 0.5, lg:0, md:0, sm:0, xs:0}}><PlanCheckIcon /></Box>
                        <p className="plans">{item}</p>
                      </Box>
                    );
                  })}
                </Box>
                <Box width={"100%"}>
                  <button className="subscribe-btn">Subscribe</button>
                </Box>
              </Item>
            </Grid>
            <Grid item xs={10} sm={6} md={4} lg={4} xl={4}>
              <Item className="plans-paper">
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  alignItems={"center"}
                                  >
                  <h2 className="plan-heading">Unlimited</h2>
                  <Box mb={5}>
                    <CurrencyRupeeIcon fontSize="small" />{" "}
                    <sub className="sub-container">
                      9,999<sub className="inner-sub-container">/year</sub>
                    </sub>
                  </Box>
                  {unlimitedplansArr.map((item: string, index: number) => {
                    return (
                      <Box
                        key={index}
                        display={"flex"}
                        gap={2}
                        mt={1.5}
                        width={"100%"}
                        color={"#22201E"}
                      >
                        <Box pt={{xl: window.innerWidth > 2500 ? 1 : 0.5, lg:0, md:0, sm:0, xs:0}}><PlanCheckIcon /></Box>
                        <p className="plans">{item}</p>
                      </Box>
                    );
                  })}
                </Box>
                <Box width={"100%"}>
                  <button className="subscribe-btn">Subscribe</button>
                </Box>
              </Item>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Box
        width={"100%"}
        textAlign={"center"}
        mb={window.innerWidth < 1360 ? 2 : 6}
      >
        <Link color={"#C23373"} fontSize={"1.3rem"} className="view-more-link">
          View more
        </Link>
      </Box>
    </>
  );
};

export default Plans;
