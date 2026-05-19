const express = require('express');

const app = express();

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 75000
    },
    {
        id: 2,
        name: "Phone",
        price: 30000
    },
    {
        id: 3,
        name: "Headphones",
        price: 2000
    }
];

app.get('/', (req, res) => {
    res.send('Product Home Page');
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.listen(4000, () => {
    console.log('Product service running on port 4000');
});
