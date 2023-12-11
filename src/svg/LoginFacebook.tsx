const LoginFacebook = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={
        window.innerWidth <= 1300 && window.innerWidth >= 1100
          ? "35"
          : window.innerWidth < 1100
          ? "30"
          : "40"
      }
      height="40"
      viewBox="0 0 40 40"
    >
      <g id="ic_facebook" transform="translate(-20.001)">
        <g id="Group_180" data-name="Group 180" transform="translate(15.001)">
          <g
            id="Rectangle_242"
            data-name="Rectangle 242"
            transform="translate(5)"
            fill="none"
            stroke="#babcbe"
            strokeWidth="2"
          >
            <rect width="40" height="40" rx="8" stroke="none" />
            <rect x="1" y="1" width="38" height="38" rx="7" fill="none" />
          </g>
        </g>
        <g id="_733605" data-name="733605" transform="translate(36 12)">
          <g id="Group_182" data-name="Group 182">
            <path
              id="Path_127"
              data-name="Path 127"
              d="M133,5.5v-2a1,1,0,0,1,1-1h1V0h-2a3,3,0,0,0-3,3V5.5h-2V8h2v8h3V8h2l1-2.5Z"
              transform="translate(-128)"
              fill="#3b5998"
            />
          </g>
        </g>
      </g>
    </svg>
  );
};

export default LoginFacebook;
