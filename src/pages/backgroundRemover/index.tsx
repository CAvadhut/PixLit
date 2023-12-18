import React from 'react'
import FeatureDetails from '../../components/FeatureDetails/FeatureDetails'
import { BWImage, BackgroundDetailsHeading, BackgroundDetailsPara1, BackgroundDetailsPara2, BackgroundDetailsUrl } from '../../constants/constants';
import LowQualityBackground from "../../assets/images/low-background.jpg"

interface IProps {

}

const BackgroundRemover:React.FC<IProps> = () => {
 
  return (
    <>
      <FeatureDetails heading={BackgroundDetailsHeading} paragraph1={BackgroundDetailsPara1} paragraph2={BackgroundDetailsPara2} link={BackgroundDetailsUrl} ResizeImage={BWImage} lowQualityImg={LowQualityBackground} btnText={"Remove Background"}/>
    </>
  )
}

export default BackgroundRemover