const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000; // Сервер буде працювати на порту 3000

// Дозволяємо Angular звертатися до цього сервера
app.use(cors());
app.use(express.json());

const DATA_FILE = './data.json';

// GET-запит: Зчитуємо дані з JSON і відправляємо в Angular
app.get('/api/resume', (req, res) => {
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Помилка читання файлу' });
        }
        res.json(JSON.parse(data));
    });
});

// POST-запит: Отримуємо нові дані з Angular і записуємо в JSON
app.post('/api/resume', (req, res) => {
    const newData = req.body;
    fs.writeFile(DATA_FILE, JSON.stringify(newData, null, 2), (err) => {
        if (err) {
            return res.status(500).json({ error: 'Помилка запису файлу' });
        }
        res.json({ message: 'Дані успішно збережено!' });
    });
});

// Запускаємо сервер
app.listen(PORT, () => {
    console.log(`Сервер успішно запущено на http://localhost:${PORT}`);
});