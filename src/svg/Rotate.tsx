import React from "react";

interface IProps {
  iconIndex?: number | null;
  index?: number;
  saveConfirm?: boolean;
}

const Rotate: React.FC<IProps> = ({ iconIndex, index, saveConfirm }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={
        window.innerWidth <= 1300 && window.innerWidth >= 1100
          ? "35"
          : window.innerWidth < 1100
          ? "30"
          : "51"
      }
      height={
        window.innerWidth <= 1300 && window.innerWidth >= 1100
          ? "35"
          : window.innerWidth < 1100
          ? "30"
          : "51"
      }
      style={{
        opacity: saveConfirm ? "0.5" : "1",
        border: iconIndex === index ? "2px solid #c23373" : "",
        borderRadius: "50px",
        boxShadow: iconIndex === index ? "0 0 15px #c23373" : "",
      }}
      viewBox="0 0 51 51"
    >
      <g id="rotate" transform="translate(0.5 0.5)">
        <g id="Rotate-2" data-name="Rotate">
          <g id="Group_51818" data-name="Group 51818">
            <rect
              id="Rectangle_17459"
              data-name="Rectangle 17459"
              width="50"
              height="50"
              rx="25"
              fill="#f0f0f0"
              stroke="#d5d5d7"
              stroke-width="1"
            />
          </g>
        </g>
        <path
          id="Icon_material-rotate-90-degrees-ccw"
          data-name="Icon material-rotate-90-degrees-ccw"
          d="M15.078,6.46l6.1,6.111-6.111,6.1-6.111-6.1Zm3.437,6.111L15.07,9.125l-3.437,3.446,3.445,3.447ZM3.76,6.677A8.427,8.427,0,0,1,9.749,4.191V1.14l3.992,3.992L9.749,9.124V6.074a6.591,6.591,0,1,0,2.674,12.608l1.4,1.4A8.468,8.468,0,0,1,3.76,6.677Z"
          transform="translate(13.82 13.86)"
          fill="#5f5f5f"
        />
      </g>
    </svg>
  );
};

export default Rotate;
