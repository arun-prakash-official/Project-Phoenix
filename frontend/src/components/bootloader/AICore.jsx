function AICore() {
  return (
    <div className="flex flex-col items-center">

      <div className="relative flex items-center justify-center">

        {/* Outer Ring */}

        <div
          className="
            absolute
            h-32
            w-32
            rounded-full
            border-2
            border-cyan-400
            animate-rotate
          "
        />

        {/* Middle Ring */}

        <div
          className="
            absolute
            h-24
            w-24
            rounded-full
            border
            border-cyan-300
            animate-pulse
          "
        />

        {/* Core */}

        <div
          className="
            h-16
            w-16
            rounded-full
            bg-cyan-400
            shadow-2xl
            shadow-cyan-500/80
            animate-pulse
          "
        />
      </div>

      <h2
        className="
          mt-10
          text-2xl
          font-black
          tracking-[0.4em]
          text-cyan-400
        "
      >
        AI CORE
      </h2>

      <p className="mt-2 text-slate-400">
        STATUS : ONLINE
      </p>

    </div>
  );
}

export default AICore;