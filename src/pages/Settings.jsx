import { exportCSV, clearData } from "../utils/storage";
import { useState } from "react";

const Settings = () => {
  const [tariff, setTariff] = useState(localStorage.getItem("tariff") || 6);

  const handleSaveTariff = () => {
    localStorage.setItem("tariff", tariff);
    alert("Tariff updated!");
  };

  return (
    <div className="p-8 ml-64 mt-16 space-y-6">
      <h2 className="text-2xl font-semibold mb-4">Settings ⚙️</h2>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Tariff Rate (₹/unit)</h3>
        <div className="flex gap-2">
          <input
            type="number"
            className="border p-2 rounded w-32"
            value={tariff}
            onChange={(e) => setTariff(e.target.value)}
          />
          <button onClick={handleSaveTariff} className="bg-blue-500 text-white px-3 rounded">
            Save
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow space-y-2">
        <h3 className="font-semibold">Data Controls</h3>
        <button onClick={() => clearData("devices")} className="bg-red-500 text-white px-3 py-1 rounded">
          Clear Devices
        </button>
        <button onClick={() => clearData("meterReadings")} className="bg-red-500 text-white px-3 py-1 rounded ml-2">
          Clear Meter Readings
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow space-y-2">
        <h3 className="font-semibold">Export Data (CSV)</h3>
        <button onClick={() => exportCSV("devices", "devices.csv")} className="bg-green-500 text-white px-3 py-1 rounded">
          Export Devices
        </button>
        <button onClick={() => exportCSV("meterReadings", "meter_readings.csv")} className="bg-green-500 text-white px-3 py-1 rounded ml-2">
          Export Meter Readings
        </button>
      </div>
    </div>
  );
};

export default Settings;
