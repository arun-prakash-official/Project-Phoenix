import { useState } from "react";
import BootLoader from "./components/bootloader/BootLoader";
import Playground from "./pages/Playground";

function App() {

  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <BootLoader onComplete={() => setLoading(false)} />
      ) : (
        
        <Playground/>
      )}
    </>
  );
}

export default App;