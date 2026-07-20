import { useState } from "react";

import "./App.css";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Cases from "./components/Cases";
import Officers from "./components/Officers";
import Victims from "./components/Victims";
import Criminals from "./components/Criminals";
import Stations from "./components/Stations";
import CrimeTypes from "./components/CrimeTypes";

function App() {

  const [page, setPage] = useState("dashboard");

  const renderPage = () => {

    switch (page) {

      case "dashboard":
        return <Dashboard />;

      case "cases":
        return <Cases />;

      case "officers":
        return <Officers />;

      case "victims":
        return <Victims />;

      case "criminals":
        return <Criminals />;

      case "stations":
        return <Stations />;

      case "crime":
        return <CrimeTypes />;

      default:
        return <Dashboard />;
    }

  };

  return (
    <div className="container">

      <Sidebar
        page={page}
        setPage={setPage}
      />

      <div className="content">
        {renderPage()}
      </div>

    </div>
  );
}

export default App;