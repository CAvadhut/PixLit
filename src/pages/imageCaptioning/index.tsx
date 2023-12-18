import React from 'react'
import FeatureDetails from '../../components/FeatureDetails/FeatureDetails'
import ImageCaption from '../../assets/images/image-captioning.png'
import { CaptioningDetailsHeading, CaptioningDetailsPara1, CaptioningDetailsPara2, CaptioningDetailsUrl } from '../../constants/constants';

interface IProps {

}

const Captioning:React.FC<IProps> = () => {
 
  return (
    <>
      <FeatureDetails heading={CaptioningDetailsHeading} paragraph1={CaptioningDetailsPara1} paragraph2={CaptioningDetailsPara2} link={CaptioningDetailsUrl} ResizeImage={ImageCaption}/>
    </>
  )
}

export default Captioning