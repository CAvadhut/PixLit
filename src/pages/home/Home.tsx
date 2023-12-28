import { useEffect, useState } from "react";
import HeroSection from "../../components/HomeComponent/HeroSection";
import OurPrimeFeature from "../../components/HomeComponent/OurPrimeFeature";
import PhotoEditingFAQ from "../../components/HomeComponent/PhotoEditingFAQ";
import Footer from "../../components/footer/Footer";
import ArrowIcon from "../../svg/ArrowIcon";
import {
  BWImage,
  EnhancementImage,
  HomeBackground,
  LoginBackround,
  ProcessBackground,
  ResizeImage,
  SliderImageOne,
  SliderImageThree,
  SliderImageTwo,
} from "../../constants/constants";
import { handleScrollToTop } from "../../utils";

const Home = () => {
  const [visible, setVisible] = useState(false);
  const allImg = [
    BWImage,
    ResizeImage,
    EnhancementImage,
    LoginBackround,
    ProcessBackground,
    HomeBackground,
    SliderImageOne,
    SliderImageTwo,
    SliderImageThree,
  ];

  const toggleVisible = () => {
    const scrolled = document.documentElement.scrollTop;
    if (scrolled > 300) {
      setVisible(true);
    } else if (scrolled <= 300) {
      setVisible(false);
    }
  };

  const scrollToTop = () => {
    handleScrollToTop()
  };

  useEffect(()=>{
    window.addEventListener("scroll", toggleVisible);
  },[]);

  return (
    <>
      <div style={{ display: "none" }}>
        {allImg.map((item, index) => {
          return <img src={item} key={index} />;
        })}
      </div>
      <>
        <HeroSection />
        <OurPrimeFeature />
        <PhotoEditingFAQ />
        <Footer />
        <div
          className="arrow-container"
          style={{ display: visible ? "inline" : "none" }}
          onClick={scrollToTop}
        >
          <ArrowIcon />
        </div>
      </>
    </>
  );
};

export default Home;
