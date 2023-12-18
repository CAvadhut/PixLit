import React, { useEffect, useState } from "react";

interface Iprops {
  otpMsg: string;
  timer: boolean;
  setIsTimerRunning: (timer: boolean) => void;
}

const Timer: React.FC<Iprops> = ({ otpMsg, timer, setIsTimerRunning }) => {
  const [minutes, setMinutes] = useState<number>(1);
  const [seconds, setSeconds] = useState<number>(59);

  useEffect(() => {
    if (timer) {
      setMinutes(1);
      setSeconds(59);
      setIsTimerRunning(false);
    }
  }, [timer, setIsTimerRunning]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }

      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(interval);
        } else {
          setSeconds(59);
          setMinutes(minutes - 1);
        }
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [seconds]);

  return (
    <>
      {seconds > 0 || minutes > 0 ? (
        <>
          <p className="otp-txt">{otpMsg}</p>
          <p>
            Time Remaining: {minutes < 10 ? `0${minutes}` : minutes}:
            {seconds < 10 ? `0${seconds}` : seconds}
          </p>
        </>
      ) : (
        <p>Time Out, Please Resend OTP</p>
      )}
    </>
  );
};

export default Timer;
