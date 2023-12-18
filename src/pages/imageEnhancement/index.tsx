import React from 'react'
import FeatureDetails from '../../components/FeatureDetails/FeatureDetails'
import { EnhancementImage, ImgEnhanceDetailsHeading, ImgEnhanceDetailsPara1, ImgEnhanceDetailsPara2, ImgEnhanceDetailsUrl } from '../../constants/constants';
import LowQualityImg from "../../assets/images/low-enhance-img.jpg";

interface IProps {

}

const Enhancement:React.FC<IProps> = () => {
 
  return (
    <>
      <FeatureDetails heading={ImgEnhanceDetailsHeading} paragraph1={ImgEnhanceDetailsPara1} paragraph2={ImgEnhanceDetailsPara2} link={ImgEnhanceDetailsUrl} ResizeImage={EnhancementImage} lowQualityImg={LowQualityImg} btnText={"Enhance Now"}/>
    </>
  )
}

export default Enhancement