import { useState, useEffect } from 'react';

export default function SolarInverterCalculator() {
  // Common household appliances with their typical power consumption in watts
  const applianceOptions = [
    { id: 1, name: 'Refrigerator', power: 150, surge: 1200, hours: 24, essential: true },
    { id: 2, name: 'LED TV (32")', power: 50, surge: 0, hours: 5, essential: false },
    { id: 3, name: 'LED TV (50")', power: 100, surge: 0, hours: 5, essential: false },
    { id: 4, name: 'Air Conditioner (1 ton)', power: 1000, surge: 3000, hours: 8, essential: false },
    { id: 5, name: 'Air Conditioner (1.5 ton)', power: 1500, surge: 4500, hours: 8, essential: false },
    { id: 6, name: 'Ceiling Fan', power: 75, surge: 150, hours: 12, essential: true },
    { id: 7, name: 'LED Light Bulb', power: 10, surge: 0, hours: 6, essential: true },
    { id: 8, name: 'Microwave Oven', power: 1200, surge: 2000, hours: 0.5, essential: false },
    { id: 9, name: 'Laptop', power: 65, surge: 0, hours: 4, essential: false },
    { id: 10, name: 'Desktop Computer', power: 200, surge: 400, hours: 4, essential: false },
    { id: 11, name: 'Water Pump', power: 750, surge: 1500, hours: 1, essential: true },
    { id: 12, name: 'Washing Machine', power: 500, surge: 1800, hours: 1, essential: false },
    { id: 13, name: 'Water Heater', power: 1500, surge: 0, hours: 2, essential: false },
    { id: 14, name: 'Electric Kettle', power: 1500, surge: 0, hours: 0.5, essential: false },
    { id: 15, name: 'WiFi Router', power: 10, surge: 0, hours: 24, essential: true },
    { id: 16, name: 'Electric Iron', power: 1000, surge: 0, hours: 0.5, essential: false },
  ];

  // Solar inverter options based on Felicity catalog information
  const inverterOptions = [
    { 
      size: 1000, 
      model: "Felicity 1kW Inverter", 
      maxPower: 1000, 
      surgeCapacity: 2000,
      recommendedFor: "Small homes with basic appliances",
      batteryRecommendation: "At least 100Ah battery capacity"
    },
    { 
      size: 2000, 
      model: "Felicity 2kW Inverter", 
      maxPower: 2000, 
      surgeCapacity: 4000,
      recommendedFor: "Small to medium homes with moderate power needs",
      batteryRecommendation: "At least 200Ah battery capacity"
    },
    { 
      size: 3000, 
      model: "Felicity 3kW Inverter", 
      maxPower: 3000, 
      surgeCapacity: 6000,
      recommendedFor: "Medium homes with multiple appliances",
      batteryRecommendation: "At least 300Ah battery capacity or LPBF48250 LiFePO4 battery system"
    },
    { 
      size: 5000, 
      model: "Felicity 5kW Inverter", 
      maxPower: 5000, 
      surgeCapacity: 10000,
      recommendedFor: "Large homes with high power consumption",
      batteryRecommendation: "LPBF48250 or LPBF48300 LiFePO4 battery system recommended"
    },
    { 
      size: 8000, 
      model: "Felicity 8kW Inverter", 
      maxPower: 8000, 
      surgeCapacity: 15000,
      recommendedFor: "Very large homes or small businesses",
      batteryRecommendation: "Multiple LPBF48300 LiFePO4 battery systems recommended"
    },
  ];

  const [selectedAppliances, setSelectedAppliances] = useState([]);
  const [customAppliances, setCustomAppliances] = useState([]);
  const [newCustomAppliance, setNewCustomAppliance] = useState({
    name: '',
    power: '',
    surge: '',
    hours: '',
    quantity: 1
  });
  const [powerNeeds, setPowerNeeds] = useState({
    continuous: 0,
    peak: 0,
    dailyConsumption: 0
  });
  const [recommendedInverters, setRecommendedInverters] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [nextId, setNextId] = useState(100);

  // Calculate power needs when selected appliances change
  useEffect(() => {
    calculatePowerNeeds();
  }, [selectedAppliances, customAppliances]);

  // Calculate power needs and recommend inverters
  const calculatePowerNeeds = () => {
    // Combine selected appliances and custom appliances
    const allAppliances = [
      ...selectedAppliances.map(item => {
        const appliance = applianceOptions.find(a => a.id === item.id);
        return {
          ...appliance,
          quantity: item.quantity
        };
      }),
      ...customAppliances
    ];

    // Calculate continuous power, peak power, and daily consumption
    let continuousPower = 0;
    let peakPower = 0;
    let dailyConsumption = 0;

    allAppliances.forEach(appliance => {
      const applianceContinuousPower = appliance.power * appliance.quantity;
      const appliancePeakPower = (appliance.power + appliance.surge) * appliance.quantity;
      const applianceDailyConsumption = appliance.power * appliance.hours * appliance.quantity;
      
      continuousPower += applianceContinuousPower;
      peakPower = Math.max(peakPower, appliancePeakPower);
      dailyConsumption += applianceDailyConsumption;
    });

    // Apply safety margin (25% for continuous power)
    const safetyMargin = 1.25;
    const recommendedContinuousPower = continuousPower * safetyMargin;
    
    // Set power needs
    setPowerNeeds({
      continuous: Math.round(continuousPower),
      continuousWithMargin: Math.round(recommendedContinuousPower),
      peak: Math.round(peakPower),
      dailyConsumption: Math.round(dailyConsumption)
    });

    // Recommend inverters
    recommendInverters(recommendedContinuousPower, peakPower);
  };

  // Recommend inverters based on power needs
  const recommendInverters = (continuousPower, peakPower) => {
    // Find all suitable inverters
    const suitable = inverterOptions.filter(inverter => {
      return inverter.maxPower >= continuousPower && inverter.surgeCapacity >= peakPower;
    });

    // Sort by how well they match the requirements (closest match first)
    const sorted = suitable.sort((a, b) => {
      const aDiff = a.maxPower - continuousPower;
      const bDiff = b.maxPower - continuousPower;
      return aDiff - bDiff;
    });

    setRecommendedInverters(sorted);
  };

  // Add or update selected appliance
  const handleApplianceSelection = (id) => {
    const existingItem = selectedAppliances.find(item => item.id === id);
    
    if (existingItem) {
      setSelectedAppliances(selectedAppliances.map(item => 
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setSelectedAppliances([...selectedAppliances, { id, quantity: 1 }]);
    }
  };

  // Remove one quantity of an appliance
  const handleReduceQuantity = (id) => {
    const existingItem = selectedAppliances.find(item => item.id === id);
    
    if (existingItem && existingItem.quantity > 1) {
      setSelectedAppliances(selectedAppliances.map(item => 
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      ));
    } else {
      setSelectedAppliances(selectedAppliances.filter(item => item.id !== id));
    }
  };

  // Remove custom appliance
  const handleRemoveCustomAppliance = (id) => {
    setCustomAppliances(customAppliances.filter(item => item.id !== id));
  };

  // Handle input change for custom appliance form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    
    // Convert numerical inputs to numbers
    if (['power', 'surge', 'hours', 'quantity'].includes(name)) {
      processedValue = value === '' ? '' : Number(value);
    }

    setNewCustomAppliance({
      ...newCustomAppliance,
      [name]: processedValue
    });
  };

  // Add custom appliance
  const handleAddCustomAppliance = () => {
    if (newCustomAppliance.name && newCustomAppliance.power > 0 && newCustomAppliance.hours > 0) {
      const customAppliance = {
        id: nextId,
        ...newCustomAppliance,
        surge: newCustomAppliance.surge || 0,
        essential: false
      };
      
      setCustomAppliances([...customAppliances, customAppliance]);
      setNextId(nextId + 1);
      setNewCustomAppliance({
        name: '',
        power: '',
        surge: '',
        hours: '',
        quantity: 1
      });
      setShowForm(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold text-center mb-6">Solar Inverter Calculator</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Appliance Selection */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Select Your Appliances</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {applianceOptions.map(appliance => {
              const selected = selectedAppliances.find(item => item.id === appliance.id);
              
              return (
                <div 
                  key={appliance.id} 
                  className={`p-3 rounded cursor-pointer border ${selected ? 'bg-blue-100 border-blue-300' : 'border-gray-200 hover:bg-gray-100'}`}
                  onClick={() => handleApplianceSelection(appliance.id)}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{appliance.name}</div>
                      <div className="text-sm text-gray-600">{appliance.power}W{appliance.surge > 0 ? `, Surge: ${appliance.surge}W` : ''}</div>
                    </div>
                    
                    {selected && (
                      <div className="flex items-center">
                        <button 
                          className="bg-red-100 text-red-600 w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-200"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReduceQuantity(appliance.id);
                          }}
                        >
                          -
                        </button>
                        <span className="mx-2">{selected.quantity}</span>
                        <button 
                          className="bg-green-100 text-green-600 w-6 h-6 rounded-full flex items-center justify-center hover:bg-green-200"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApplianceSelection(appliance.id);
                          }}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-4">
            <h3 className="font-medium mb-2">Custom Appliances</h3>
            
            {customAppliances.length > 0 && (
              <div className="mb-4 space-y-2">
                {customAppliances.map(appliance => (
                  <div key={appliance.id} className="bg-yellow-50 p-3 rounded border border-yellow-200 flex justify-between">
                    <div>
                      <div className="font-medium">{appliance.name} (x{appliance.quantity})</div>
                      <div className="text-sm text-gray-600">
                        {appliance.power}W{appliance.surge > 0 ? `, Surge: ${appliance.surge}W` : ''}, 
                        {' '}{appliance.hours} hour{appliance.hours !== 1 ? 's' : ''}/day
                      </div>
                    </div>
                    <button 
                      className="text-red-500 hover:text-red-700"
                      onClick={() => handleRemoveCustomAppliance(appliance.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {showForm ? (
              <div className="bg-gray-100 p-3 rounded">
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={newCustomAppliance.name}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Power (W)</label>
                    <input
                      type="number"
                      name="power"
                      value={newCustomAppliance.power}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Surge Power (W)</label>
                    <input
                      type="number"
                      name="surge"
                      value={newCustomAppliance.surge}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Hours/day</label>
                    <input
                      type="number"
                      name="hours"
                      value={newCustomAppliance.hours}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded"
                      min="0.1"
                      max="24"
                      step="0.1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Quantity</label>
                    <input
                      type="number"
                      name="quantity"
                      value={newCustomAppliance.quantity}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded"
                      min="1"
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleAddCustomAppliance}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Add
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowForm(true)}
                className="w-full py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 flex items-center justify-center"
              >
                <span className="mr-2">+</span> Add Custom Appliance
              </button>
            )}
          </div>
        </div>
        
        {/* Results */}
        <div>
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h2 className="text-xl font-semibold mb-3">Your Power Needs</h2>
            
            {powerNeeds.continuous > 0 ? (
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Continuous Power:</span>
                  <span className="font-medium">{powerNeeds.continuous}W</span>
                </div>
                <div className="flex justify-between">
                  <span>With 25% Safety Margin:</span>
                  <span className="font-medium">{powerNeeds.continuousWithMargin}W</span>
                </div>
                <div className="flex justify-between">
                  <span>Peak Power (Surge):</span>
                  <span className="font-medium">{powerNeeds.peak}W</span>
                </div>
                <div className="flex justify-between">
                  <span>Daily Consumption:</span>
                  <span className="font-medium">{powerNeeds.dailyConsumption}Wh ({(powerNeeds.dailyConsumption / 1000).toFixed(2)}kWh)</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 italic">Select appliances to see your power needs</p>
            )}
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-3">Recommended Inverters</h2>
            
            {recommendedInverters.length > 0 ? (
              <div className="space-y-4">
                {recommendedInverters.slice(0, 2).map((inverter, index) => (
                  <div 
                    key={inverter.size} 
                    className={`p-3 rounded border ${index === 0 ? 'bg-green-100 border-green-300' : 'bg-white border-gray-200'}`}
                  >
                    <div className="font-bold text-lg">{inverter.model}</div>
                    <div className="grid grid-cols-2 gap-x-4 text-sm mt-2">
                      <div>Max Power: <span className="font-medium">{inverter.maxPower}W</span></div>
                      <div>Surge Capacity: <span className="font-medium">{inverter.surgeCapacity}W</span></div>
                    </div>
                    <div className="mt-2 text-sm">
                      <div><span className="font-medium">Recommended for:</span> {inverter.recommendedFor}</div>
                      <div><span className="font-medium">Battery:</span> {inverter.batteryRecommendation}</div>
                    </div>
                    {index === 0 && <div className="mt-2 text-green-700 font-medium">Best Match</div>}
                  </div>
                ))}
                
                {recommendedInverters.length > 2 && (
                  <div className="p-3 bg-white border border-gray-200 rounded">
                    <div className="font-medium">Other Options</div>
                    <div className="mt-1">
                      {recommendedInverters.slice(2).map((inverter) => (
                        <div key={inverter.size} className="text-sm py-1">
                          {inverter.model} - {inverter.maxPower}W
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : powerNeeds.continuous > 0 ? (
              <div className="p-3 bg-red-50 border border-red-200 rounded">
                <div className="font-medium text-red-700">No suitable inverter found</div>
                <p className="text-sm mt-1">
                  Your power requirements ({powerNeeds.continuousWithMargin}W continuous, {powerNeeds.peak}W peak) 
                  exceed our largest available inverter. Consider splitting your loads or contacting a solar professional.
                </p>
              </div>
            ) : (
              <p className="text-gray-500 italic">Select appliances to see recommendations</p>
            )}
          </div>
        </div>
      </div>
      
      {/* Tips and Explanations */}
      {powerNeeds.continuous > 0 && (
        <div className="mt-6 bg-gray-50 p-4 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">Understanding Your Results</h2>
          
          <div className="space-y-3 text-sm">
            <p>
              <span className="font-medium">Continuous Power:</span> The total power your appliances need when running simultaneously.
            </p>
            <p>
              <span className="font-medium">Safety Margin:</span> We recommend choosing an inverter with at least 25% more capacity than your continuous power needs.
            </p>
            <p>
              <span className="font-medium">Peak Power:</span> The maximum power draw when appliances start up (particularly important for motors).
            </p>
            <p>
              <span className="font-medium">Daily Consumption:</span> The total energy you use per day, which helps determine your battery capacity needs.
            </p>
            <p>
              <span className="font-medium">Battery System:</span> Based on your daily consumption of {(powerNeeds.dailyConsumption / 1000).toFixed(2)}kWh, you should consider a battery system that can store at least {(powerNeeds.dailyConsumption / 1000 * 1.2).toFixed(2)}kWh (with 20% buffer).
            </p>
          </div>
        </div>
      )}
      
      <div className="mt-6 text-center text-gray-500 text-sm">
        <p>This calculator provides estimates only. For exact specifications, please consult with a solar professional.</p>
      </div>
    </div>
  );
}