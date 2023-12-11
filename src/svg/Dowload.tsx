const Download = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      width="80%"
      height="80%"
      viewBox="0 0 200 200"
    >
      <defs>
        <filter
          id="Ellipse_4923"
          x="0"
          y="0"
          width="200"
          height="200"
          filterUnits="userSpaceOnUse"
        >
          <feOffset dy="22" input="SourceAlpha" />
          <feGaussianBlur stdDeviation="25" result="blur" />
          <feFlood floodColor="#c23373" floodOpacity="0.361" />
          <feComposite operator="in" in2="blur" />
          <feComposite in="SourceGraphic" />
        </filter>
      </defs>
      <g id="download" transform="translate(-1418 -2447)">
        <g
          transform="matrix(1, 0, 0, 1, 1418, 2447)"
          filter="url(#Ellipse_4923)"
        >
          <circle
            id="Ellipse_4923-2"
            data-name="Ellipse 4923"
            cx="25"
            cy="25"
            r="25"
            transform="translate(75 53)"
            fill="#c23373"
          />
        </g>
        <g
          id="Icon_feather-download"
          data-name="Icon feather-download"
          transform="translate(1508 2515)"
        >
          <path
            id="Path_72138"
            data-name="Path 72138"
            d="M20,29H6a3,3,0,0,1-3-3V22a1,1,0,1,1,2,0v4a1,1,0,0,0,1,1H20a1,1,0,0,0,1-1V22a1,1,0,1,1,2,0v4A3,3,0,0,1,20,29Z"
            transform="translate(-3 -9)"
            fill="#fefefe"
          />
          <path
            id="Path_72139"
            data-name="Path 72139"
            d="M15,20.5a1,1,0,0,1-.707-.293l-5-5a1,1,0,1,1,1.414-1.414L15,18.086l4.293-4.293a1,1,0,1,1,1.414,1.414l-5,5A1,1,0,0,1,15,20.5Z"
            transform="translate(-5 -6.5)"
            fill="#fefefe"
          />
          <path
            id="Path_72140"
            data-name="Path 72140"
            d="M17.5,17a1,1,0,0,1-1-1V4a1,1,0,1,1,2,0V16A1,1,0,0,1,17.5,17Z"
            transform="translate(-7.5 -3)"
            fill="#fefefe"
          />
        </g>
      </g>
    </svg>
  );
};

export default Download;
