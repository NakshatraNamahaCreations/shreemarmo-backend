const express = require("express");
const multer = require("multer");
const path = require("path");

const {
    createCategory,
    updateCategory,
    deleteCategory,
    getAllCategories
} = require("../Controller/Category");

const router = express.Router();

// ✅ Multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/categories"),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `cat-${Date.now()}${ext}`);
    },
});

const upload = multer({ storage });

// ✅ Routes
router.post("/create", upload.single("categoryImage"), createCategory);
router.get("/all", getAllCategories);
router.put("/edit/:id", upload.single("categoryImage"), updateCategory);
router.delete("/delete/:id", deleteCategory);

module.exports = router;
