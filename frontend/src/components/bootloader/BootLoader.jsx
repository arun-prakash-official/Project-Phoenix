import { useEffect, useState } from "react";
import bootSteps from "../../data/bootSteps";
import Logo from "./Logo";
import ProgressBar from "./ProgressBar";
import StatusText from "./StatusText";
import AICore from "./AICore";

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
      <AICore />
      <Logo />
      <StatusText message={currentStep.message} />
      <ProgressBar progress={progress} />
      <p className="mt-5 text-3xl font-bold text-white">
        {progress}%
      </p>
    </div>
  );
}

export default BootLoader;