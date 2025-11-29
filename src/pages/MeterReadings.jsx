import { useState } from "react";
import { getData, setData } from "../utils/storage";

const MeterReadings = () => {
  const [date, setDate] = useState("");
  const [units, setUnits] = useState("");
  const [readings, setReadings] = useState(getData("meterReadings") || []);

  const handleAddReading = () => {
    if (!date || !units) {
      alert("Please fill all fields!");
      return;
    }

    const newReading = { date, units: Number(units) };
    const updated = [...readings, newReading];
    setData("meterReadings", updated);
    setReadings(updated);
    setDate("");
    setUnits("");
  };

  const handleDelete = (index) => {
    const updated = readings.filter((_, i) => i !== index);
    setData("meterReadings", updated);
    setReadings(updated);
  };

  return (
    <div className="p-8 ml-64 mt-16">
      <h2 className="text-2xl font-semibold mb-4">Meter Readings ⚡</h2>

      <div className="flex flex-wrap gap-2 mb-4">
        <input
          type="date"
          className="border p-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="number"
          placeholder="Units"
          className="border p-2 rounded"
          value={units}
          onChange={(e) => setUnits(e.target.value)}
        />
        <button
          onClick={handleAddReading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Previous Readings</h3>

        {readings.length > 0 ? (
          <table className="w-full border text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-3 py-2 text-left">Date</th>
                <th className="border px-3 py-2 text-left">Units</th>
                <th className="border px-3 py-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {readings.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">{r.date}</td>
                  <td className="border px-3 py-2">{r.units}</td>
                  <td className="border px-3 py-2 text-center">
                    <button
                      onClick={() => handleDelete(i)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No readings added yet.</p>
        )}
      </div>
    </div>
  );
};

export default MeterReadings;
