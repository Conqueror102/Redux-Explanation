import React, { useState } from "react";

const applianceCategories = [
  {
    category: "Kitchen",
    items: [
      { name: "Refrigerator", power: 150, surge: 1200, hours: 24, essential: true },
      { name: "Microwave Oven", power: 1200, surge: 2000, hours: 0.5, essential: false },
      { name: "Electric Kettle", power: 1500, surge: 0, hours: 0.3, essential: false },
      { name: "Blender", power: 400, surge: 1000, hours: 0.2, essential: false },
      { name: "Rice Cooker", power: 700, surge: 0, hours: 1, essential: false }
    ]
  },
  {
    category: "Living Room",
    items: [
      { name: "LED TV (32\")", power: 50, surge: 0, hours: 5, essential: false },
      { name: "WiFi Router", power: 10, surge: 0, hours: 24, essential: true },
      { name: "Ceiling Fan", power: 75, surge: 150, hours: 12, essential: true }
    ]
  },
  {
    category: "Laundry",
    items: [
      { name: "Washing Machine", power: 600, surge: 1200, hours: 1, essential: false },
      { name: "Electric Iron", power: 1500, surge: 0, hours: 0.5, essential: false }
    ]
  },
  {
    category: "Cooling",
    items: [
      { name: "Air Conditioner (1 Ton)", power: 1000, surge: 2500, hours: 8, essential: false },
      { name: "Water Pump", power: 800, surge: 1500, hours: 1, essential: true }
    ]
  }
];

const sunHoursByRegion = {
  North: 5.5,
  MiddleBelt: 5.0,
  South: 4.5
};

function getInverterRecommendation(totalW, peakW) {
  const requiredContinuous = totalW * 1.25;
  const requiredSurge = peakW;

  return {
    minInverterSizeKW: Math.ceil(requiredContinuous / 1000),
    minSurgeCapacityKW: Math.ceil(requiredSurge / 1000),
    message: `You need an inverter of at least ${Math.ceil(requiredContinuous)}W (≈ ${Math.ceil(requiredContinuous / 1000)}kW) and surge capacity of ${Math.ceil(requiredSurge)}W (≈ ${Math.ceil(requiredSurge / 1000)}kW).`
  };
}

export default function GeneralInverterRecommender() {
  const [selectedCategory, setSelectedCategory] = useState("Kitchen");
  const [selectedAppliances, setSelectedAppliances] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState("South");

  const handleSelectAppliance = (item) => {
    const found = selectedAppliances.find(ap => ap.name === item.name);
    if (!found) {
      setSelectedAppliances([...selectedAppliances, { ...item, quantity: 1 }]);
    } else {
      setSelectedAppliances(selectedAppliances.map(ap =>
        ap.name === item.name ? { ...ap, quantity: ap.quantity + 1 } : ap
      ));
    }
  };

  const updateApplianceHours = (name, hours) => {
    setSelectedAppliances(selectedAppliances.map(ap =>
      ap.name === name ? { ...ap, hours: Number(hours) } : ap
    ));
  };

  const updateApplianceQuantity = (name, quantity) => {
    setSelectedAppliances(selectedAppliances.map(ap =>
      ap.name === name ? { ...ap, quantity: Number(quantity) } : ap
    ));
  };

  const calculateRecommendation = () => {
    const totalWh = selectedAppliances.reduce((sum, item) =>
      sum + item.power * (item.hours || 0) * (item.quantity || 1), 0);

    const totalW = selectedAppliances.reduce((sum, item) =>
      sum + item.power * (item.quantity || 1), 0);

    const peakW = selectedAppliances.reduce((max, item) =>
      Math.max(max, (item.power + (item.surge || 0)) * (item.quantity || 1)), 0);

    const recommendedBatteryKWh = (totalWh / 1000) * 1.2;
    const panelCount = Math.ceil(totalWh / (300 * sunHoursByRegion[selectedRegion]));
    const inverter = getInverterRecommendation(totalW, peakW);

    return {
      totalW,
      totalWh,
      peakW,
      recommendedBatteryKWh: recommendedBatteryKWh.toFixed(1),
      panelCount,
      inverter
    };
  };

  const recommendation = calculateRecommendation();

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Solar System Estimator</h1>

      {/* Region Selection */}
      <div className="flex gap-4 mb-4">
        {Object.keys(sunHoursByRegion).map(region => (
          <button
            key={region}
            className={`px-3 py-1 rounded ${selectedRegion === region ? "bg-blue-500 text-white" : "bg-gray-200"}`}
            onClick={() => setSelectedRegion(region)}
          >
            {region}
          </button>
        ))}
      </div>

      {/* Appliance Category Tabs */}
      <div className="flex gap-4 mb-4">
        {applianceCategories.map((cat) => (
          <button
            key={cat.category}
            className={`px-3 py-1 rounded ${selectedCategory === cat.category ? "bg-blue-600 text-white" : "bg-gray-200"}`}
            onClick={() => setSelectedCategory(cat.category)}
          >
            {cat.category}
          </button>
        ))}
      </div>

      {/* Appliance Selector */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {applianceCategories.find((c) => c.category === selectedCategory).items.map((item) => (
          <div
            key={item.name}
            className="border p-3 rounded hover:bg-gray-50 cursor-pointer"
            onClick={() => handleSelectAppliance(item)}
          >
            <div className="font-semibold">{item.name}</div>
            <div className="text-sm text-gray-600">{item.power}W, Surge: {item.surge}W</div>
            <div className="text-sm text-gray-400">Default usage: {item.hours}h/day</div>
          </div>
        ))}
      </div>

      {/* Selected Appliance Adjustments */}
      {selectedAppliances.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Selected Appliances</h2>
          {selectedAppliances.map((ap) => (
            <div key={ap.name} className="mb-2 flex flex-col gap-1">
              <span className="font-medium">{ap.name} (x{ap.quantity})</span>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={ap.hours}
                  onChange={(e) => updateApplianceHours(ap.name, e.target.value)}
                  className="w-28 border rounded px-2 py-1"
                  min="0"
                  step="0.5"
                />
                <label className="text-sm">hours/day</label>
                <input
                  type="number"
                  value={ap.quantity}
                  onChange={(e) => updateApplianceQuantity(ap.name, e.target.value)}
                  className="w-24 border rounded px-2 py-1"
                  min="1"
                />
                <label className="text-sm">quantity</label>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Final Recommendation */}
      <div className="bg-green-50 p-4 rounded">
        <h2 className="text-xl font-semibold mb-2">Recommended System</h2>
        <p><strong>Total Load:</strong> {recommendation.totalW} W</p>
        <p><strong>Peak Load (Surge):</strong> {recommendation.peakW} W</p>
        <p><strong>Daily Energy:</strong> {recommendation.totalWh} Wh/day</p>
        <p><strong>Battery Size:</strong> {recommendation.recommendedBatteryKWh} kWh</p>
        <p><strong>Solar Panel Count:</strong> {recommendation.panelCount} x 300W</p>
        <p><strong>Inverter:</strong> {recommendation.inverter.message}</p>

        <div className="mt-4">
          <h3 className="font-semibold">Recommended Products:</h3>
          <p className="text-sm italic text-gray-500">Product listing will be shown here in the future.</p>
        </div>
      </div>

      <button
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={() => alert("Summary will be downloadable in future versions")}
      >
        Download Summary
      </button>
    </div>
  );
}
