const express = require('express');
const app = express();
const path = require('path');
const studentRoutes = require('./routes/studentRoutes');

// Built-in middleware to handle urlencoded form data
app.use(express.urlencoded({ extended: false }));

// Built-in middleware for json
app.use(express.json());

// [Assignment] Author Information middleware
app.use((req, res, next) => {
    console.log(`[Author: Choi Jin-bum] Request: ${req.url} ${req.method}`);
    next();
});

// Routing
app.use('/students', studentRoutes);

// [수정됨] 404 Handle - 와일드카드(*) 에러를 방지하기 위해 use 방식으로 변경
app.use((req, res) => {
    res.status(404).json({ error: "404 Not Found" });
});

module.exports = app;