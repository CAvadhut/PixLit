
const CloseLock = () => {

    const heightWidth = () => {
        if (window.innerWidth >= 1800 && window.innerWidth <= 2000) {
          return "24";
        }
    
        if (window.innerWidth > 2000 && window.innerWidth <= 2500) {
          return "28";
        }
    
        if (window.innerWidth > 2500) {
          return "34";
        }
    
        if (window.innerWidth < 1800 && window.innerWidth >= 1600) {
          return "22";
        }
        if (window.innerWidth < 1600 && window.innerWidth >= 1400) {
          return "20";
        }
    
        if (window.innerWidth < 1400 && window.innerWidth >= 1200) {
          return "18";
        }
    
        if (window.innerWidth < 1200 && window.innerWidth >= 1000) {
          return "16";
        }
    
        if (window.innerWidth < 1000 && window.innerWidth >= 800) {
          return "14";
        }
      };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={heightWidth()}
      height={heightWidth()}
      viewBox="0 0 24 24"
    >
      <g id="lock_close" transform="translate(2441 5533)">
        <path
          id="Icon_ionic-md-lock"
          data-name="Icon ionic-md-lock"
          d="M20.083,9.9h-.952V8A4.762,4.762,0,0,0,9.607,8V9.9H8.655a1.91,1.91,0,0,0-1.9,1.9V21.33a1.91,1.91,0,0,0,1.9,1.9H20.083a1.91,1.91,0,0,0,1.9-1.9V11.806A1.91,1.91,0,0,0,20.083,9.9Zm-5.714,8.667a1.9,1.9,0,1,1,1.9-1.9A1.91,1.91,0,0,1,14.369,18.568ZM17.322,9.9h-5.9V8a2.952,2.952,0,1,1,5.9,0Z"
          transform="translate(-2443.75 -5534.234)"
        />
        <rect
          id="Rectangle_17492"
          data-name="Rectangle 17492"
          width="24"
          height="24"
          transform="translate(-2441 -5533)"
          fill="none"
        />
      </g>
    </svg>
  );
};

export default CloseLock;
