const express = require("express");
const multer = require("multer");
const path = require("path");

const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../Controller/Product");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/products"),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `prod-${Date.now()}${ext}`);
    },
});

const upload = multer({ storage });

// ✅ multiple images: productImages
router.post("/create", upload.array("productImages", 10), createProduct);
router.get("/all", getAllProducts);
router.get("/:id", getProductById);
router.put("/edit/:id", upload.array("productImages", 10), updateProduct);
router.delete("/delete/:id", deleteProduct);

module.exports = router;
