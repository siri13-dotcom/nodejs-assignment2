const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 80;

app.get("/api/exercise2", (req, res) => {
  const filePath = path.join(__dirname, "lib", "users.txt");

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      return res.status(500).send("Error reading users.txt");
    }

    const lines = data.trim().split("\n");
    const headers = lines[0].split("|").map(item => item.trim());

    let table = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Users Table</title>
        <style>
          table {
            border-collapse: collapse;
            width: 80%;
            margin: 20px auto;
          }
          th, td {
            border: 1px solid black;
            padding: 10px;
            text-align: center;
          }
          th {
            background: #f2f2f2;
          }
        </style>
      </head>
      <body>
        <h1 style="text-align:center;">Users Table</h1>
        <table>
          <tr>
            ${headers.map(h => `<th>${h}</th>`).join("")}
          </tr>
    `;

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split("|").map(item => item.trim());
      table += `<tr>${cols.map(col => `<td>${col}</td>`).join("")}</tr>`;
    }

    table += `
        </table>
      </body>
      </html>
    `;

    res.status(200).send(table);
  });
});

app.listen(PORT, () => {
  console.log(`Exercise 2 server running on http://localhost:${PORT}`);
});