const http = require('http');

const API_URL = 'http://localhost:3000/api/data';
const DEVICE_ID = 'sensor-001';

function getRandomValue(min, max) {
    return (Math.random() * (max - min) + min).toFixed(2);
}

function sendData() {
    const data = JSON.stringify({
        device_id: DEVICE_ID,
        temperature: parseFloat(getRandomValue(20, 30)),
        humidity: parseFloat(getRandomValue(40, 60)),
        battery_level: parseFloat(getRandomValue(10, 100))
    });

    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/api/data',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    };

    const req = http.request(options, (res) => {
        console.log(`Status Coe: ${res.statusCode}`);
        res.on('data', (d) => {
            process.stdout.write(d);
        });
    });

    req.on('error', (error) => {
        console.error(error);
    });

    req.write(data);
    req.end();
}

console.log(`Starting simulator for device ${DEVICE_ID}...`);
setInterval(() => {
    sendData();
    console.log(' Data sent');
}, 5000);
