const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const students = [
  { id: 1, name: 'Taseen', course: 'Angular' },
  { id: 2, name: 'John', course: 'Node.js' },
];

app.get('/students', (req, res) => {
  res.json(students);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});