const Product = require("../modals/product.js")

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        // res.send(products);
        res.render("index.ejs", { products })
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

//**show route */

const getProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        res.render("show.ejs", { product });
        // res.status(200).json(product);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

//**Create product */

const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body)
        res.redirect("/api/products");
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

//***update products */
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updateProduct = await Product.findByIdAndUpdate(id, req.body.product, {
            new: true,
            runValidators: true
        });
        console.log(updateProduct)
        res.redirect(`/api/products/${id}`);
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

//**Delete a product */

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deleteProduct = await Product.findByIdAndDelete(id);
        res.redirect("/api/products");

    } catch (err) {
        res.status(500).json({ message: err.message })

    }
}


module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
}