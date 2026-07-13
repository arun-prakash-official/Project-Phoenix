import { useState } from "react";
import BootLoader from "./components/bootloader/BootLoader";

function App() {

  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <BootLoader onComplete={() => setLoading(false)} />
      ) : (
        <h1 className="flex h-screen items-center justify-center bg-slate-950 text-6xl font-bold text-cyan-400">
          Welcome to Project Phoenix 🚀
        </h1>
      )}
    </>
  );
}

export default App;