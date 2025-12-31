import { useEffect, useState } from 'react';
import axios from 'axios';
import { TelemetryChart } from './components/Chart';
import './App.css';

interface TelemetryData {
  id: number;
  device_id: string;
  temperature: number;
  humidity: number;
  battery_level: number;
  timestamp: string;
}

function App() {
  const [telemetry, setTelemetry] = useState<TelemetryData[]>([]);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/data');
      // API returns { data: [...] }
      setTelemetry(response.data.data.reverse()); // Reverse to show oldest to newest (or handle in chart)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData(); // Initial fetch
    const interval = setInterval(fetchData, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const labels = telemetry.map((t) => new Date(t.timestamp).toLocaleTimeString());

  const tempData = {
    labels,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: telemetry.map((t) => t.temperature),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  };

  const humidityData = {
    labels,
    datasets: [
      {
        label: 'Humidity (%)',
        data: telemetry.map((t) => t.humidity),
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
    ],
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">IoT Data Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <TelemetryChart data={tempData} title="Temperature History" />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <TelemetryChart data={humidityData} title="Humidity History" />
        </div>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Timestamp</th>
              <th className="py-2 px-4 border-b">Device ID</th>
              <th className="py-2 px-4 border-b">Temperature</th>
              <th className="py-2 px-4 border-b">Humidity</th>
              <th className="py-2 px-4 border-b">Battery</th>
            </tr>
          </thead>
          <tbody>
            {telemetry.slice().reverse().slice(0, 10).map((row) => (
              <tr key={row.id} className="text-center">
                <td className="py-2 px-4 border-b">{new Date(row.timestamp).toLocaleString()}</td>
                <td className="py-2 px-4 border-b">{row.device_id}</td>
                <td className="py-2 px-4 border-b">{row.temperature.toFixed(1)}</td>
                <td className="py-2 px-4 border-b">{row.humidity.toFixed(1)}</td>
                <td className="py-2 px-4 border-b">{row.battery_level.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
