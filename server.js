const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
const path = require('path');
const open = require('open');  // Correct import of open

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Your API key from ExchangeRate-API
const API_KEY = process.env.API_KEY;
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/`;

// Serve static files (frontend)
app.use(express.static(path.join(__dirname, 'public')));

// API route to convert currencies
app.get('/api/convert', async (req, res) => {
    const { fromCurrency, toCurrency, amount } = req.query;

    if (!fromCurrency || !toCurrency || !amount) {
        return res.status(400).json({ error: 'Invalid request parameters' });
    }

    try {
        const response = await axios.get(`${BASE_URL}${fromCurrency}`);
        const rates = response.data.conversion_rates;
        const fromRate = rates[fromCurrency];
        const toRate = rates[toCurrency];

        if (!fromRate || !toRate) {
            return res.status(400).json({ error: 'Currency not found' });
        }

        const convertedAmount = (amount * toRate) / fromRate;
        res.json({ convertedAmount });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch exchange rates' });
    }
});

// Start the server and open the browser automatically
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    open(`http://localhost:${port}`);  // Open the browser automatically
});
