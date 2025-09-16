const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  image: Buffer,
  name: String,
  price: Number,
  discount: {
    type: Number,
  },
  bgcolor: String,
  panelcolor: String,  // ✅ spelling fix
  textcolor: String,
});

module.exports = mongoose.model("Product", productSchema); // ✅ sahi export
