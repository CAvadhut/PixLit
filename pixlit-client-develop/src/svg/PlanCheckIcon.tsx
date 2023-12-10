
function PlanCheckIcon() {
  const heightWidth = () =>{
   

    if(window.innerWidth >= 1800 && window.innerWidth <= 2000){
        return "40"
    }

    if(window.innerWidth > 2000 && window.innerWidth <= 2500){
        return "50"
    }

    if(window.innerWidth > 2500){
        return "60"
    }

    if(window.innerWidth < 1800 && window.innerWidth >= 1600){
        return "35"
    }
    if(window.innerWidth < 1600 && window.innerWidth >= 1400){
        return "30"
    }

    if(window.innerWidth < 1400 && window.innerWidth >= 1200){
        return "20"
    }

    if(window.innerWidth < 1200 && window.innerWidth >= 1000){
        return "15"
    }

    if(window.innerWidth < 1000 && window.innerWidth >= 800){
        return "14"
    }
  }
  return (
    <svg
      id="check"
      xmlns="http://www.w3.org/2000/svg"
      width={heightWidth()}
      height="26.001"
      viewBox="0 0 26 26.001"
    >
      <path
        id="Path_12036"
        data-name="Path 12036"
        d="M14.5,27.492q-.242,0-.485-.009A13,13,0,1,1,19.791,2.617a1.182,1.182,0,1,1-.962,2.159A10.636,10.636,0,0,0,5.577,20.28,10.636,10.636,0,0,0,25.136,14.5V13.41a1.182,1.182,0,1,1,2.364,0V14.5a13,13,0,0,1-13,12.994Z"
        transform="translate(-1.5 -1.49)"
        fill="#22201e"
      />
      <path
        id="Path_12037"
        data-name="Path 12037"
        d="M17.13,19.9a1.283,1.283,0,0,1-.907-.376L12.376,15.68a1.283,1.283,0,0,1,1.814-1.814l2.94,2.94L29.049,4.876a1.283,1.283,0,0,1,1.815,1.813L18.038,19.528a1.283,1.283,0,0,1-.907.376Z"
        transform="translate(-5.239 -1.927)"
        fill="#22201e"
      />
    </svg>
  );
}

export default PlanCheckIcon;
