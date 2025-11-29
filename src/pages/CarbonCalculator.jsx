import { useEffect, useState } from "react";

const CarbonCalculator = () => {
  const [devices, setDevices] = useState([]);
  const [totalCarbon, setTotalCarbon] = useState(0);

  // Carbon factor — average 0.82 kg CO₂ per kWh
  const carbonFactor = 0.82;

  useEffect(() => {
    try {
      const stored = localStorage.getItem("devices");
      if (!stored) {
        setDevices([]);
        return;
      }

      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) {
        console.error("Invalid device data format");
        setDevices([]);
        return;
      }

      const withCarbon = parsed.map((device) => {
        const watt = Number(device.watt) || 0;
        const hours = Number(device.hours) || 0;
        const energyKWh = (watt * hours) / 1000;
        const carbon = energyKWh * carbonFactor;
        return { ...device, carbon: carbon.toFixed(2) };
      });

      setDevices(withCarbon);

      const total = withCarbon.reduce(
        (sum, d) => sum + parseFloat(d.carbon),
        0
      );
      setTotalCarbon(total.toFixed(2));
    } catch (err) {
      console.error("Error loading devices:", err);
      setDevices([]);
    }
  }, []);

  return (
    <div className="p-6 ml-52">
      <h2 className="text-2xl font-semibold mb-4">
        Carbon Footprint Calculator 🌍
      </h2>

      {devices.length === 0 ? (
        <p className="text-gray-600">
          No devices found. Please add devices first.
        </p>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="min-w-full border border-gray-300">
            <thead className="bg-green-100">
              <tr>
                <th className="p-2 border">Device</th>
                <th className="p-2 border">Power (W)</th>
                <th className="p-2 border">Hours/Day</th>
                <th className="p-2 border">CO₂ (kg/day)</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device, i) => (
                <tr key={i} className="hover:bg-green-50">
                  <td className="p-2 border">{device.name}</td>
                  <td className="p-2 border">{device.watt}</td>
                  <td className="p-2 border">{device.hours}</td>
                  <td className="p-2 border text-green-700 font-medium">
                    {device.carbon}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 p-3 text-lg font-semibold text-green-700 bg-green-50 rounded">
            🌱 Total Daily Carbon Emission: {totalCarbon} kg CO₂
          </div>
        </div>
      )}
    </div>
  );
};

export default CarbonCalculator;
