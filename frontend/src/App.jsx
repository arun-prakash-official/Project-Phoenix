import { useState } from "react";

import BootLoader from "./components/bootloader/BootLoader";
import MissionControl from "./components/mission-control/MissionControl";
import Portfolio from "./pages/Portfolio";

function App() {

  const [currentScreen, setCurrentScreen] =
    useState("bootloader");

  if (currentScreen === "bootloader") {
    return (
      <BootLoader
        onComplete={() =>
          setCurrentScreen("mission-control")
        }
      />
    );
  }

  if (currentScreen === "mission-control") {
    return (
      <MissionControl
        onEnterSystem={() =>
          setCurrentScreen("portfolio")
        }
      />
    );
  }

  return <Portfolio />;
}

export default App;