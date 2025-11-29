import { useState, useEffect } from "react";
import { getData, setData } from "../utils/storage";

const Devices = () => {
  const [devices, setDevices] = useState(getData("devices"));
  const [name, setName] = useState("");
  const [watt, setWatt] = useState("");
  const [hours, setHours] = useState("");

  const handleAdd = () => {
    if (!name || !watt || !hours) return alert("Please fill all fields!");
    const newDevice = { id: Date.now(), name, watt: Number(watt), hours: Number(hours) };
    const updated = [...devices, newDevice];
    setDevices(updated);
    setData("devices", updated);
    setName(""); setWatt(""); setHours("");
  };

  const handleDelete = (id) => {
    const updated = devices.filter((d) => d.id !== id);
    setDevices(updated);
    setData("devices", updated);
  };

  return (
    <div className="p-6 ml-52 pt-20">
      <h2 className="text-2xl font-semibold mb-4">Devices⚡</h2>
      <div className="flex gap-2 mb-4">
        <input placeholder="Device Name" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 rounded w-40" />
        <input placeholder="Watt" type="number" value={watt} onChange={(e) => setWatt(e.target.value)} className="border p-2 rounded w-24" />
        <input placeholder="Hours/Day" type="number" value={hours} onChange={(e) => setHours(e.target.value)} className="border p-2 rounded w-24" />
        <button onClick={handleAdd} className="bg-green-600 text-white px-4 rounded">Add</button>
      </div>

      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-green-600 text-white">
            <th className="p-2">Name</th>
            <th className="p-2">Watt</th>
            <th className="p-2">Hours</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((d) => (
            <tr key={d.id} className="text-center border-t">
              <td>{d.name}</td>
              <td>{d.watt}</td>
              <td>{d.hours}</td>
              <td>
                <button onClick={() => handleDelete(d.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Devices;
