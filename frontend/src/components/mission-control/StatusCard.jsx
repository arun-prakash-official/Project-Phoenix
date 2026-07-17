function StatusCard({ title, value }) {
  return (
    <div className="rounded-xl border border-cyan-500/30 bg-slate-900 p-5">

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