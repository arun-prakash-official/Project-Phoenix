import missionStats from "../../data/missionStats";
import StatusCard from "./StatusCard";
import EnterSystem from "./EnterSystem";

function MissionControl() {
  return (
    <div className="
    min-h-screen
    bg-slate-950
    px-10
    py-20">

      <h1 className="mb-10 text-center text-5xl font-bold text-cyan-400">
        PHOENIX MISSION CONTROL
      </h1>
      <p className="mt-4 text-center text-xl text-slate-400">
    Building AI that solves real-world problems.
</p>
      <div
        className="
        mx-auto
        mt-20
        grid
        max-w-6xl
        grid-cols-1
        gap-8
        md:grid-cols-2">

        {missionStats.map((item) => (
          <StatusCard
            key={item.title}
            title={item.title}
            value={item.value}
          />
        ))}

      </div>
      <div
            className="
                mx-auto
                mt-16
                max-w-3xl
                rounded-2xl
                border
                border-cyan-500/20
                bg-slate-900/50
                p-10
                text-center
            "
        >
            <h2 className="text-2xl text-cyan-400">
                CURRENT MISSION
            </h2>

            <p className="mt-5 text-2xl italic text-slate-300">
                Building AI products that solve
                real-world problems.
            </p>
        </div>
        <div className="mt-10 flex justify-center">
            <EnterSystem />
        </div>

    </div>
  );
}

export default MissionControl;