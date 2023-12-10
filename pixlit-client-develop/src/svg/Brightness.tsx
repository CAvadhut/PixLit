import React from "react";

interface IProps {
  iconIndex?: number | null;
  index?: number;
  saveConfirm?: boolean;
}

const Brightness:React.FC<IProps> = ({iconIndex, index, saveConfirm}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      height={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "51"}
      viewBox="0 0 51 51"
      style={{opacity:saveConfirm?"0.5" : "1", border:iconIndex === index ? "2px solid #c23373" : "", borderRadius:"50px", boxShadow: iconIndex === index ? "0 0 15px #c23373" : ""}}
    >
      <g id="brightness" transform="translate(-1461.5 -192.5)">
        <g
          id="Brightness-2"
          data-name="Brightness"
          transform="translate(99.5 0.5)"
        >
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
        </g>
        <path
          id="Icon_metro-brightness"
          data-name="Icon metro-brightness"
          d="M12.571,6.928a5,5,0,1,0,5,5A5,5,0,0,0,12.571,6.928Zm0,8.125V8.8a3.125,3.125,0,0,1,0,6.25Zm0,3.125a1.25,1.25,0,0,1,1.25,1.25v1.25a1.25,1.25,0,1,1-2.5,0v-1.25a1.25,1.25,0,0,1,1.25-1.25Zm0-12.5a1.25,1.25,0,0,1-1.25-1.25V3.178a1.25,1.25,0,1,1,2.5,0v1.25A1.25,1.25,0,0,1,12.571,5.678Zm8.75,5a1.25,1.25,0,0,1,0,2.5h-1.25a1.25,1.25,0,1,1,0-2.5Zm-15,1.25a1.25,1.25,0,0,1-1.25,1.25H3.821a1.25,1.25,0,0,1,0-2.5h1.25A1.25,1.25,0,0,1,6.321,11.928Zm12.437,4.419.884.884A1.25,1.25,0,0,1,17.874,19l-.884-.884a1.25,1.25,0,0,1,1.768-1.768ZM6.384,7.509,5.5,6.625A1.25,1.25,0,0,1,7.267,4.857l.884.884A1.25,1.25,0,0,1,6.384,7.509Zm12.374,0A1.25,1.25,0,0,1,16.99,5.741l.884-.884a1.25,1.25,0,1,1,1.768,1.768ZM6.384,16.347a1.25,1.25,0,0,1,1.768,1.768L7.267,19A1.25,1.25,0,0,1,5.5,17.231Z"
          transform="translate(1474.429 206.072)"
          fill="#5f5f5f"
        />
      </g>
    </svg>
  );
};

export default Brightness;
