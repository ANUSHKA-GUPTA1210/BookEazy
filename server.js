const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

const hotels = [
  {
    id: 1,
    name: 'Hotel Sunshine',
    location: 'Goa',
    price: 2500,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945'
  },
  {
    id: 2,
    name: 'Sea View Resort',
    location: 'Mumbai',
    price: 4000,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa'
  },
  {
    id: 3,
    name: 'Mountain Stay',
    location: 'Manali',
    price: 3000,
    rating: 4.1,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267'
  }
];

app.get('/api/hotels', (req, res) => {
  res.json(hotels);
});

app.post('/api/book', (req, res) => {
  res.json({
    message: 'Booking Successful!'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});