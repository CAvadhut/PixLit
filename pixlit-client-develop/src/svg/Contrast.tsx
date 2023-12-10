import React from "react";

interface IProps {
  iconIndex?: number | null;
  index?: number;
  saveConfirm?: boolean;
}

const Contrast:React.FC<IProps> = ({iconIndex, index, saveConfirm}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      height={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      viewBox="0 0 51 51"
      style={{opacity:saveConfirm?"0.5" : "1", border:iconIndex === index ? "2px solid #c23373" : "", borderRadius:"50px", boxShadow: iconIndex === index ? "0 0 15px #c23373" : ""}}
    >
      <g id="Contrast" transform="translate(-1362 -192)">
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
          id="Icon_metro-contrast"
          data-name="Icon metro-contrast"
          d="M12.571,1.928a10,10,0,1,0,10,10,10,10,0,0,0-10-10Zm-7.5,10a7.5,7.5,0,0,1,7.5-7.5v15A7.5,7.5,0,0,1,5.071,11.928Z"
          transform="translate(1374.93 205.572)"
          fill="#5f5f5f"
        />
      </g>
    </svg>
  );
};

export default Contrast;
