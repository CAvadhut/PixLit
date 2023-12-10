import React from "react";

interface IProps {
  iconIndex: number | null;
  index: number;
  saveConfirm?: boolean;
}

const FlipFront:React.FC<IProps> = ({iconIndex, index, saveConfirm}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      height={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      viewBox="0 0 51 51"
      style={{opacity:saveConfirm?"0.5" : "1", border:iconIndex === index ? "2px solid #c23373" : "", borderRadius:"50px", boxShadow: iconIndex === index ? "0 0 15px #c23373" : ""}}
    >
      <g id="Flip-front" transform="translate(-1362 -192.5)">
        <rect
          id="Rectangle_17459"
          data-name="Rectangle 17459"
          width="50"
          height="50"
          rx="25"
          transform="translate(1362.5 193)"
          fill="#f0f0f0"
          stroke="#d5d5d7"
          strokeWidth="1"
        />
        <path
          id="Icon_material-flip-to-front"
          data-name="Icon material-flip-to-front"
          d="M4.5,15.611H6.722V13.389H4.5Zm0,4.444H6.722V17.833H4.5ZM6.722,24.5V22.278H4.5A2.222,2.222,0,0,0,6.722,24.5ZM4.5,11.167H6.722V8.944H4.5ZM17.833,24.5h2.222V22.278H17.833Zm4.444-20H11.167A2.222,2.222,0,0,0,8.944,6.722V17.833a2.222,2.222,0,0,0,2.222,2.222H22.278A2.229,2.229,0,0,0,24.5,17.833V6.722A2.229,2.229,0,0,0,22.278,4.5Zm0,13.333H11.167V6.722H22.278ZM13.389,24.5h2.222V22.278H13.389Zm-4.444,0h2.222V22.278H8.944Z"
          transform="translate(1373 203.5)"
          fill="#5f5f5f"
        />
      </g>
    </svg>
  );
};

export default FlipFront;
