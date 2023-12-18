import React, {useContext} from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
} from "@mui/material";
import DropBox from "../../svg/DropBox";
import { editingArr } from "../../data/data";
import { CreateContext } from "../../App";
import { muiStyle } from "../../theme/MuiStyle";

interface IProps {}

const PhotoEditingFAQ: React.FC<IProps> = () => {
  const [expanded, setExpanded] = React.useState<number | false>(false);
  const { setOpenDropDown } = useContext(CreateContext);


  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
      /* you can also use 'auto' behaviour 
         in place of 'smooth' */
    });
    setOpenDropDown(prev => !prev);
  };


  const handleChange =
    (panel: number) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <Box
      display={"flex"}
      justifyContent={"center"}
      flexDirection={"column"}
      alignItems={"center"}
      mb={10}
      mt={10}
    >
      <h1 className="heading">Photo editing FAQ's</h1>
      <p className="sub-heading">Your query related question</p>
      <Box
        className="accordian-container"
        mt={1}
        display={"flex"}
        justifyContent={"center"}
      >
        <Box width={{ xl: "63%", lg: "60%", md: "70%", sm: "70%", xs:"90%" }}>
          {editingArr.map((item) => {
            return (
              <Accordion key={item.id} expanded={expanded === item.id} onChange={handleChange(item.id)}>
                <AccordionSummary
                  expandIcon={<DropBox />}
                  aria-controls="panel1a-content"
                  id="panel1a-header"
                >
                  <p className="question">{item.question}</p>
                </AccordionSummary>
                <AccordionDetails>
                  <p className="answer">
                    {item.answer}
                  </p>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Box>
      </Box>
      <Button
        variant="contained"
        className="try-me-btn"
        sx={muiStyle.TryMeBtnTwo}
        onClick={scrollToTop}
      >
        Try PixLit
      </Button>
    </Box>
  );
};

export default PhotoEditingFAQ;
