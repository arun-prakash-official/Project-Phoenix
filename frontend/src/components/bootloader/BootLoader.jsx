import { useEffect, useState } from "react";
import bootSteps from "../../data/bootSteps";

function BootLoader({ onComplete }) {

  const [progress, setProgress] = useState(0);
  
  const stepIndex = Math.min(
    Math.floor((progress / 100) * bootSteps.length),
    bootSteps.length - 1
  );

  const currentStep = bootSteps[stepIndex];

  useEffect(() => {

    const interval = setInterval(() => {

      setProgress((prev) => {

        if (prev >= 100) {

          clearInterval(interval);

          setTimeout(() => {

            onComplete();

          }, 600);

          return 100;

        }

        return prev + 1;

      });

    }, 35);

    return () => clearInterval(interval);

  }, [onComplete]);

  return (

    <div className="flex h-screen flex-col items-center justify-center bg-[#060B16]">

      <h1 className="mb-6 text-6xl font-bold text-cyan-400">

        PROJECT PHOENIX

      </h1>

      <p className="mb-6 text-xl text-slate-400">
        {currentStep.message}
      </p>

      <div className="h-3 w-96 overflow-hidden rounded-full bg-slate-800">

        <div
          className="h-full bg-cyan-400 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />

      </div>

      <p className="mt-5 text-3xl font-bold text-white">

        {progress}%

      </p>

    </div>

  );

}

export default BootLoader;