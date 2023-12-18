import React from 'react'
import FeatureDetails from '../../components/FeatureDetails/FeatureDetails'
// import ResizeImage from '../../assets/images/image-enhancement.png'
import { BasicDetailsHeading, BasicDetailsUrl, BasicFeatureDetailsPara, EnhancementImage, ImgEnhanceDetailsPara2 } from '../../constants/constants';
import LowQualityImg from "../../assets/images/low-enhance-img.jpg";

interface IProps {

}

const BasicTools:React.FC<IProps> = () => {
 
  return (
    <>
      <FeatureDetails props heading={BasicDetailsHeading} paragraph1={BasicFeatureDetailsPara} paragraph2={ImgEnhanceDetailsPara2} link={BasicDetailsUrl} ResizeImage={EnhancementImage} lowQualityImg={LowQualityImg} btnText={"PixFix It!"}/>
    </>
  )
}

export default BasicTools