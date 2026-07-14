function ProgressBar({ progress }) {
  return (
    <div className="mt-10 w-96">

      <div className="mb-2 flex justify-between">

        <span className="text-slate-400">
          AI Core
        </span>

        <span className="text-cyan-400">
          {progress}%
        </span>

      </div>

      <div className="h-3 overflow-hidden rounded-full bg-slate-800">

        <div
          className="h-full rounded-full bg-cyan-400 transition-all duration-100"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>
  );
}

export default ProgressBar;