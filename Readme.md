# Currency Converter

A simple Node + Express currency converter app with a static frontend in `public/`.

Live demo: Replace this with your deployed URL -> https://currency-converter-two-pink-32.vercel.app

## What it is

- Express server serves the frontend and exposes an API at /api/convert that queries ExchangeRate-API using an API key stored in an environment variable.

## Quick start (local)

Prerequisites:
- Node 16+ and npm
- An API key from https://www.exchangerate-api.com/

1. Install dependencies

npm install

2. Create a .env file in the project root containing:

API_KEY=your_exchangerate_api_key_here
PORT=5000   # optional, defaults to 5000

3. Start the app

npm start

Then open http://localhost:5000 in your browser (the server will attempt to open it automatically).

## API

GET /api/convert?fromCurrency=USD&toCurrency=EUR&amount=100

Response example:

{ "convertedAmount": 93.12 }

## Environment

- API_KEY (required) — your ExchangeRate-API key.
- PORT (optional) — port the server listens on (defaults to 5000).

## Deployment notes

This project is a Node server + static frontend. For easy deployment consider using one of the following:

- Vercel or Render — both support deploying Node apps; connect your GitHub repo and set the API_KEY as a secret/environment variable.
- Heroku — create a Node app, push the repo, and add the API_KEY config var.

After deploying, replace the Live demo link at the top of this README with your app's URL.

## .env example

Create a file named .env (this file should not be committed):

API_KEY=your_key_here
PORT=5000

## License & credits

This project is provided as-is. Built with Express and ExchangeRate-API.
# Currency Converter Project

## Description
This project is a simple currency converter that allows users to convert between different currencies using real-time exchange rates from an API.

## Setup Instructions

1. Clone the repository or download the project.
2. Create a `.env` file in the root directory and add your API key:
   ```bash
   API_KEY=your_open_exchange_rates_api_key
