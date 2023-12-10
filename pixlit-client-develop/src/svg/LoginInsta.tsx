const LoginInsta = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      width={(window.innerWidth <= 1300 && window.innerWidth >= 1100) ? "35": window.innerWidth < 1100 ? "30" : "40"}
      height="40"
      viewBox="0 0 40 40"
    >
      <defs>
        <radialGradient
          id="radial-gradient"
          cx="0.372"
          cy="1.001"
          r="1.247"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stop-color="#fd5" />
          <stop offset="0.328" stop-color="#ff543f" />
          <stop offset="0.348" stop-color="#fc5245" />
          <stop offset="0.504" stop-color="#e64771" />
          <stop offset="0.643" stop-color="#d53e91" />
          <stop offset="0.761" stop-color="#cc39a4" />
          <stop offset="0.841" stop-color="#c837ab" />
        </radialGradient>
        <radialGradient
          id="radial-gradient-2"
          cx="0.161"
          cy="-0.012"
          r="0.828"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0" stop-color="#4168c9" />
          <stop offset="0.999" stop-color="#4168c9" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g id="insta" transform="translate(-254 -606)">
        <g
          id="Rectangle_242"
          data-name="Rectangle 242"
          transform="translate(254 606)"
          fill="none"
          stroke="#babcbe"
          strokeWidth="2"
        >
          <rect width="40" height="40" rx="8" stroke="none" />
          <rect x="1" y="1" width="38" height="38" rx="7" fill="none" />
        </g>
        <g id="icons8-instagram" transform="translate(259.154 611.154)">
          <path
            id="Path_11894"
            data-name="Path 11894"
            d="M19.772,23.692,9.937,23.7A3.946,3.946,0,0,1,6,19.772L5.99,9.937A3.946,3.946,0,0,1,9.92,6l9.834-.009a3.946,3.946,0,0,1,3.938,3.93l.009,9.834A3.945,3.945,0,0,1,19.772,23.692Z"
            fill="url(#radial-gradient)"
          />
          <path
            id="Path_11895"
            data-name="Path 11895"
            d="M19.772,23.692,9.937,23.7A3.946,3.946,0,0,1,6,19.772L5.99,9.937A3.946,3.946,0,0,1,9.92,6l9.834-.009a3.946,3.946,0,0,1,3.938,3.93l.009,9.834A3.945,3.945,0,0,1,19.772,23.692Z"
            fill="url(#radial-gradient-2)"
          />
          <path
            id="Path_11896"
            data-name="Path 11896"
            d="M20.442,23.884a3.442,3.442,0,1,1,3.442-3.442A3.446,3.446,0,0,1,20.442,23.884Zm0-5.9A2.459,2.459,0,1,0,22.9,20.442,2.461,2.461,0,0,0,20.442,17.983Z"
            transform="translate(-5.596 -5.596)"
            fill="#fff"
          />
          <circle
            id="Ellipse_563"
            data-name="Ellipse 563"
            cx="0.738"
            cy="0.738"
            r="0.738"
            transform="translate(17.796 10.42)"
            fill="#fff"
          />
          <path
            id="Path_11897"
            data-name="Path 11897"
            d="M20.343,23.785h-5.9A3.446,3.446,0,0,1,11,20.343v-5.9A3.446,3.446,0,0,1,14.442,11h5.9a3.446,3.446,0,0,1,3.442,3.442v5.9A3.446,3.446,0,0,1,20.343,23.785Zm-5.9-11.8a2.461,2.461,0,0,0-2.459,2.459v5.9A2.461,2.461,0,0,0,14.442,22.8h5.9A2.461,2.461,0,0,0,22.8,20.343v-5.9a2.461,2.461,0,0,0-2.459-2.459Z"
            transform="translate(-2.546 -2.546)"
            fill="#fff"
          />
        </g>
      </g>
    </svg>
  );
};

export default LoginInsta;
