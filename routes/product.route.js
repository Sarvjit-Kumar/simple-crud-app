const express = require("express");
const router = express.Router();
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/product.controller.js')

//**Index route */
router.get("/", getProducts);

// //**new form */
router.get("/new", async (req, res) => {
    const Product = require("../modals/product.js")
    res.render("new.ejs");
})

//***show route */
router.get("/:id", getProduct);


//***Edit form */
router.get("/:id/edit", async (req, res) => {
    const Product = require("../modals/product.js")
    const product = await Product.findById(req.params.id);
    res.render("edit.ejs", { product });
})

router.post("/", createProduct);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

module.exports = router;