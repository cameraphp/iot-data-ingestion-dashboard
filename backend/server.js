const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Endpoint to receive data
app.post('/api/data', (req, res) => {
    const { device_id, temperature, humidity, battery_level } = req.body;

    if (!device_id || temperature === undefined || humidity === undefined) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const sql = `INSERT INTO telemetry (device_id, temperature, humidity, battery_level) VALUES (?, ?, ?, ?)`;
    const params = [device_id, temperature, humidity, battery_level];

    db.run(sql, params, function (err) {
        if (err) {
            console.error('Error inserting data', err.message);
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Data received', id: this.lastID });
    });
});

// Endpoint to get historical data
app.get('/api/data', (req, res) => {
    const sql = `SELECT * FROM telemetry ORDER BY timestamp DESC LIMIT 50`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ data: rows });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
