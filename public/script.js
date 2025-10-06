
document.addEventListener("DOMContentLoaded", function () {
    const fromCurrencySelect = document.getElementById('fromCurrency');
    const toCurrencySelect = document.getElementById('toCurrency');
    const amountInput = document.getElementById('amount');
    const resultDiv = document.getElementById('result');
    const form = document.getElementById('currency-form');

    const currencies = ["USD", "EUR", "GBP", "INR", "CAD", "AUD", "JPY"]; // Example currencies
    currencies.forEach(currency => {
        const option = document.createElement('option');
        option.value = currency;
        option.textContent = currency;
        fromCurrencySelect.appendChild(option);
        toCurrencySelect.appendChild(option.cloneNode(true));
    });

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const fromCurrency = fromCurrencySelect.value;
        const toCurrency = toCurrencySelect.value;
        const amount = parseFloat(amountInput.value);

        if (isNaN(amount) || amount <= 0) {
            resultDiv.textContent = "Please enter a valid amount.";
            return;
        }

        try {
            const response = await fetch(`/api/convert?fromCurrency=${fromCurrency}&toCurrency=${toCurrency}&amount=${amount}`);
            const data = await response.json();
            if (data.convertedAmount) {
                resultDiv.textContent = `${amount} ${fromCurrency} = ${data.convertedAmount.toFixed(2)} ${toCurrency}`;
            } else {
                resultDiv.textContent = "Error: Could not fetch conversion data.";
            }
        } catch (error) {
            resultDiv.textContent = "Error: Something went wrong.";
        }
    });
});
    