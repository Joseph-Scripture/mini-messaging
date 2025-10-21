const express = require('express');
const indexRoute = require('./routes/indexRoute');
const path = require('node:path')

const app = express();
const PORT = process.env.PORT || 3000;


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
// app.js
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({ extended: true }));


app.use('/', indexRoute);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});