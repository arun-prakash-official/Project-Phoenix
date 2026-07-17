import missionStats from "../../data/missionStats";
import StatusCard from "./StatusCard";

function MissionControl() {
  return (
    <div className="min-h-screen bg-slate-950 p-10">

      <h1 className="mb-10 text-center text-5xl font-bold text-cyan-400">
        PHOENIX MISSION CONTROL
      </h1>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {missionStats.map((item) => (
          <StatusCard
            key={item.title}
            title={item.title}
            value={item.value}
          />
        ))}

      </div>

    </div>
  );
}

export default MissionControl;