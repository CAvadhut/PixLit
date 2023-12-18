import React from 'react'
import FeatureDetails from '../../components/FeatureDetails/FeatureDetails'
import { ResizeDetailsHeading, ResizeDetailsPara1, ResizeDetailsUrl, ResizeImage } from '../../constants/constants';
import LowQualityImg from "../../assets/images/resize-low-image.jpg"

interface IProps {

}

const TryResizeImage:React.FC<IProps> = () => {
 
  return (
    <>
      <FeatureDetails heading={ResizeDetailsHeading} paragraph1={ResizeDetailsPara1} link={ResizeDetailsUrl} ResizeImage={ResizeImage} lowQualityImg={LowQualityImg} btnText={"Resize Now"}/>
    </>
  )
}

export default TryResizeImage