import { useEffect, useState } from "react";

function BootLoader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        return prev + 1;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-[#060B16] text-white">
      <h1 className="mb-6 text-6xl font-bold text-cyan-400">
        Project Phoenix
      </h1>

      <p className="mb-4 text-xl text-slate-300">
        Initializing...
      </p>

      <p className="text-4xl font-bold">
        {progress}%
      </p>
    </div>
  );
}

export default BootLoader;