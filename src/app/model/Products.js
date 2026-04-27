const mongoose = require("mongoose");

const ProductsSchema = new mongoose.Schema({
  id: {
    type: Number,
  },
  img: {
    type: String,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
  },
  status: {
    type: Boolean,
  },
});

module.exports = mongoose.model("Products", ProductsSchema);
