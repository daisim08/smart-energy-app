import { useEffect, useState } from "react";
import { getData } from "../utils/storage";

const EcoMode = () => {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    const devices = getData("devices") || [];
    const highUsage = devices.filter((d) => d.watt * d.hours > 1000);

    const suggestions = highUsage.length
      ? highUsage.map((d) => ({
          name: d.name,
          tip: `Your ${d.name} consumes high power (${d.watt}W × ${d.hours}h). Try using it less or replace it with an energy-efficient model.`,
        }))
      : [{ name: "All Good", tip: "Your devices are energy efficient! 🌱" }];

    setTips(suggestions);
  }, []);

  return (
    <div className="p-8 ml-52 mt-16">
      <h2 className="text-2xl font-semibold mb-4">Eco Mode 🌱</h2>

      <div className="space-y-3">
        {tips.map((t, i) => (
          <div key={i} className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <h3 className="font-semibold text-green-700">{t.name}</h3>
            <p className="text-gray-700">{t.tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EcoMode;
