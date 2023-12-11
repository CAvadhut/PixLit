import React from "react";

interface IProps {
  iconIndex?: number | null;
  index?: number;
  saveConfirm?: boolean;
}

const CropIcon:React.FC<IProps> = ({iconIndex, index, saveConfirm}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      height={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      viewBox="0 0 51 51"
      style={{opacity:saveConfirm?"0.5" : "1", border:iconIndex === index ? "2px solid #c23373" : "", borderRadius:"50px", boxShadow: iconIndex === index ? "0 0 15px #c23373" : ""}}
    >
      <g id="crop" transform="translate(-1299.5 -191.5)">
        <rect
          id="Rectangle_17458"
          data-name="Rectangle 17458"
          width="50"
          height="50"
          rx="25"
          transform="translate(1300 192)"
          fill="#f0f0f0"
          stroke="#d5d5d7"
          strokeWidth="1"
        />
        <path
          id="Icon_ionic-md-crop"
          data-name="Icon ionic-md-crop"
          d="M17.99,16.1h1.817V8.76A1.822,1.822,0,0,0,17.99,6.942H10.649V8.76H17.99ZM8.76,17.712V3.375H6.942V6.942H3.375V8.76H6.942v8.952A1.822,1.822,0,0,0,8.76,19.529H17.99v3.846h1.817V19.529h3.567V17.712Z"
          transform="translate(1311.625 203.625)"
          fill="#5f5f5f"
        />
      </g>
    </svg>
  );
};

export default CropIcon;
