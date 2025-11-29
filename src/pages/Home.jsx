import { useEffect, useState } from "react";
import { getData } from "../utils/storage";

const tips = [
  "Turn off devices when not in use 🔌",
  "Use LED bulbs to save more energy 💡",
  "Unplug chargers when idle 🔋",
  "Use natural light during the day ☀️",
  "Switch to energy-efficient appliances 🌿",
];

const Home = () => {
  const [time, setTime] = useState(new Date());
  const [totalEnergy, setTotalEnergy] = useState(0);

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Calculate total energy used
    const readings = getData("meterReadings") || [];
    const total = readings.reduce((sum, r) => sum + Number(r.units), 0);
    setTotalEnergy(total);
  }, []);

  return (
    <div className="p-4 md:p-6 md:ml-52 min-h-screen bg-gradient-to-br from-green-50 to-white flex flex-col items-center justify-center text-center">
      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
        Welcome to Smart Energy Usage Simulator ⚡
      </h1>
      <p className="text-gray-500 mb-6 max-w-md">
        Manage devices, track power usage, calculate bills, and reduce your carbon footprint.
      </p>

      {/* Live Time */}
      <div className="bg-white p-4 rounded-2xl shadow-md w-72 sm:w-80 mb-4">
        <h3 className="text-lg font-semibold text-gray-700">Current Time 🕒</h3>
        <p className="text-xl font-bold text-green-700 mt-2">
          {time.toLocaleTimeString()}
        </p>
      </div>

      {/* Total Energy */}
      <div className="bg-white p-4 rounded-2xl shadow-md w-72 sm:w-80 mb-4">
        <h3 className="text-lg font-semibold text-gray-700">Total Energy Used ⚡</h3>
        <p className="text-2xl font-bold text-blue-500 mt-2">{totalEnergy} units</p>
      </div>

      {/* Static Energy Tip */}
      <div className="bg-green-100 text-green-800 p-4 rounded-2xl w-72 sm:w-80 shadow-md">
        <h3 className="font-semibold">Energy Tip 🌱</h3>
        <p className="text-sm mt-1 italic">{tips[0]}</p>
      </div>
    </div>
  );
};

export default Home;
