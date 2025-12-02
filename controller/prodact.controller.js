const { v4 } = require("uuid");
const { read_file, write_file } = require("../fs/file_manager.js");


const getAllProdact = async (req, res) => {
  try {
    const data = read_file("prodact.json");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



const addProdact = async (req, res) => {
  try {
    const data = read_file("prodact.json");
    const { name, price, shelf_life } = req.body;
    if (!name || !price || !shelf_life) {
      return res.status(400).json({
        message: "name, price, shelf_life are required",
      });
    }

    data.push({
      id: v4(),
      name,
      price,
      shelf_life,
    });

    write_file("prodact.json", data);
    res.status(201).json({
      message: "added new prodact",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



const getOneProdact = async (req, res) => {
  try {
    const data = read_file("prodact.json");
    const { id } = req.params;
    const foundedProdact = data.find((el) => el.id === id);
    if (!foundedProdact) {
      return res.status(404).json({
        message: "prodact not found 🤷‍♂️",
      });
    }
    res.status(200).json(foundedProdact);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



const updateProdact = (req, res) => {
  try {
    const prodact = read_file("prodact.json");
    const { id } = req.params;
    const { name, price, shelf_life } = req.body;

    const foundedProdact = prodact.find((item) => item.id === id);

    if (!foundedProdact) {
      return res.status(404).json({
        message: "prodact not found ",
      });
    }

    prodact.forEach((pr) => {
      if (pr.id === id) {
        pr.name = name ? name : pr.name;
        pr.price = price ? price : pr.price;
        pr.shelf_life = shelf_life ? shelf_life : pr.shelf_life;
      }
    });

    write_file("prodact.json", prodact);
    res.status(200).json({
      message: "Updated",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};




const deleteProdact = (req, res) => {
  try {
    const {id} = req.params
    const prodact = read_file("prodact.json")
    const foundedProdact = prodact.find(el => el.id === id)
    
    if (!foundedProdact) {
      return res.status(404).json({
        message: "prodact not found"
      })
    }

    prodact.forEach((item, i) => {
    if (item.id === id) {
      prodact.splice(i, 1)
    }  
    });

    write_file("prodact.json", prodact)
    res.status(200).json({
      message: "prodact deleted "
    })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
  }
}

module.exports = {
  getAllProdact,
  getOneProdact,
  addProdact,
  updateProdact,
  deleteProdact
}