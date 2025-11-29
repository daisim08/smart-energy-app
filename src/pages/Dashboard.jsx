import { useEffect, useState } from "react";
import { getData } from "../utils/storage";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

const COLORS = ["#4ade80", "#60a5fa", "#facc15", "#f87171", "#a78bfa"];

const Dashboard = () => {
  const [deviceData, setDeviceData] = useState([]);
  const [barData, setBarData] = useState([]);

  useEffect(() => {
    const devices = getData("devices") || [];
    const readings = getData("meterReadings") || [];

    // Pie chart: usage share by device (based on watt * hours)
    const pieData = devices.map((d) => ({
      name: d.name,
      value: d.watt * d.hours,
    }));

    // Bar chart: daily meter readings
    const bar = readings.map((r) => ({
      date: r.date,
      usage: Number(r.units),
    }));

    setDeviceData(pieData);
    setBarData(bar);
  }, []);

  return (
    <div className="p-4 md:p-6 md:ml-52">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 text-center md:text-left">
        Energy Dashboard 📊
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white p-4 rounded-2xl shadow-md w-full h-[350px] flex flex-col justify-center items-center">
          <h3 className="text-lg font-semibold mb-3 text-gray-700">
            Device Usage Share (%)
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(1)}%`
                }
                outerRadius="70%"
                fill="#8884d8"
                dataKey="value"
              >
                {deviceData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-4 rounded-2xl shadow-md w-full h-[350px] flex flex-col justify-center items-center">
          <h3 className="text-lg font-semibold mb-3 text-gray-700">
            Daily Energy Consumption (units)
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={barData}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="usage" fill="#4ade80" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
