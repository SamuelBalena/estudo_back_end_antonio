const Products = require("../model/Products");

class ProductsController {
  async postData(req, res) {
    const data = await Products.create(req.body);
    return res.json(data);
  }

  async getData(req, res) {
    const data = await Products.find({});
    return res.json(data);
  }

  async deleteData(req, res) {
    const data = req.body;
    await Products.deleteOne({ id: data.id });
    return res.send();
  }

  async putData(req, res) {
    const dataId = req.body.id;
    const dataStatus = req.body.status;
    await Products.find({ id: dataId }).updateOne({ status: dataStatus });
    return res.send();
  }
}

module.exports = new ProductsController();
