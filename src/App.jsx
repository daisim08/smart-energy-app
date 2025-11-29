import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Devices from "./pages/Devices";
import MeterReadings from "./pages/MeterReadings";
import Dashboard from "./pages/Dashboard";
import Subsidy from "./pages/Subsidy";
import EcoMode from "./pages/EcoMode";
import CarbonCalculator from "./pages/CarbonCalculator";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Navbar stays fixed on top */}
        <Navbar />

        <div className="flex flex-1 pt-16">
          {/* Sidebar on the left */}
          <Sidebar />

          {/* Main content area */}
          <main className="flex-1 p-6 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/devices" element={<Devices />} />
              <Route path="/meter" element={<MeterReadings />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/subsidy" element={<Subsidy />} />
              <Route path="/ecomode" element={<EcoMode />} />
              <Route path="/carbon-calculator" element={<CarbonCalculator />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
