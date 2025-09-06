
import React, { useEffect, useState } from "react";

const CountdownTimer = () => {
  const getRandomTime = () => {
    const min = 10; // in minutes
    const max = 30;
    return Math.floor(Math.random() * (max - min + 1) + min) * 60; // seconds
  };

  const [timeLeft, setTimeLeft] = useState(getRandomTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
     <>
      <p className="  bg-white text-gray-500 text-md font-mono text-center ">
        Sale ends in:{" "}
        <span style={{ color: "red" }}>{formatTime(timeLeft)}</span>
      </p>
    </>
  );
};

export default CountdownTimer;
