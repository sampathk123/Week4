import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./tasks.json";

app.get("/", (req, res) => {
    res.send("Backend is running!");
});


// GET tasks
app.get("/tasks", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(tasks);
});

// POST task
app.post("/tasks", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(DATA_FILE));
  const newTask = { id: Date.now(), text: req.body.text };
  tasks.push(newTask);
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
  res.json(newTask);
});

app.listen(5001, () => console.log("✅ Backend running on http://localhost:5001"));