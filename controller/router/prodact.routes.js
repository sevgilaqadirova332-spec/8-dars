const { Router } = require("express");
const {
  getAllProdact,
  getOneProdact,
  addProdact,
  updateProdact,
  deleteProdact,
} = require("../controller/prodact.controller");
const authorization = require("../middleware/authorization");

const prodactRouter = Router();

prodactRouter.get("/get_all_prodact", getAllProdact);
prodactRouter.get("/get_one_prodact/:id", getOneProdact);
prodactRouter.post("/add_prodact", authorization, addProdact);
prodactRouter.put("/update_prodact/:id", authorization, updateProdact);
prodactRouter.delete("/delete_prodact/:id", authorization, deleteProdact);

module.exports = prodactRouter