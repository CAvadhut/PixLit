import React from "react";

interface IProps {
  iconIndex?: number | null;
  index?: number;
  saveConfirm?: boolean;
}

const FlipBack:React.FC<IProps> = ({iconIndex, index, saveConfirm}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      height={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      viewBox="0 0 51 51"
      style={{opacity:saveConfirm?"0.5" : "1", border:iconIndex === index ? "2px solid #c23373" : "", borderRadius:"50px", boxShadow: iconIndex === index ? "0 0 15px #c23373" : ""}}
    >
      <g id="flipback" transform="translate(-1362 -192)">
        <rect
          id="Rectangle_17459"
          data-name="Rectangle 17459"
          width="50"
          height="50"
          rx="25"
          transform="translate(1362.5 192.5)"
          fill="#f0f0f0"
          stroke="#d5d5d7"
          strokeWidth="1"
        />
        <path
          id="Icon_material-flip-to-back"
          data-name="Icon material-flip-to-back"
          d="M11.167,8.944H8.944v2.222h2.222Zm0,4.444H8.944v2.222h2.222Zm0-8.889A2.222,2.222,0,0,0,8.944,6.722h2.222Zm4.444,13.333H13.389v2.222h2.222ZM22.278,4.5V6.722H24.5A2.229,2.229,0,0,0,22.278,4.5Zm-6.667,0H13.389V6.722h2.222ZM11.167,20.056V17.833H8.944A2.222,2.222,0,0,0,11.167,20.056Zm11.111-4.444H24.5V13.389H22.278Zm0-4.444H24.5V8.944H22.278Zm0,8.889A2.229,2.229,0,0,0,24.5,17.833H22.278ZM6.722,8.944H4.5V22.278A2.222,2.222,0,0,0,6.722,24.5H20.056V22.278H6.722ZM17.833,6.722h2.222V4.5H17.833Zm0,13.333h2.222V17.833H17.833Z"
          transform="translate(1372.5 202.5)"
          fill="#5f5f5f"
        />
      </g>
    </svg>
  );
};

export default FlipBack;
