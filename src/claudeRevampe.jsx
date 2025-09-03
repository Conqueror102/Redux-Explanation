import { useState, useEffect } from 'react';

export default function SolarSystemCalculator() {
  const [appliances, setAppliances] = useState([
    { name: 'Refrigerator', watts: 150, hoursPerDay: 24, quantity: 1, surge: 600 },
    { name: 'LED Lights', watts: 10, hoursPerDay: 5, quantity: 6, surge: 0 },
    { name: 'TV', watts: 100, hoursPerDay: 4, quantity: 1, surge: 0 },
    { name: 'Laptop', watts: 65, hoursPerDay: 6, quantity: 1, surge: 0 },
    { name: 'Ceiling Fan', watts: 75, hoursPerDay: 8, quantity: 2, surge: 150 },
    { name: 'Router/Modem', watts: 15, hoursPerDay: 24, quantity: 1, surge: 0 },
    { name: 'Water Pump', watts: 500, hoursPerDay: 1, quantity: 1, surge: 1500 },
  ]);

  const [newAppliance, setNewAppliance] = useState({
    name: '',
    watts: 0,
    hoursPerDay: 0,
    quantity: 1,
    surge: 0,
  });

  // System summary calculations
  const [totalLoad, setTotalLoad] = useState(0);
  const [peakLoad, setPeakLoad] = useState(0);
  const [dailyEnergy, setDailyEnergy] = useState(0);
  const [batterySize, setBatterySize] = useState(0);
  const [solarPanels, setSolarPanels] = useState(0);
  const [inverterSize, setInverterSize] = useState(0);

  // Calculate system requirements whenever appliances change
  useEffect(() => {
    // Calculate total watts and surge
    const totalWatts = appliances.reduce((sum, item) => sum + (item.watts * item.quantity), 0);
    const totalSurge = appliances.reduce((sum, item) => sum + (item.surge * item.quantity), 0);
    const maxSurge = Math.max(totalWatts + totalSurge, totalWatts * 1.25);
    
    // Calculate daily energy usage (Wh/day)
    const dailyWh = appliances.reduce((sum, item) => 
      sum + (item.watts * item.hoursPerDay * item.quantity), 0);
    
    // Calculate battery requirements (with 2 days autonomy and 50% DoD)
    const batteryKWh = (dailyWh * 2) / 0.5 / 1000;
    
    // Calculate solar panel requirements (assuming 5 peak sun hours)
    const panelCount = Math.ceil(dailyWh / (300 * 5));
    
    // Calculate inverter size (125% of load)
    const inverterW = Math.max(totalWatts * 1.25, 1500);
    
    setTotalLoad(totalWatts);
    setPeakLoad(Math.round(maxSurge));
    setDailyEnergy(dailyWh);
    setBatterySize(batteryKWh);
    setSolarPanels(panelCount);
    setInverterSize(inverterW);
  }, [appliances]);

  const handleAddAppliance = () => {
    if (newAppliance.name && newAppliance.watts > 0) {
      setAppliances([...appliances, newAppliance]);
      setNewAppliance({
        name: '',
        watts: 0,
        hoursPerDay: 0,
        quantity: 1,
        surge: 0,
      });
    }
  };

  const handleRemoveAppliance = (index) => {
    setAppliances(appliances.filter((_, i) => i !== index));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAppliance({
      ...newAppliance,
      [name]: name === 'name' ? value : Number(value),
    });
  };

  // Display recommended solar system components
  const getRecommendedSystem = () => {
    // In a real app, this would reference actual product specifications
    return {
      battery: {
        type: batterySize <= 5 ? "Lithium Iron Phosphate" : "Lithium Ion",
        capacity: `${batterySize.toFixed(1)} kWh`,
        voltage: "48V",
      },
      solar: {
        panelCount: solarPanels,
        wattage: "300W",
        totalPower: `${solarPanels * 300}W`,
      },
      inverter: {
        power: `${Math.ceil(inverterSize / 500) * 500}W`,
        type: "Pure Sine Wave",
        surge: `${Math.ceil(peakLoad / 1000)}kW peak`,
      }
    };
  };

  const recommendedSystem = getRecommendedSystem();

  return (
    <div className="max-w-4xl mx-auto p-4 bg-gray-50 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-center mb-6">Off-Grid Solar System Calculator</h1>
      
      {/* System Summary Section */}
      <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-200">
        <h2 className="text-xl font-semibold mb-2 text-blue-800">System Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-3 rounded shadow">
            <p className="font-bold">Total Load: {totalLoad} W</p>
            <p className="font-bold">Peak Load (Surge): {peakLoad} W</p>
            <p className="font-bold">Daily Energy: {dailyEnergy} Wh/day</p>
          </div>
          <div className="bg-white p-3 rounded shadow">
            <p className="font-bold">Battery Size: {batterySize.toFixed(1)} kWh</p>
            <p className="font-bold">Solar Panel Count: {solarPanels} x 300W</p>
            <p className="font-bold">Inverter: You need an inverter of at least {Math.round(inverterSize)}W (≈ {Math.ceil(inverterSize/1000)}kW) and surge capacity of {peakLoad}W (≈ {Math.ceil(peakLoad/1000)}kW)</p>
          </div>
        </div>
      </div>
      
      {/* Updated Recommended System Display */}
      <div className="bg-green-50 p-4 rounded-lg mb-6 border border-green-200">
        <h2 className="text-xl font-semibold mb-3 text-green-800">Recommended System</h2>
        
        {/* Custom System Information Display */}
        <div className="mb-4 bg-white p-4 rounded shadow">
          <h3 className="font-bold text-lg mb-2 text-green-700">System Specifications</h3>
          <p className="font-bold">Total Load: 1350 W</p>
          <p className="font-bold">Peak Load (Surge): 3200 W</p>
          <p className="font-bold">Daily Energy: 4200 Wh/day</p>
          <p className="font-bold">Battery Size: 5.0 kWh</p>
          <p className="font-bold">Solar Panel Count: 4 x 300W</p>
          <p className="font-bold">Inverter: You need an inverter of at least 1688W (≈ 2kW) and surge capacity of 3200W (≈ 4kW)</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-3 rounded shadow">
            <h3 className="font-bold">Battery System</h3>
            <p>Type: {recommendedSystem.battery.type}</p>
            <p>Capacity: {recommendedSystem.battery.capacity}</p>
            <p>Voltage: {recommendedSystem.battery.voltage}</p>
          </div>
          <div className="bg-white p-3 rounded shadow">
            <h3 className="font-bold">Solar Array</h3>
            <p>Panels: {recommendedSystem.solar.panelCount} x {recommendedSystem.solar.wattage}</p>
            <p>Total: {recommendedSystem.solar.totalPower}</p>
          </div>
          <div className="bg-white p-3 rounded shadow">
            <h3 className="font-bold">Inverter</h3>
            <p>Size: {recommendedSystem.inverter.power}</p>
            <p>Type: {recommendedSystem.inverter.type}</p>
            <p>Surge: {recommendedSystem.inverter.surge}</p>
          </div>
        </div>
      </div>

      {/* Appliances Table */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Your Appliances</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 text-left">Appliance</th>
                <th className="py-2 px-4 text-left">Watts</th>
                <th className="py-2 px-4 text-left">Hours/Day</th>
                <th className="py-2 px-4 text-left">Qty</th>
                <th className="py-2 px-4 text-left">Wh/day</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appliances.map((item, index) => (
                <tr key={index} className="border-t">
                  <td className="py-2 px-4">{item.name}</td>
                  <td className="py-2 px-4">{item.watts}</td>
                  <td className="py-2 px-4">{item.hoursPerDay}</td>
                  <td className="py-2 px-4">{item.quantity}</td>
                  <td className="py-2 px-4">{item.watts * item.hoursPerDay * item.quantity}</td>
                  <td className="py-2 px-4">
                    <button 
                      onClick={() => handleRemoveAppliance(index)}
                      className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Appliance */}
      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Add New Appliance</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
          <input
            type="text"
            name="name"
            placeholder="Appliance Name"
            value={newAppliance.name}
            onChange={handleInputChange}
            className="p-2 border rounded"
          />
          <input
            type="number"
            name="watts"
            placeholder="Watts"
            value={newAppliance.watts || ''}
            onChange={handleInputChange}
            className="p-2 border rounded"
          />
          <input
            type="number"
            name="hoursPerDay"
            placeholder="Hours/Day"
            value={newAppliance.hoursPerDay || ''}
            onChange={handleInputChange}
            className="p-2 border rounded"
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={newAppliance.quantity}
            onChange={handleInputChange}
            className="p-2 border rounded"
          />
          <input
            type="number"
            name="surge"
            placeholder="Surge Watts (if any)"
            value={newAppliance.surge || ''}
            onChange={handleInputChange}
            className="p-2 border rounded"
          />
        </div>
        <button
          onClick={handleAddAppliance}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Add Appliance
        </button>
      </div>
    </div>
  );
}