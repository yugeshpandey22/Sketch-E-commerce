const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({ storage: storage }); // ✅ correct spelling

module.exports = upload;
