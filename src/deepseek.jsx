import { useState } from 'react';
import { FiSun, FiPlus, FiBatteryCharging, FiSettings, FiHome } from 'react-icons/fi';

const defaultAppliances = [
  { name: 'Refrigerator', watts: 150, surge: 600, hours: 24 },
  { name: 'Air Conditioner', watts: 1500, surge: 4500, hours: 8 },
  { name: 'LED Lights', watts: 10, surge: 10, hours: 12 },
  { name: 'Television', watts: 100, surge: 100, hours: 6 },
];

export default function SolarCalculator() {
  const [appliances, setAppliances] = useState(defaultAppliances);
  const [totalPower, setTotalPower] = useState(0);
  const [recommendation, setRecommendation] = useState(null);

  const calculateRequirements = () => {
    // Calculation logic here
    const peakDemand = appliances.reduce((acc, curr) => acc + curr.watts + curr.surge, 0);
    const dailyConsumption = appliances.reduce((acc, curr) => acc + (curr.watts * curr.hours), 0);
    
    setTotalPower(peakDemand);
    setRecommendation({
      inverter: 'IVEM Series 9000VA',
      panels: '4 × 325W Mono',
      battery: '24V Lithium Battery Bank',
      controller: 'eSmile 100A MPPT'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <FiSun className="text-6xl text-yellow-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-2">Solar Inverter Advisor</h1>
          <p className="text-gray-300">Smart recommendations for your home energy needs</p>
        </div>

        {/* Main Calculator Card */}
        <div className="bg-gray-800 rounded-2xl p-8 shadow-xl mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Appliance Input Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <FiHome className="text-blue-400" />
                Your Appliances
              </h2>

              <div className="space-y-4">
                {appliances.map((appliance, index) => (
                  <div key={index} className="bg-gray-700 p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-1">Appliance</label>
                        <input
                          type="text"
                          className="w-full bg-gray-600 rounded px-3 py-2"
                          value={appliance.name}
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-1">Watts</label>
                        <input
                          type="number"
                          className="w-full bg-gray-600 rounded px-3 py-2"
                          value={appliance.watts}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2 py-3 rounded-lg">
                <FiPlus /> Add Appliance
              </button>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <FiBatteryCharging className="text-green-400" />
                Power Analysis
              </h2>

              <div className="bg-gray-700 p-6 rounded-xl space-y-4">
                <div className="flex justify-between">
                  <span>Peak Demand:</span>
                  <span className="font-bold text-xl">{totalPower}W</span>
                </div>
                <div className="h-px bg-gray-600"></div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Recommended Inverter:</span>
                    <span className="text-blue-400">
                      {recommendation?.inverter || '--'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Solar Panels:</span>
                    <span className="text-green-400">
                      {recommendation?.panels || '--'}
                    </span>
                  </div>
                </div>
              </div>

              <button 
                onClick={calculateRequirements}
                className="w-full bg-green-600 hover:bg-green-700 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2"
              >
                <FiSettings className="animate-spin" />
                Calculate System
              </button>
            </div>
          </div>
        </div>

        {/* Recommendation Details */}
        {recommendation && (
          <div className="bg-gray-800 rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-4">Recommended System Components</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-700 p-6 rounded-xl">
                <h4 className="font-semibold mb-2 text-blue-400">Inverter</h4>
                <p>{recommendation.inverter}</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-xl">
                <h4 className="font-semibold mb-2 text-green-400">Solar Panels</h4>
                <p>{recommendation.panels}</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-xl">
                <h4 className="font-semibold mb-2 text-yellow-400">Battery</h4>
                <p>{recommendation.battery}</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-xl">
                <h4 className="font-semibold mb-2 text-purple-400">Controller</h4>
                <p>{recommendation.controller}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}