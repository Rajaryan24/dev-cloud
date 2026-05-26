const express = require('express');
const { tail, reduce, random, join, throttle, toPairs } = require('lodash');
const app = express();

const version = process.env.VERSION || "CI/CD TASK";

app.get('/', (req, res) => {
    res.send(`Running here: ${version} 🚀`);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
