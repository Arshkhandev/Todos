const express = require('express');
const app = express();
require('dotenv').config();
const Dbconnect = require('./config/database');

// Middleware
app.use(express.json());

// Routes
const TodoRoutes = require('./routes/todos');
app.use('/api/v1', TodoRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("<h1>Hello, this is the home page</h1>");
});

// Connect to DB then start server
Dbconnect().then(() => {
    app.listen(process.env.PORT || 4000, () => {
        console.log(`App started at port ${process.env.PORT || 4000}`);
    });
}).catch((err) => {
    console.error("DB connection failed:", err);
});
