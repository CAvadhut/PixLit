import {
  HomeBackground,
  SliderImageOne,
  SliderImageThree,
  SliderImageTwo,
  BlackWhiteOneA,
  BlackWhiteOneB,
  BlackWhiteOneC,
  BlackWhiteTwoA,
  BlackWhiteTwoB,
  BlackWhiteTwoC,
  ImgEnhancementOneA,
  ImgEnhancementOneB,
  ImgEnhancementOneC,
  ImgEnhancementTwoA,
  ImgEnhancementTwoB,
  ImgEnhancementTwoC,
  BackgroundRemoveOneA,
  BackgroundRemoveOneB,
  BackgroundRemoveOneC,
  BackgroundRemoveTwoA,
  BackgroundRemoveTwoB,
  BackgroundRemoveTwoC,
  BWImage,
  ResizeImage,
  EnhancementImage,
  LoginBackround,
  ProcessBackground,
  FeatureOneA,
  FeatureOneB,
  FeaturetwoA,
  FeatureTwoB,
} from "../../constants/constants";

const Loading = () => {
  const imgArr = [
    HomeBackground,
    SliderImageOne,
    SliderImageTwo,
    SliderImageThree,
    BlackWhiteOneA,
    BlackWhiteOneB,
    BlackWhiteOneC,
    BlackWhiteTwoA,
    BlackWhiteTwoB,
    BlackWhiteTwoC,
    ImgEnhancementOneA,
    ImgEnhancementOneB,
    ImgEnhancementOneC,
    ImgEnhancementTwoA,
    ImgEnhancementTwoB,
    ImgEnhancementTwoC,
    BackgroundRemoveOneA,
    BackgroundRemoveOneB,
    BackgroundRemoveOneC,
    BackgroundRemoveTwoA,
    BackgroundRemoveTwoB,
    BackgroundRemoveTwoC,
    BWImage,
    ResizeImage,
    EnhancementImage,
    LoginBackround,
    ProcessBackground,
    FeatureOneA,
    FeatureOneB,
    FeaturetwoA,
    FeatureTwoB,
  ];
  return (
    <div className="loading-container">
      <div style={{ display: "none" }}>
        {imgArr.map((item, index) => {
          return <img src={item} key={index} />;
        })}
      </div>
      {HomeBackground &&
      SliderImageOne &&
      SliderImageTwo &&
      SliderImageThree ? (
        <>
          <div className="loader"></div>
          <p className="hero-section-sub-heading">Loading...</p>
        </>
      ) : (
        <>
          <div className="loader"></div>
          <p className="hero-section-sub-heading">Loading...</p>
        </>
      )}
    </div>
  );
};

export default Loading;
