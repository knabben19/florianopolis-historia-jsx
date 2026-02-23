import { useState } from "react";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import MapSection from "./components/MapSection";
import "./App.css";

function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark" : "light"}>
      <button className="theme-toggle" onClick={() => setDark(!dark)}>
        Alternar Tema
      </button>

      <header>
        <h1>História de Florianópolis</h1>
      </header>

      <Timeline />
      <Gallery />
      <MapSection />
    </div>
  );
}

export default App;