const express = require('express');
const router = express.Router();

router.get('/', function (req, res) {
    res.send('het - products');
});

module.exports = router; // ✅ correct
