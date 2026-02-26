const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const users = [
  {
    id: 1,
    name: "Furkan Gonen",
    email: "furkan@email.com",
    company: { name: "FG Software" },
  },
  {
    id: 2,
    name: "Ayşe Yılmaz",
    email: "ayse@email.com",
    company: { name: "TechNova" },
  },
  {
    id: 3,
    name: "Mehmet Demir",
    email: "mehmet@email.com",
    company: { name: "DataWorks" },
  },
  {
    id: 4,
    name: "Elif Kaya",
    email: "elif@email.com",
    company: { name: "Smart Solutions" },
  },
  {
    id: 5,
    name: "Ahmet Çelik",
    email: "ahmet@email.com",
    company: { name: "NextGen" },
  },
  {
    id: 6,
    name: "Zeynep Arslan",
    email: "zeynep@email.com",
    company: { name: "AlphaTech" },
  },
  {
    id: 7,
    name: "Can Yıldız",
    email: "can@email.com",
    company: { name: "CodeLab" },
  },
  {
    id: 8,
    name: "Deniz Aksoy",
    email: "deniz@email.com",
    company: { name: "Webify" },
  },
  {
    id: 9,
    name: "Merve Öztürk",
    email: "merve@email.com",
    company: { name: "CloudWorks" },
  },
  {
    id: 10,
    name: "Emre Karaca",
    email: "emre@email.com",
    company: { name: "InnovateX" },
  },
  {
    id: 11,
    name: "Selin Taş",
    email: "selin@email.com",
    company: { name: "BrightSoft" },
  },
  {
    id: 12,
    name: "Ali Korkmaz",
    email: "ali@email.com",
    company: { name: "DevStudio" },
  },
  {
    id: 13,
    name: "Büşra Demirtaş",
    email: "busra@email.com",
    company: { name: "NeoTech" },
  },
  {
    id: 14,
    name: "Okan Uslu",
    email: "okan@email.com",
    company: { name: "FutureLabs" },
  },
  {
    id: 15,
    name: "Seda Polat",
    email: "seda@email.com",
    company: { name: "VisionSoft" },
  },
];

// Tüm kullanıcıları döndüren endpoint
app.get("/users", (req, res) => {
  res.json(users);
});

// Tek kullanıcıyı ID ile döndüren endpoint
app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id); // URL parametresinden id al
  const user = users.find((u) => u.id === id); // users arrayinde bul
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: "User not found" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});
