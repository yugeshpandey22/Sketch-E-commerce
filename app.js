const express = require('express');
const app = express();

const cookieParser = require('cookie-parser');
const path = require('path');

const ownersRouter = require('./routes/ownersRouter')
const usersRouter = require('./routes/usersRouter')
const productsRouter = require('./routes/productsRouter')

const db = require('./config/mongoose-connection.js')

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public"))); // ✅ 'cookie.static' nahi, 'express.static' hoga

app.use(cookieParser()); // ✅ cookieParser ko use karna zaruri hai

app.set("view engine", "ejs"); // ✅ ejs ko string me likhna hoga


app.use('/owners',ownersRouter)
app.use('/users',usersRouter)
app.use('/products',productsRouter)

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
