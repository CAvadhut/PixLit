import React, { useState } from 'react'
import ImageProcess from '../../components/ImageProcess'
import { ImageCaptioningHeading, ImageCaptioningPara } from '../../constants/constants';

interface IProps {

}

const CaptioningDetails:React.FC<IProps> = () => {
  const [image, setImage] = useState<string | ArrayBuffer | null>(null);

  return (
    <>
      <ImageProcess image={image} setImage={setImage} heading={ImageCaptioningHeading} paragraph={ImageCaptioningPara} />
    </>
  )
}

export default CaptioningDetails