import { useState, useEffect } from "react";
import { getData } from "../utils/storage";

const Subsidy = () => {
  const readings = getData("meterReadings");
  const [limit, setLimit] = useState(localStorage.getItem("limit") || "");
  const [bill, setBill] = useState(null);
  const [tariff, setTariff] = useState(localStorage.getItem("tariff") || 6);

  useEffect(() => {
    localStorage.setItem("limit", limit);
  }, [limit]);

  const handleCalculate = () => {
    const totalUnits = readings.reduce((sum, r) => sum + Number(r.units), 0);
    const free = Number(limit) || 0;
    const payableUnits = totalUnits > free ? totalUnits - free : 0;
    const amount = payableUnits * tariff;
    setBill({ totalUnits, free, payableUnits, amount });
  };

  return (
    <div className="p-8 ml-64 mt-16">
      <h2 className="text-2xl font-semibold mb-4">Subsidy Calculator 💰</h2>
      <div className="flex gap-2 mb-4">
        <input
          placeholder="Free unit limit"
          type="number"
          className="border p-2 rounded w-1/4"
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
        />
        <button onClick={handleCalculate} className="bg-blue-500 text-white px-4 rounded">
          Calculate
        </button>
      </div>

      {bill && (
        <div className="bg-green-50 p-4 rounded">
          <p>Total Units: {bill.totalUnits}</p>
          <p>Free Units: {bill.free}</p>
          <p>Payable Units: {bill.payableUnits}</p>
          <p className="font-bold text-lg">Total Bill: ₹{bill.amount.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
};

export default Subsidy;
