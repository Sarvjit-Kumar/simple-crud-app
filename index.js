const express = require("express");
const app = express();

const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override")
const ejsMate = require("ejs-mate");
const productRoute=require("./routes/product.route.js")
// const expressLayouts = require("express-ejs-layouts");
app.engine("ejs", ejsMate);
app.use(methodOverride("_method"));

//**middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))

//**Routes */
app.use("/api/products",productRoute)

app.listen(3000, () => {
    console.log(`Server is running on port 3000`);
})
main().then(() => {
    console.log("connected successfully to database")
}).catch((err) => {
    console.log(err);
})
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/crud");
}

app.get("/",(req,res)=>{
    res.send("Hello from Node API Server Updated");
});

