import React from 'react'
import FeatureDetails from '../../components/FeatureDetails/FeatureDetails'
import { BlackWhitDetailsHeading, BlackWhiteDetailsPara1, BlackWhiteDetailsPara2, BlackWhiteDetailsUrl, SliderImageOne } from '../../constants/constants';
import LowQualityImg from "../../assets/images/black-white-low-background.jpg";

interface IProps {

}

const BlackAndWhiteImage:React.FC<IProps> = () => {
 
  return (
    <>
      <FeatureDetails heading={BlackWhitDetailsHeading} paragraph1={BlackWhiteDetailsPara1} paragraph2={BlackWhiteDetailsPara2} link={BlackWhiteDetailsUrl} ResizeImage={SliderImageOne} lowQualityImg={LowQualityImg} btnText={"Colorize Now"}/>
    </>
  )
}

export default BlackAndWhiteImage