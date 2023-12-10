
const ArrowIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={window.innerWidth < 1000 ? "40" : window.innerWidth > 2500 ? "100" : "60"}
      height={window.innerWidth < 1000 ? "40" : window.innerWidth > 2500 ? "100" : "60"}
      viewBox="0 0 60 60"
    >
      <g id="arrow" transform="translate(-1723 -6032)">
        <path
          id="Icon_awesome-arrow-circle-up"
          data-name="Icon awesome-arrow-circle-up"
          d="M.563,30.562a30,30,0,1,1,30,30A29.995,29.995,0,0,1,.563,30.562Z"
          transform="translate(1722.438 6031.438)"
          fill="#c23373"
        />
        <path
          id="Icon_awesome-arrow-up"
          data-name="Icon awesome-arrow-up"
          d="M1.7,13.743l-.991-.991a1.067,1.067,0,0,1,0-1.513L9.385,2.561a1.067,1.067,0,0,1,1.513,0l8.673,8.673a1.067,1.067,0,0,1,0,1.513l-.991.991a1.073,1.073,0,0,1-1.531-.018l-5.12-5.374V21.175a1.069,1.069,0,0,1-1.071,1.071H9.43a1.069,1.069,0,0,1-1.071-1.071V8.346L3.234,13.725a1.065,1.065,0,0,1-1.531.018Z"
          transform="translate(1742.603 6049.753)"
          fill="#fefefe"
        />
      </g>
    </svg>
  );
};

export default ArrowIcon;
