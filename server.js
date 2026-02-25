const express = require('express');
const fs = require('fs');
const csv = require('csv-parser');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;
const CSV_FILE = 'Smart_Farming_Crop_Yield_2024.csv'; // เปลี่ยนชื่อให้ตรงกับไฟล์ที่แตก Zip ออกมา

app.use(bodyParser.json());

// 1. GET: ดึงข้อมูลทั้งหมดจาก CSV
app.get('/api/sensors', (req, res) => {
    const results = [];
    fs.createReadStream(CSV_FILE)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
            res.json(results);
        });
});

// 2. POST: เพิ่มข้อมูลใหม่ลงใน CSV
app.post('/api/sensors', (req, res) => {
    const newData = req.body;

    // ตั้งค่า Column ให้ตรงกับ Header ในไฟล์ CSV ของ Kaggle
    const csvWriter = createCsvWriter({
        path: CSV_FILE,
        header: [
            {id: 'farm_id', title: 'farm_id'},
            {id: 'region', title: 'region'},
            {id: 'crop_type', title: 'crop_type'},
            {id: 'soil_moisture_%', title: 'soil_moisture_%'},
            {id: 'soil_pH', title: 'soil_pH'},
            {id: 'temperature_C', title: 'temperature_C'},
            {id: 'rainfall_mm', title: 'rainfall_mm'},
            {id: 'humidity_%', title: 'humidity_%'},
            {id: 'sunlight_hours', title: 'sunlight_hours'},
            {id: 'irrigation_type', title: 'irrigation_type'},
            {id: 'fertilizer_type', title: 'fertilizer_type'},
            {id: 'pesticide_usage_ml', title: 'pesticide_usage_ml'},
            {id: 'sowing_date', title: 'sowing_date'},
            {id: 'harvest_date', title: 'harvest_date'},
            {id: 'total_days', title: 'total_days'},
            {id: 'yield_kg_per_hectare', title: 'yield_kg_per_hectare'},
            {id: 'sensor_id', title: 'sensor_id'},
            {id: 'timestamp', title: 'timestamp'},
            {id: 'latitude', title:'latitude'}, 
            {id:'longitude',title:'longitude'}, 
            {id:'NDVI_index',title:'NDVI_index'}, 
            {id:'crop_disease_status',title:'crop_disease_status'}
        ],
        append: true // สำคัญมาก: เพื่อให้เขียนต่อท้ายไฟล์เดิม
    });

    csvWriter.writeRecords([newData])
        .then(() => {
            res.status(201).send({ message: 'Data added successfully' });
        })
        .catch(err => {
            res.status(500).send({ error: err.message });
        });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

