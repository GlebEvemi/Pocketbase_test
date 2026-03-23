require('dotenv').config();

const express = require('express');
const PocketBase = require('pocketbase/cjs');

const app = express();

const PORT = process.env.PORT || 3000;
const PB_URL = process.env.PB_URL;

const pb = new PocketBase(PB_URL);

// Главная страница
app.get('/', async (req, res) => {
    try {
        const records = await pb.collection('grades').getFullList();

        let html = `
        <html>
        <head>
            <title>Grades</title>
            <style>
                table { border-collapse: collapse; width: 80%; margin: auto; }
                th, td { border: 1px solid black; padding: 8px; text-align: center; }
                th { background-color: #eee; }
            </style>
        </head>
        <body>
            <h2 style="text-align:center;">Student Grades</h2>
            <table>
                <tr>
                    <th>Name</th>
                    <th>Subject</th>
                    <th>Score</th>
                    <th>Status</th>
                </tr>
        `;

        records.forEach(r => {
            html += `
                <tr>
                    <td>${r.student_name}</td>
                    <td>${r.subject}</td>
                    <td>${r.score}</td>
                    <td>${r.status}</td>
                </tr>
            `;
        });

        html += `</table></body></html>`;

        res.send(html);

    } catch (err) {
        console.error(err);

        res.send(`
            <h2 style="text-align:center;color:red;">
                Database connection error 😢
            </h2>
        `);
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log("Server running on port " + PORT);
});
