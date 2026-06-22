const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 80;

// ----------------------
// Exercise 4 static files
// ----------------------
app.use(express.static(path.join(__dirname, "public")));

// ----------------------
// Exercise 1
// ----------------------
app.get("/api/exercise1", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "lib", "index.html"));
});

// ----------------------
// Exercise 2
// ----------------------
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
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Users Table</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          table { border-collapse: collapse; width: 80%; margin: auto; }
          th, td { border: 1px solid black; padding: 10px; text-align: center; }
          th { background-color: #f2f2f2; }
          h1 { text-align: center; }
        </style>
      </head>
      <body>
        <h1>Users Table</h1>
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

// ----------------------
// Exercise 3
// ----------------------
app.get("/api/exercise3/pages/home", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "lib", "home.html"));
});

app.get("/api/exercise3/pages/about", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "lib", "about.html"));
});

app.get("/api/exercise3/pages/contact", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "lib", "contact.html"));
});

// ----------------------
// Home route for deployed app
// ----------------------
app.get("/", (req, res) => {
  res.send(`
    <h1>NodeJS Assignment 2</h1>
    <h2>Available Routes</h2>
    <ul>
      <li><a href="/api/exercise1">Exercise 1</a></li>
      <li><a href="/api/exercise2">Exercise 2</a></li>
      <li><a href="/api/exercise3/pages/home">Exercise 3 - Home</a></li>
      <li><a href="/api/exercise3/pages/about">Exercise 3 - About</a></li>
      <li><a href="/api/exercise3/pages/contact">Exercise 3 - Contact</a></li>
      <li><a href="/home.html">Exercise 4 - Home</a></li>
      <li><a href="/about.html">Exercise 4 - About</a></li>
      <li><a href="/contact.html">Exercise 4 - Contact</a></li>
    </ul>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});