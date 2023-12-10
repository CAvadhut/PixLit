
const CarosolBackIcon = () => {

  const widthHeight = () =>{
    window.innerWidth > 3025
    if(window.innerWidth > 3025){
       return "80"
    }
    if(window.innerWidth <= 3024 && window.innerWidth >= 2500){
      return "70"
    }

    if(window.innerWidth < 2500 && window.innerWidth >= 2000){
      return "50"
    }

    if(window.innerWidth < 2000 && window.innerWidth >= 1800){
      return "40"
    }

    if(window.innerWidth < 1800 && window.innerWidth >= 1600){
      return "30"
    }

    if(window.innerWidth < 1600){
      return "30"
    }
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={widthHeight()}
      height={widthHeight()}
      viewBox="0 0 30 30"
    >
      <g id="carosal" transform="translate(3946.92 -1457) rotate(90)">
        <g
          id="Ellipse_50"
          data-name="Ellipse 50"
          transform="translate(1457 3916.92)"
          fill="none"
          stroke="#707070"
          strokeWidth="1"
        >
          <circle cx="15" cy="15" r="15" stroke="none" />
          <circle cx="15" cy="15" r="14.5" fill="none" />
        </g>
        <path
          id="Ellipse_50_-_Outline"
          data-name="Ellipse 50 - Outline"
          d="M14.96,1.2A13.767,13.767,0,0,0,9.6,27.642,13.767,13.767,0,0,0,20.317,2.278,13.676,13.676,0,0,0,14.96,1.2m0-1.2A14.96,14.96,0,1,1,0,14.96,14.96,14.96,0,0,1,14.96,0Z"
          transform="translate(1457 3917)"
          fill="#fefefe"
        />
        <path
          id="Icon_ionic-ios-arrow-forward"
          data-name="Icon ionic-ios-arrow-forward"
          d="M3.855,4.824.2,1.175A.687.687,0,0,1,.2.2.7.7,0,0,1,1.18.2L5.317,4.335a.688.688,0,0,1,.02.951L1.182,9.45a.69.69,0,0,1-.977-.974Z"
          transform="translate(1476.811 3929.039) rotate(90)"
          fill="#fefefe"
        />
      </g>
    </svg>
  );
};

export default CarosolBackIcon;
