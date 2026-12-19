function StatusCard({ title, value }) {
  return (
    <div
    className="
        rounded-2xl
        border
        border-cyan-500/20
        bg-slate-900/50
        p-8
        backdrop-blur-sm
        hover:-translate-y-1
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:border-cyan-400
        hover:shadow-2xl
        hover:shadow-cyan-500/20">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h2 className="mt-2 text-xl font-bold text-cyan-400">
        {value}
      </h2>

    </div>
  );
}

export default StatusCard;