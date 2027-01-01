const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Forward form submission to Flask backend container
app.post('/submit', async (req, res) => {
  try {
    const response = await fetch('http://backend:5000/process', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to connect to Flask backend' });
  }
});

app.listen(PORT, () => {
  console.log(`Express frontend running on port ${PORT}`);
});
