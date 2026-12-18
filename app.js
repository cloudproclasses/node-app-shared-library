const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello from Node.js CI/CD!');
});

app.listen(3000, () => {
    console.log('Application running on port 3000');
});

module.exports = app;
