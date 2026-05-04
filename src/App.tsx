import { useState } from "react";
import "./App.css";
import Addition from "./components/Addition";
import Calculator from "./components/Calculator";
import Api from "./components/Api";


type ScreenType = "home" | "addition" | "calculator" | "api";

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("home");

  const goBack = () => {
    setCurrentScreen("home");
  };

  if (currentScreen === "addition") {
    return <Addition goBack={goBack} />;
  }

  if (currentScreen === "calculator") {
    return <Calculator goBack={goBack} />;
  }

  if (currentScreen === "api") {
    return <Api goBack={goBack} />;
  }

  return (
    <div className="menu-principal">
      <h1>Main Menu</h1>
      <button onClick={() => setCurrentScreen("addition")}>Go to Addition</button>
      <br></br>
      <button onClick={() => setCurrentScreen("calculator")}>Go to Calculator</button>
      <br></br>
      <button onClick={() => setCurrentScreen("api")}>Go to API</button>
    </div>
  );
}

export default App;