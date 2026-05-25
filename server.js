const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const DATA_FILE = 'data.json';


app.get('/api/transactions', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data.transactions);
});


app.post('/api/transactions', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  const transaction = {
    id: Date.now(),
    title: req.body.title,
    amount: req.body.amount,
    type: req.body.type,
    category: req.body.category,
    date: new Date().toLocaleDateString()
  };
  data.transactions.push(transaction);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json(transaction);
});


app.delete('/api/transactions/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  data.transactions = data.transactions.filter(t => t.id !== parseInt(req.params.id));
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});