const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const path = require("path");

mongoose
    .connect(process.env.DATABASE, {
        // useNewUrlParser: true,
        // useUnifiedTopology: true,
    })
    .then(() =>
        console.log(
            "==============Mongodb Database Connected Successfully=============="
        )
    )
    .catch((err) => console.log("Database Not Connected !!!"));

//middleware
// app.use(express.json());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(cookieParser());
app.use(cors());
app.use(morgan("dev"));
// app.use(express.static("public"));

// app.use("/uploads", express.static("uploads"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//import routes
const categoryauth = require("./Route/Category");
const subcategoryauth = require("./Route/Subcategory");
const produnctauth = require("./Route/Product");
const adminauth = require("./Route/Admin");

//routes
app.use("/api/category", categoryauth);
app.use("/api/subcategory", subcategoryauth);
app.use("/api/product", produnctauth);
app.use("/api/admin", adminauth);

const PORT = process.env.PORT || 8800;
app.listen(PORT, () => {
    console.log("Server is running on ", PORT);
});
