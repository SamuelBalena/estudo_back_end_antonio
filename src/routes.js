const express = require("express");
const routes = express.Router();
const ProductsController = require("../src/app/controller/ProductsController");

routes.get("/products", ProductsController.getData);
routes.post("/products", ProductsController.postData);
routes.delete("/products", ProductsController.deleteData);
routes.put("/products", ProductsController.putData);

module.exports = routes;
